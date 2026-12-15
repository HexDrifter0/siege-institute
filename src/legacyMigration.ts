export const LEGACY_KEYS = [
  'si_player_lab',
  'si_team_roster',
  'si_vod_intelligence',
  'si_scrims',
  'si_strategies',
  'si_vod_reviews',
  'si_completed_lessons',
  'si_practice_history',
] as const;

export type LegacyKey = (typeof LEGACY_KEYS)[number];
export type Workspace = Record<string, unknown>;

export interface MigrationPlan {
  merged: Workspace;
  imported: LegacyKey[];
  conflicts: LegacyKey[];
  toDelete: LegacyKey[];
}

export interface LegacyLocalData {
  values: Partial<Record<LegacyKey, unknown>>;
  invalid: LegacyKey[];
  present: LegacyKey[];
  rawValues: Partial<Record<LegacyKey, string>>;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const isObject = (value: unknown): value is Workspace =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (isObject(value)) {
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value) ?? 'undefined';
}

export function deepEqualJson(left: unknown, right: unknown): boolean {
  return canonical(left) === canonical(right);
}

/** Pure merge: cloud wins conflicts; only imported or identical local values are eligible for deletion. */
export function planMigration(cloud: Workspace | null | undefined, local: Partial<Record<LegacyKey, unknown>>): MigrationPlan {
  const merged: Workspace = isObject(cloud) ? { ...cloud } : {};
  const imported: LegacyKey[] = [];
  const conflicts: LegacyKey[] = [];
  const toDelete: LegacyKey[] = [];

  for (const key of LEGACY_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(local, key)) continue;
    if (!Object.prototype.hasOwnProperty.call(merged, key)) {
      merged[key] = local[key];
      imported.push(key);
      toDelete.push(key);
    } else if (deepEqualJson(merged[key], local[key])) {
      toDelete.push(key);
    } else {
      conflicts.push(key);
    }
  }

  return { merged, imported, conflicts, toDelete };
}

/** Reads valid JSON without ever deleting malformed or unreadable legacy values. */
export function readLegacyLocalStorage(storage: StorageLike): LegacyLocalData {
  const values: Partial<Record<LegacyKey, unknown>> = {};
  const invalid: LegacyKey[] = [];
  const present: LegacyKey[] = [];
  const rawValues: Partial<Record<LegacyKey, string>> = {};

  for (const key of LEGACY_KEYS) {
    let raw: string | null;
    try { raw = storage.getItem(key); } catch { continue; }
    if (raw === null) continue;
    present.push(key);
    rawValues[key] = raw;
    try { values[key] = JSON.parse(raw) as unknown; }
    catch { invalid.push(key); }
  }
  return { values, invalid, present, rawValues };
}

export interface MigrationAdapters {
  userId: string;
  storage: StorageLike;
  loadCloud: () => Promise<Workspace | null>;
  saveCloud: (workspace: Workspace) => Promise<void>;
  readCloud: () => Promise<Workspace | null>;
  upsertProfile: () => Promise<void>;
}

export interface MigrationResult {
  workspace: Workspace;
  imported: LegacyKey[];
  conflicts: LegacyKey[];
  invalid: LegacyKey[];
  syncError: string;
}

