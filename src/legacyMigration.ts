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

  const ownsLegacyData = !owner || owner === userId;
  if (!owner && local.present.length) {
    try {
      storage.setItem('si_legacy_owner', userId);
      owner = userId;
    } catch {
      return {
        workspace: cloud ?? {}, imported: [], conflicts: [], invalid: local.invalid,
        syncError: 'No se pudo reclamar de forma segura los datos locales; no se modificaron. / Could not safely claim local data; nothing was changed.',
      };
    }
  }

  const localValues: Partial<Record<LegacyKey, unknown>> = {};
  const acknowledged: LegacyKey[] = [];
  if (ownsLegacyData) {
    for (const key of Object.keys(local.values) as LegacyKey[]) {
      let isAcknowledged = false;
      try { isAcknowledged = storage.getItem(`si_legacy_conflict_ack:${userId}:${key}`) === canonical(local.values[key]); }
      catch { /* Treat an unreadable acknowledgement as unresolved; never discard local data. */ }
      if (isAcknowledged) acknowledged.push(key);
      else localValues[key] = local.values[key];
    }
  }

  const hasPendingLocal = Object.keys(localValues).length > 0;
  let migrationCompleted = false;
  try { migrationCompleted = storage.getItem(marker) === 'completed'; } catch { /* Retry safely. */ }

  // A different account must never claim or clean up this browser's legacy values.
  // It still receives an empty cloud workspace if it has no row yet.
  if (!ownsLegacyData) {
    let workspace = cloud ?? {};
    let syncError = '';
    if (!cloud) {
      try {
        await adapters.saveCloud({});
        const verified = await adapters.readCloud();
        if (!verified || Object.keys(verified).length !== 0) {
          throw new Error('Empty cloud workspace verification failed.');
        }
        workspace = verified;
      } catch (error) {
        syncError = error instanceof Error ? error.message : 'Cloud workspace creation failed.';
      }
    }
    try { await adapters.upsertProfile(); }
    catch (error) {
      syncError = [syncError, error instanceof Error ? error.message : 'Profile sync failed.'].filter(Boolean).join(' / ');
    }
    return { workspace, imported: [], conflicts: [], invalid: [], syncError };
  }

  // Once complete, do not write or re-read the cloud workspace unless new, valid,
  // unacknowledged legacy keys have appeared since the last successful migration.
  if (migrationCompleted && !hasPendingLocal && cloud) {
    let syncError = '';
    try { await adapters.upsertProfile(); }
    catch (error) { syncError = error instanceof Error ? error.message : 'Profile sync failed.'; }
    if (local.invalid.length) {
      syncError = [syncError,
        'Hay datos locales con JSON inválido; se conservaron para recuperarlos manualmente. / Some legacy records contain invalid JSON; they were kept for manual recovery.'
      ].filter(Boolean).join(' / ');
    }
    return { workspace: cloud, imported: [], conflicts: [], invalid: local.invalid, syncError };
  }

  const plan = planMigration(cloud, localValues);

  // Save conflict copies before any cloud operation; never overwrite an existing backup.
  for (const key of plan.conflicts) {
    const backupKey = `si_legacy_backup_${userId}_${key}`;
    try {
      if (storage.getItem(backupKey) === null) {
        storage.setItem(backupKey, JSON.stringify(localValues[key]));
      }
    } catch {
      return {
        workspace: cloud ?? {}, imported: [], conflicts: plan.conflicts, invalid: local.invalid,
        syncError: 'No se pudo guardar una copia local del conflicto; no se eliminó ningún dato. / Could not save a local conflict backup; no data was removed.',
      };
    }
  }

  let persisted = cloud ?? {};
  let verified: Workspace | null = null;
  const needsWorkspaceWrite = !cloud || plan.imported.length > 0;

  try {
    if (needsWorkspaceWrite) await adapters.saveCloud(plan.merged);

    // A read-back is required for imports and conflicts alike. For conflict-only
    // migrations this verifies the cloud winner without issuing a redundant upsert.
    if (needsWorkspaceWrite || plan.conflicts.length > 0 || plan.toDelete.length > 0 || !cloud) {
      verified = await adapters.readCloud();
      if (!verified) throw new Error('Cloud workspace verification returned no row.');
      for (const key of [...plan.imported, ...plan.toDelete, ...plan.conflicts]) {
        if (!Object.prototype.hasOwnProperty.call(verified, key) ||
            !deepEqualJson(verified[key], (cloud && Object.prototype.hasOwnProperty.call(cloud, key))
              ? cloud[key]
              : localValues[key])) {
          throw new Error(`Cloud verification failed for legacy key: ${key}`);
        }
      }
      persisted = verified;
    }
  } catch (error) {
    const syncError = error instanceof Error ? error.message : 'Cloud workspace migration failed.';
    return { workspace: cloud ?? {}, imported: [], conflicts: plan.conflicts, invalid: local.invalid, syncError };
  }

  // Only after the verified cloud winner and its local backup both exist, acknowledge
  // a conflict so future logins do not re-process or re-notify about that key.
  for (const key of plan.conflicts) {
    try { storage.setItem(`si_legacy_conflict_ack:${userId}:${key}`, canonical(localValues[key])); }
    catch {
      // The backup and cloud value remain safe; without the ack this conflict is retried.
    }
  }

  let syncError = '';
  try { await adapters.upsertProfile(); }
  catch (error) {
    syncError = error instanceof Error ? error.message : 'Profile sync failed.';
    if (plan.conflicts.length) {
      syncError += ' / Conflicto local: se guardó una copia de seguridad y se mantuvo la versión cloud. / Local conflict: a backup was saved and the cloud version was kept.';
    }
    return { workspace: persisted, imported: plan.imported, conflicts: plan.conflicts, invalid: local.invalid, syncError };
  }

  // Remove only byte-identical local values whose parsed JSON was verified in cloud.
  for (const key of plan.toDelete) {
    try {
      if (storage.getItem(key) === local.rawValues[key]) storage.removeItem(key);
    } catch { /* Retaining a local copy is always safe. */ }
  }

  try { storage.setItem(marker, 'completed'); } catch { /* Advisory marker; migration remains idempotent. */ }

  if (plan.conflicts.length) {
    syncError = 'Conflicto de datos locales: se guardó una copia de seguridad y se mantuvo la versión cloud. / Local data conflict: a backup was saved and the cloud version was kept.';
  } else if (local.invalid.length) {
    syncError = 'Hay datos locales con JSON inválido; se conservaron para recuperarlos manualmente. / Some legacy records contain invalid JSON; they were kept for manual recovery.';
  }

  return { workspace: persisted, imported: plan.imported, conflicts: plan.conflicts, invalid: local.invalid, syncError };
}
