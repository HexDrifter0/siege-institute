import { describe, expect, it } from 'vitest';
import { GUEST_WORKSPACE_KEY, clearGuestWorkspace, mergeGuestIntoCloud, readGuestWorkspace, writeGuestWorkspace } from './workspaceSync';

const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, removeItem: (k: string) => { m.delete(k); }, m }; };

describe('guest workspace', () => {
  it('round-trips and clears', () => {
    const s = memory();
    expect(readGuestWorkspace(s)).toEqual({});
    writeGuestWorkspace(s, { si_completed_lessons: ['a'] });
    expect(readGuestWorkspace(s)).toEqual({ si_completed_lessons: ['a'] });
    clearGuestWorkspace(s);
    expect(s.m.has(GUEST_WORKSPACE_KEY)).toBe(false);
  });
  it('ignores corrupt data', () => {
    const s = memory(); s.setItem(GUEST_WORKSPACE_KEY, '{oops');
    expect(readGuestWorkspace(s)).toEqual({});
    s.setItem(GUEST_WORKSPACE_KEY, '[1]');
    expect(readGuestWorkspace(s)).toEqual({});
  });
  it('merges guest progress into cloud without losing either side', () => {
    const { merged, changed } = mergeGuestIntoCloud(
      { si_completed_lessons: ['a', 'b'], si_practice_history: [{ id: '1', date: 'x' }], scalar: 1 },
      { si_completed_lessons: ['b', 'c'], si_practice_history: [{ id: '1', date: 'x' }, { id: '2', date: 'y' }], scalar: 2, si_performance_snapshots: [{ id: '9' }] }
    );
    expect(changed).toBe(true);
    expect(merged.si_completed_lessons).toEqual(['a', 'b', 'c']);
    expect(merged.si_practice_history).toEqual([{ id: '1', date: 'x' }, { id: '2', date: 'y' }]);
    expect(merged.scalar).toBe(1);
    expect(merged.si_performance_snapshots).toEqual([{ id: '9' }]);
  });
  it('reports no change when guest data is already in the cloud', () => {
    expect(mergeGuestIntoCloud({ a: ['x'] }, { a: ['x'] }).changed).toBe(false);
    expect(mergeGuestIntoCloud({ a: ['x'] }, {}).changed).toBe(false);
  });
});

import { applyWorkspaceUpdate } from './workspaceSync';
describe('applyWorkspaceUpdate fallback', () => {
  it('feeds the fallback to functional updates when the key is missing', () => {
    expect(applyWorkspaceUpdate<string[]>({}, 'k', old => [...old, 'a'], [])).toEqual({ k: ['a'] });
  });
});