export async function migrateLegacyWorkspace(adapters: MigrationAdapters): Promise<MigrationResult> {
  const { userId, storage } = adapters;
  const marker = `si_cloud_migration_v1:${userId}`;
  const cloud = await adapters.loadCloud();
  const local = readLegacyLocalStorage(storage);
  let owner: string | null;
  try { owner = storage.getItem('si_legacy_owner'); }
  catch { owner = '__legacy_owner_unreadable__'; }

  // A browser's legacy records can be claimed by exactly one account.
  if (owner && owner !== userId) {
    let syncError = '';
    try { await adapters.upsertProfile(); } catch (error) {
      syncError = error instanceof Error ? error.message : 'Profile sync failed.';
    }
    return { workspace: cloud ?? {}, imported: [], conflicts: [], invalid: local.invalid, syncError };
  }

  if (!owner && local.present.length) {
    try { storage.setItem('si_legacy_owner', userId); owner = userId; }
    catch {
      let syncError = 'Could not safely claim this browser’s legacy data; local records were left untouched.';
      try { await adapters.upsertProfile(); } catch (error) {
        syncError = error instanceof Error ? error.message : syncError;
      }
      return { workspace: cloud ?? {}, imported: [], conflicts: [], invalid: local.invalid, syncError };
    }
  }

  const ownsLegacyData = owner === userId || (!owner && local.present.length > 0);
  const plan = ownsLegacyData
    ? planMigration(cloud, local.values)
    : { merged: cloud ?? {}, imported: [] as LegacyKey[], conflicts: [] as LegacyKey[], toDelete: [] as LegacyKey[] };

  // Preserve every local conflict before attempting any cloud write.
  for (const key of plan.conflicts) {
    const backupKey = `si_legacy_backup_${userId}_${key}`;
    try {
      if (storage.getItem(backupKey) === null) {
        storage.setItem(backupKey, JSON.stringify(local.values[key]));
      }
    } catch {
      return {
        workspace: cloud ?? {}, imported: [], conflicts: plan.conflicts, invalid: local.invalid,
        syncError: 'A local conflict backup could not be saved; no legacy data was removed.',
      };
    }
  }

  const hasLocalValues = ownsLegacyData && Object.keys(local.values).length > 0;
  let persisted = cloud ?? {};
  if (!cloud || hasLocalValues) {
    try {
      await adapters.saveCloud(plan.merged);
      const verified = await adapters.readCloud();
      if (!verified) throw new Error('Cloud workspace verification returned no row.');
      for (const key of [...plan.imported, ...plan.toDelete]) {
        if (!Object.prototype.hasOwnProperty.call(verified, key) ||
            !deepEqualJson(verified[key], local.values[key])) {
          throw new Error(`Cloud verification failed for legacy key: ${key}`);
        }
      }
      persisted = verified;
    } catch (error) {
      const syncError = error instanceof Error ? error.message : 'Cloud workspace migration failed.';
      return { workspace: cloud ?? {}, imported: [], conflicts: plan.conflicts, invalid: local.invalid, syncError };
    }
  }

  // Profile errors are surfaced but must not prevent the workspace from loading.
  let syncError = '';
  try { await adapters.upsertProfile(); }
  catch (error) {
    syncError = error instanceof Error ? error.message : 'Profile sync failed.';
    if (plan.conflicts.length) {
      syncError += ' / Conflicto local: se guardó una copia de seguridad y se mantuvo la versión cloud. / Local conflict: a backup was saved and the cloud version was kept.';
    }
    return { workspace: persisted, imported: plan.imported, conflicts: plan.conflicts, invalid: local.invalid, syncError };
  }

  // Delete only values proven present in the re-read cloud JSON.
  for (const key of plan.toDelete) {
    try {
      // Do not remove a value that changed in this tab while the cloud write was running.
      if (storage.getItem(key) === local.rawValues[key]) storage.removeItem(key);
    } catch { /* Retaining a local copy is always safe. */ }
  }

  try { storage.setItem(marker, 'completed'); } catch { /* Marker is advisory; migration remains idempotent. */ }

  if (plan.conflicts.length) {
    syncError = 'Conflicto de datos locales: se guardó una copia de seguridad y se mantuvo la versión cloud. / Local data conflict: a backup was saved and the cloud version was kept.';
  } else if (local.invalid.length) {
    syncError = 'Hay datos locales con JSON inválido; se conservaron para recuperarlos manualmente. / Some legacy records contain invalid JSON; they were kept for manual recovery.';
  }

  return { workspace: persisted, imported: plan.imported, conflicts: plan.conflicts, invalid: local.invalid, syncError };
}
