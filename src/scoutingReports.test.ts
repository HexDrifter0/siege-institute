import { describe, expect, it } from 'vitest';
import { mergeScoutingReports, planScoutingMigration, toReportList, type ScoutingReport } from './scoutingReports';

const report = (id: string, date: string, name = id): ScoutingReport => ({
  id, name, platform: 'PC', period: 'Y11S4', sample: 10, source: 'VOD', maps: 'Bank',
  patterns: 'p', exceptions: '', confidence: 'Medium', response: '', date
});

describe('mergeScoutingReports', () => {
  it('keeps every report from both keys', () => {
    const merged = mergeScoutingReports([report('a', '2026-12-10')], [report('b', '2026-12-12'), report('c', '2026-12-01')]);
    expect(merged.map(r => r.id)).toEqual(['b', 'a', 'c']);
  });

  it('lets the canonical record win on duplicate ids', () => {
    const merged = mergeScoutingReports([report('a', '2026-12-10', 'canonical')], [report('a', '2026-12-10', 'legacy')]);
    expect(merged).toHaveLength(1);
    expect(merged[0].name).toBe('canonical');
  });

  it('ignores malformed values instead of crashing', () => {
    expect(mergeScoutingReports(undefined, null)).toEqual([]);
    expect(mergeScoutingReports({}, [null, 3, { id: 4 }, report('x', '2026-12-01')]).map(r => r.id)).toEqual(['x']);
  });

  it('does not truncate large histories', () => {
    const many = Array.from({ length: 450 }, (_, i) => report(`p${i}`, '2026-12-01'));
    const legacy = Array.from({ length: 120 }, (_, i) => report(`l${i}`, '2026-11-01'));
    expect(mergeScoutingReports(many, legacy)).toHaveLength(570);
  });
});

describe('planScoutingMigration', () => {
  it('copies legacy reports into the canonical list once', () => {
    expect(planScoutingMigration([report('a', '2026-12-10')], [report('b', '2026-12-11')], false)?.map(r => r.id)).toEqual(['b', 'a']);
  });

  it('does nothing after migration or when there is nothing legacy', () => {
    expect(planScoutingMigration([], [report('b', '2026-12-11')], true)).toBeNull();
    expect(planScoutingMigration([report('a', '2026-12-10')], [], false)).toBeNull();
    expect(planScoutingMigration([report('a', '2026-12-10')], undefined, false)).toBeNull();
  });

  it('never mutates the legacy list', () => {
    const legacy = [report('b', '2026-12-11')];
    planScoutingMigration([], legacy, false);
    expect(toReportList(legacy)).toEqual([report('b', '2026-12-11')]);
  });
});
