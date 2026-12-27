import { describe, expect, it, vi } from 'vitest';
import { applyWorkspaceUpdate, createDebouncedSave, mergeGuestIntoCloud } from './workspaceSync';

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

describe('mergeGuestIntoCloud', () => {
  it('appends each guest-only array item once while preserving cloud order and id/date identity', () => {
    const cloud = { sessions: [{ id: 'cloud', date: '2026-12-27' }, { id: 'shared', date: '2026-12-27' }] };
    const guest = {
      sessions: [
        { id: 'shared', date: '2026-12-27' },
        { id: 'guest', date: '2026-12-28', score: 10 },
        { id: 'guest', date: '2026-12-28', score: 10 },
        { id: 'guest', date: '2026-12-29', score: 11 },
        'warmup',
        'warmup'
      ]
    };

    const result = mergeGuestIntoCloud(cloud, guest);

    expect(result).toEqual({
      changed: true,
      merged: {
        sessions: [
          { id: 'cloud', date: '2026-12-27' },
          { id: 'shared', date: '2026-12-27' },
          { id: 'guest', date: '2026-12-28', score: 10 },
          { id: 'guest', date: '2026-12-29', score: 11 },
          'warmup'
        ]
      }
    });
    expect(cloud).toEqual({ sessions: [{ id: 'cloud', date: '2026-12-27' }, { id: 'shared', date: '2026-12-27' }] });
    expect(guest.sessions).toEqual([
      { id: 'shared', date: '2026-12-27' },
      { id: 'guest', date: '2026-12-28', score: 10 },
      { id: 'guest', date: '2026-12-28', score: 10 },
      { id: 'guest', date: '2026-12-29', score: 11 },
      'warmup',
      'warmup'
    ]);
  });

  it('does not mark the workspace changed when all guest array entries already exist in cloud', () => {
    const cloud = { sessions: [{ id: 'one', date: '2026-12-28' }, 'warmup'] };
    const guest = { sessions: [{ id: 'one', date: '2026-12-28' }, 'warmup', 'warmup'] };

    expect(mergeGuestIntoCloud(cloud, guest)).toEqual({ merged: cloud, changed: false });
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
    expect(save).toHaveBeenCalledWith({ revision: 2 }, { keepalive: true });
    vi.useRealTimers();
  });

  it('flushes pending changes before sign-out using the scheduled account identity', async () => {
    const save = vi.fn().mockResolvedValue(undefined);
    const debounced = createDebouncedSave(save, 800);
    let currentUserId: string | null = 'user-a';
    debounced.schedule({ userId: 'user-a', revision: 7 });
    await debounced.flush({ shouldSave: value => value.userId === currentUserId });
    currentUserId = null;
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0][0]).toEqual({ userId: 'user-a', revision: 7 });
  });

  it('discards pending data when the active account has changed', async () => {
    const save = vi.fn().mockResolvedValue(undefined);
    const debounced = createDebouncedSave(save, 800);
    debounced.schedule({ userId: 'user-a', revision: 8 });
    await debounced.flush({ shouldSave: value => value.userId === 'user-b' });
    expect(save).not.toHaveBeenCalled();
  });

  it('serializes a pagehide flush behind an in-flight upsert so the latest state wins', async () => {
    let resolveFirst!: () => void;
    const firstSave = new Promise<void>(resolve => { resolveFirst = resolve; });
    const writes: number[] = [];
    const save = vi.fn(async (value: { revision: number }) => {
      writes.push(value.revision);
      if (value.revision === 1) await firstSave;
    });
    const debounced = createDebouncedSave(save, 800);

    debounced.schedule({ revision: 1 });
    const firstFlush = debounced.flush();
    await Promise.resolve();
    debounced.schedule({ revision: 2 });
    let latestFinished = false;
    const pagehideFlush = debounced.flush({ keepalive: true }).then(() => { latestFinished = true; });

    await Promise.resolve();
    expect(writes).toEqual([1]);
    expect(latestFinished).toBe(false);
    resolveFirst();
    await Promise.all([firstFlush, pagehideFlush]);

    expect(writes).toEqual([1, 2]);
    expect(latestFinished).toBe(true);
  });

  it('does not write pending data for the previous account after an account switch', async () => {
    const save = vi.fn().mockResolvedValue(undefined);
    const debounced = createDebouncedSave(save, 800);
    let activeUserId = 'account-a';
    debounced.schedule({ userId: 'account-a', workspace: { feedback: 'private A' } });
    await debounced.flush({ shouldSave: value => value.userId === activeUserId });
    activeUserId = 'account-b';
    debounced.schedule({ userId: 'account-a', workspace: { feedback: 'late A' } });
    await debounced.flush({ shouldSave: value => value.userId === activeUserId });
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0][0].userId).toBe('account-a');
  });
});
