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
