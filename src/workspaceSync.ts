import type { SetStateAction } from 'react';

export function applyWorkspaceUpdate<T>(
  workspace: Record<string, unknown>,
  key: string,
  update: SetStateAction<T>,
  fallback?: T
): Record<string, unknown> {
  const previous = (Object.prototype.hasOwnProperty.call(workspace, key) ? workspace[key] : fallback) as T;
  const value = typeof update === 'function'
    ? (update as (previous: T) => T)(previous)
    : update;
  return { ...workspace, [key]: value };
}

type SaveOptions<T> = {
  keepalive?: boolean;
  shouldSave?: (value: T) => boolean;
};

export function createDebouncedSave<T>(
  save: (value: T, options?: SaveOptions<T>) => Promise<void>,
  delayMs = 800
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: T | undefined;
  let hasPending = false;
  let queue: Promise<void> = Promise.resolve();

  const enqueue = (value: T, options?: SaveOptions<T>): Promise<void> => {
    const operation = queue.then(async () => {
      if (!options?.shouldSave || options.shouldSave(value)) {
        await save(value, options);
      }
    });
    queue = operation.catch(() => undefined);
    return operation;
  };

  const flush = async (options?: SaveOptions<T>): Promise<void> => {
    do {
      if (timer !== undefined) {
        clearTimeout(timer);
        timer = undefined;
      }
      if (hasPending) {
        const value = pending as T;
        pending = undefined;
        hasPending = false;
        await enqueue(value, options);
      } else {
        await queue;
      }
    } while (hasPending);
  };

  const schedule = (value: T): void => {
    pending = value;
    hasPending = true;
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      void flush({ keepalive: true }).catch(() => undefined);
    }, delayMs);
  };

  const cancel = (): void => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    pending = undefined;
    hasPending = false;
  };

  return { schedule, flush, cancel };
}

export const GUEST_WORKSPACE_KEY = 'si_guest_workspace_v1';

type StorageLite = { getItem(key: string): string | null; setItem(key: string, value: string): void; removeItem(key: string): void };

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export function readGuestWorkspace(storage: StorageLite | undefined): Record<string, unknown> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(GUEST_WORKSPACE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return isPlainObject(parsed) ? parsed : {};
  } catch { return {}; }
}

export function writeGuestWorkspace(storage: StorageLite | undefined, workspace: Record<string, unknown>): boolean {
  if (!storage) return false;
  try { storage.setItem(GUEST_WORKSPACE_KEY, JSON.stringify(workspace)); return true; }
  catch { return false; }
}

export function clearGuestWorkspace(storage: StorageLite | undefined): void {
  try { storage?.removeItem(GUEST_WORKSPACE_KEY); } catch { /* ignore */ }
}

const itemKey = (item: unknown): string => {
  if (isPlainObject(item) && 'id' in item) {
    const date = 'date' in item ? String(item.date) : '';
    return `id:${String(item.id)}|${date}`;
  }
  return `v:${JSON.stringify(item)}`;
};

/**
 * Merge guest (local) progress into the cloud workspace without losing data.
 * - Keys only in one side are kept.
 * - Arrays are unioned (cloud order first, guest-only items appended; dedupe by id+date or value).
 * - For any other conflicting value the cloud value wins.
 */
export function mergeGuestIntoCloud(cloud: Record<string, unknown>, guest: Record<string, unknown>): { merged: Record<string, unknown>; changed: boolean } {
  const merged: Record<string, unknown> = { ...cloud };
  let changed = false;
  for (const [key, guestValue] of Object.entries(guest)) {
    if (!Object.prototype.hasOwnProperty.call(merged, key)) {
      merged[key] = guestValue;
      changed = true;
      continue;
    }
    const cloudValue = merged[key];
    if (Array.isArray(cloudValue) && Array.isArray(guestValue)) {
      const seen = new Set(cloudValue.map(itemKey));
      const extra: unknown[] = [];
      for (const item of guestValue) {
        const identity = itemKey(item);
        if (seen.has(identity)) continue;
        seen.add(identity);
        extra.push(item);
      }
      if (extra.length) {
        merged[key] = [...cloudValue, ...extra];
        changed = true;
      }
    }
  }
  return { merged, changed };
}
