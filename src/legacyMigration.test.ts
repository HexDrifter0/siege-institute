// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  migrateLegacyWorkspace, planMigration, type StorageLike, type Workspace,
} from './legacyMigration';

const userA = 'user-a';
const userB = 'user-b';

function makeStorage(initial: Record<string, string> = {}): StorageLike {
  const values = new Map(Object.entries(initial));
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: key => { values.delete(key); },
  };
}

function adapters(storage: StorageLike, initialCloud: Workspace | null, overrides: Partial<{
  saveCloud: (workspace: Workspace) => Promise<void>;
  readCloud: () => Promise<Workspace | null>;
  upsertProfile: () => Promise<void>;
}> = {}) {
  let cloud = initialCloud ? structuredClone(initialCloud) : null;
  const saveCloud = vi.fn(async (workspace: Workspace) => { cloud = structuredClone(workspace); });
  const readCloud = vi.fn(async () => cloud ? structuredClone(cloud) : null);
  const upsertProfile = vi.fn(async () => {});
  return {
    run: () => migrateLegacyWorkspace({
      userId: userA, storage, loadCloud: async () => cloud ? structuredClone(cloud) : null,
      saveCloud: overrides.saveCloud ?? saveCloud,
      readCloud: overrides.readCloud ?? readCloud,
      upsertProfile: overrides.upsertProfile ?? upsertProfile,
    }),
    saveCloud, readCloud, upsertProfile,
    getCloud: () => cloud,
  };
}

beforeEach(() => localStorage.clear());

