import { describe, expect, it } from 'vitest';
import type { Section } from './data';
import { filterEnabledSections, getVisibleNavigation, getVisibleOverviewSections, isPlainLeftClick, sectionEnabled, type FeatureFlagSet } from './navigation';

const allFlagsOff: FeatureFlagSet = {
  scouting: false,
  rankFeatures: false,
  teamTools: false,
  rankUpload: false,
  competitive: false,
};

describe('public navigation with launch flags disabled', () => {
  it('keeps public destinations available and removes every gated destination', () => {
    const visible = getVisibleNavigation(allFlagsOff);

    expect(visible).toEqual(expect.arrayContaining([
      'overview', 'academy', 'academy-lessons', 'academy-manuals',
      'maps', 'tools',
    ]));
    for (const hidden of ['institute', 'players', 'research', 'archive'] as Section[]) expect(visible).not.toContain(hidden);
    const gated: Section[] = [
      'operations', 'team-hub', 'tactical-lab', 'utility-lab',
      'match-prep', 'vod-studio', 'scouting', 'competitive',
      'competition-centre', 'intelligence-hub',
    ];
    for (const hidden of gated) expect(visible).not.toContain(hidden);
    expect(visible.every((section) => sectionEnabled(section, allFlagsOff))).toBe(true);
  });

  it('does not render overview cards that point to disabled sections', () => {
    expect(getVisibleOverviewSections(allFlagsOff)).not.toContain('competitive');
  });

  it('filters competitive hub cards using the same gate as routes and navigation', () => {
    const candidates: Section[] = [
      'player-lab', 'team-hub', 'tactical-lab', 'utility-lab',
      'match-prep', 'vod-studio', 'performance-lab', 'scouting',
      'competition-centre', 'intelligence-hub',
    ];
    expect(filterEnabledSections(candidates, allFlagsOff)).toEqual(['player-lab', 'performance-lab']);
  });

  it('requires both team tools and rank features for VOD Studio', () => {
    expect(sectionEnabled('vod-studio', { ...allFlagsOff, teamTools: true })).toBe(false);
    expect(sectionEnabled('vod-studio', { ...allFlagsOff, rankFeatures: true })).toBe(false);
    expect(sectionEnabled('vod-studio', { ...allFlagsOff, teamTools: true, rankFeatures: true })).toBe(true);
  });
});


describe('native navigation click behaviour', () => {
  const click = (overrides: Partial<MouseEvent> = {}) => ({ button: 0, ctrlKey: false, metaKey: false, shiftKey: false, ...overrides }) as MouseEvent;

  it('handles only an unmodified left click in the SPA', () => {
    expect(isPlainLeftClick(click())).toBe(true);
    expect(isPlainLeftClick(click({ button: 1 }))).toBe(false);
    expect(isPlainLeftClick(click({ ctrlKey: true }))).toBe(false);
    expect(isPlainLeftClick(click({ metaKey: true }))).toBe(false);
    expect(isPlainLeftClick(click({ shiftKey: true }))).toBe(false);
  });
});
