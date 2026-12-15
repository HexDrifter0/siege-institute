import { describe, expect, it, vi } from 'vitest';
import { applyWorkspaceUpdate, createDebouncedSave } from './workspaceSync';

describe('applyWorkspaceUpdate', () => {
  it('resolves consecutive functional updates against the latest workspace value', () => {
    const first = applyWorkspaceUpdate({ count: 0 }, 'count', (previous: number) => previous + 1);
    const second = applyWorkspaceUpdate(first, 'count', (previous: number) => previous + 1);

    expect(first.count).toBe(1);
    expect(second.count).toBe(2);
  });

  it('preserves unrelated workspace keys', () => {
    const next = applyWorkspaceUpdate({ count: 2, label: 'saved' }, 'count', (previous: number) => previous + 1);
    expect(next).toEqual({ count: 3, label: 'saved' });
  });
});

describe('createDebouncedSave', () => {
  it('saves only the latest scheduled workspace after the debounce interval', async () => {
    vi.useFakeTimers();
    const save = vi.fn().mockResolvedValue(undefined);
    const debounced = createDebouncedSave(save, 800);

    debounced.schedule({ revision: 1 });
    vi.advanceTimersByTime(400);
    debounced.schedule({ revision: 2 });
    await vi.advanceTimersByTimeAsync(799);
    expect(save).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith({ revision: 2 });
    vi.useRealTimers();
  });

  it('flushes a pending save immediately and does not save it twice', async () => {
    vi.useFakeTimers();
    const save = vi.fn().mockResolvedValue(undefined);
    const debounced = createDebouncedSave(save, 800);

    debounced.schedule({ revision: 3 });
    await debounced.flush();
    await vi.advanceTimersByTimeAsync(800);

    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith({ revision: 3 });
    vi.useRealTimers();
  });
});