describe('legacy workspace migration', () => {
  it('imports local records when no cloud row exists, verifies, then deletes', async () => {
    const storage = makeStorage({ si_scrims: JSON.stringify([{ id: 1 }]), si_strategies: JSON.stringify({ site: 'A' }) });
    const harness = adapters(storage, null);
    const result = await harness.run();
    expect(result.workspace.si_scrims).toEqual([{ id: 1 }]);
    expect(result.workspace.si_strategies).toEqual({ site: 'A' });
    expect(harness.saveCloud).toHaveBeenCalledOnce();
    expect(harness.readCloud).toHaveBeenCalledOnce();
    expect(storage.getItem('si_scrims')).toBeNull();
    expect(storage.getItem('si_strategies')).toBeNull();
  });

  it('keeps cloud values; deletes identical values and backs up differing conflicts', async () => {
    const storage = makeStorage({
      si_scrims: JSON.stringify({ cloud: true }),
      si_strategies: JSON.stringify({ local: true }),
    });
    const result = await adapters(storage, {
      si_scrims: { cloud: true }, si_strategies: { cloud: true },
    }).run();
    expect(result.workspace.si_scrims).toEqual({ cloud: true });
    expect(result.conflicts).toContain('si_strategies');
    expect(storage.getItem('si_scrims')).toBeNull();
    expect(storage.getItem('si_strategies')).not.toBeNull();
    expect(storage.getItem(`si_legacy_backup_${userA}_si_strategies`)).toBe(JSON.stringify({ local: true }));
  });

  it('merges local-only keys into a partial cloud row', async () => {
    const storage = makeStorage({ si_scrims: JSON.stringify(['scrim']), si_strategies: JSON.stringify(['strat']) });
    const harness = adapters(storage, { existing: true });
    const result = await harness.run();
    expect(result.workspace).toEqual({ existing: true, si_scrims: ['scrim'], si_strategies: ['strat'] });
    expect(storage.getItem('si_scrims')).toBeNull();
    expect(storage.getItem('si_strategies')).toBeNull();
  });

  it('does not delete local records when workspace upsert fails', async () => {
    const storage = makeStorage({ si_scrims: JSON.stringify(['keep']) });
    const harness = adapters(storage, null, { saveCloud: async () => { throw new Error('workspace upsert failed'); } });
    const result = await harness.run();
    expect(result.syncError).toContain('workspace upsert failed');
    expect(storage.getItem('si_scrims')).not.toBeNull();
  });

  it('keeps local records and returns a usable workspace when profiles upsert fails', async () => {
    const storage = makeStorage({ si_scrims: JSON.stringify(['keep']) });
    const result = await adapters(storage, null, { upsertProfile: async () => { throw new Error('profile upsert failed'); } }).run();
    expect(result.workspace.si_scrims).toEqual(['keep']);
    expect(result.syncError).toContain('profile upsert failed');
    expect(storage.getItem('si_scrims')).not.toBeNull();
  });

  it('does not import or delete records claimed by another account', async () => {
    const storage = makeStorage({
      si_legacy_owner: userA,
      si_scrims: JSON.stringify(['private-to-a']),
    });
    const result = await migrateLegacyWorkspace({
      userId: userB, storage, loadCloud: async () => ({}), saveCloud: async () => {},
      readCloud: async () => ({}), upsertProfile: async () => {},
    });
    expect(result.workspace).toEqual({});
    expect(storage.getItem('si_scrims')).not.toBeNull();
    expect(storage.getItem('si_legacy_owner')).toBe(userA);
  });

  it('retries safely after a failed verification without deleting or duplicating', async () => {
    const storage = makeStorage({ si_scrims: JSON.stringify(['once']) });
    let cloud: Workspace | null = null;
    const saveCloud = vi.fn(async (workspace: Workspace) => { cloud = structuredClone(workspace); });
    const interrupted = await migrateLegacyWorkspace({
      userId: userA, storage, loadCloud: async () => cloud, saveCloud,
      readCloud: async () => { throw new Error('temporary read failure'); }, upsertProfile: async () => {},
    });
    expect(interrupted.syncError).toContain('temporary read failure');
    expect(storage.getItem('si_scrims')).not.toBeNull();

    const result = await migrateLegacyWorkspace({
      userId: userA, storage, loadCloud: async () => cloud, saveCloud,
      readCloud: async () => cloud ? structuredClone(cloud) : null, upsertProfile: async () => {},
    });
    expect(result.workspace.si_scrims).toEqual(['once']);
    // The first upsert persisted the payload; retry only verifies it and cleans up.
    expect(saveCloud).toHaveBeenCalledTimes(1);
    expect(storage.getItem('si_scrims')).toBeNull();
  });


  it('does not reprocess an acknowledged conflict on the second login', async () => {
    const storage = makeStorage({
      si_scrims: JSON.stringify(['local-version']),
    });
    const harness = adapters(storage, { si_scrims: ['cloud-version'] });
    const first = await harness.run();
    expect(first.conflicts).toContain('si_scrims');
    expect(storage.getItem(`si_legacy_backup_${userA}_si_scrims`)).toBe(JSON.stringify(['local-version']));
    expect(storage.getItem(`si_legacy_conflict_ack:${userA}:si_scrims`)).toBe('[\"local-version\"]');

    harness.saveCloud.mockClear();
    harness.readCloud.mockClear();
    const second = await harness.run();
    expect(harness.saveCloud).not.toHaveBeenCalled();
    expect(harness.readCloud).not.toHaveBeenCalled();
    expect(second.conflicts).toEqual([]);
    expect(second.syncError).toBe('');
    expect(storage.getItem('si_scrims')).toBe(JSON.stringify(['local-version']));
  });

  it('skips cloud writes and read-back when the account marker is completed and no local data is pending', async () => {
    const storage = makeStorage({ [`si_cloud_migration_v1:${userA}`]: 'completed' });
    const harness = adapters(storage, { existing: true });
    const result = await harness.run();
    expect(result.workspace).toEqual({ existing: true });
    expect(harness.saveCloud).not.toHaveBeenCalled();
    expect(harness.readCloud).not.toHaveBeenCalled();
  });

  it('creates an empty workspace for a second account that has no cloud row', async () => {
    const storage = makeStorage({
      si_legacy_owner: userA,
      si_scrims: JSON.stringify(['owned-by-a']),
    });
    let cloud: Workspace | null = null;
    const saveCloud = vi.fn(async (workspace: Workspace) => { cloud = structuredClone(workspace); });
    const readCloud = vi.fn(async () => cloud ? structuredClone(cloud) : null);
    const result = await migrateLegacyWorkspace({
      userId: userB, storage, loadCloud: async () => null, saveCloud, readCloud,
      upsertProfile: async () => {},
    });
    expect(saveCloud).toHaveBeenCalledWith({});
    expect(readCloud).toHaveBeenCalledOnce();
    expect(result.workspace).toEqual({});
    expect(storage.getItem('si_scrims')).toBe(JSON.stringify(['owned-by-a']));
    expect(storage.getItem('si_legacy_owner')).toBe(userA);
  });

  it('does not import or delete invalid JSON', async () => {
    const storage = makeStorage({ si_scrims: '{invalid json' });
    const result = await adapters(storage, {}).run();
    expect(result.workspace).toEqual({});
    expect(result.invalid).toContain('si_scrims');
    expect(storage.getItem('si_scrims')).toBe('{invalid json');
  });
});

describe('planMigration', () => {
  it('is pure and gives cloud precedence for conflicts', () => {
    const cloud = { si_scrims: ['cloud'] };
    const local = { si_scrims: ['local'], si_strategies: ['new'] };
    const plan = planMigration(cloud, local);
    expect(cloud.si_scrims).toEqual(['cloud']);
    expect(plan.merged).toEqual({ si_scrims: ['cloud'], si_strategies: ['new'] });
    expect(plan.imported).toEqual(['si_strategies']);
    expect(plan.conflicts).toEqual(['si_scrims']);
    expect(plan.toDelete).toEqual(['si_strategies']);
  });
});
