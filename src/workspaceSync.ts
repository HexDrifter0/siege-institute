import type { SetStateAction } from 'react';

export function applyWorkspaceUpdate<T>(
  workspace: Record<string, unknown>,
  key: string,
  update: SetStateAction<T>
): Record<string, unknown> {
  const previous = workspace[key] as T;
  const value = typeof update === 'function'
    ? (update as (previous: T) => T)(previous)
    : update;
  return { ...workspace, [key]: value };
}

export function createDebouncedSave<T>(save: (value: T) => Promise<void>, delayMs = 800) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: T | undefined;
  let hasPending = false;

  const flush = async (): Promise<void> => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    if (!hasPending) return;
    const value = pending as T;
    pending = undefined;
    hasPending = false;
    await save(value);
  };

  const schedule = (value: T): void => {
    pending = value;
    hasPending = true;
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      void flush().catch(() => undefined);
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
