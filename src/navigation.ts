import type { Section } from './data';
import { featureFlags } from './featureFlags';

export type FeatureFlagSet = {
  scouting: boolean;
  rankFeatures: boolean;
  teamTools: boolean;
  rankUpload: boolean;
  competitive: boolean;
};

type NavSubgroup = { id: string; title: { en: string; es: string }; items: Section[] };
type NavGroup = { id: string; title: { en: string; es: string }; subgroups: NavSubgroup[] };

// Sections hidden from menus during the v3 facelift. Pages still exist and stay reachable by URL.
export const hiddenSections: readonly Section[] = ['institute', 'players', 'research', 'archive'];

export const navGroups: NavGroup[] = [
  { id: 'learn', title: { en: 'Learn', es: 'Aprende' }, subgroups: [{ id: 'learning', title: { en: 'Learn', es: 'Aprende' }, items: ['overview', 'academy', 'academy-lessons', 'academy-manuals', 'maps'] }] },
  { id: 'train', title: { en: 'Train', es: 'Entrena' }, subgroups: [{ id: 'player-tools', title: { en: 'Train', es: 'Entrena' }, items: ['player-lab', 'performance-lab', 'tools'] }] },
  { id: 'team', title: { en: 'Team', es: 'Equipo' }, subgroups: [{ id: 'team-ops', title: { en: 'Team', es: 'Equipo' }, items: ['operations', 'team-hub', 'tactical-lab', 'utility-lab', 'match-prep', 'vod-studio'] }] },
  { id: 'competitive', title: { en: 'Compete', es: 'Compite' }, subgroups: [{ id: 'competitive-tools', title: { en: 'Compete', es: 'Compite' }, items: ['competitive', 'intelligence-hub', 'scouting', 'competition-centre'] }] }
];

export const overviewSections: Section[] = ['academy', 'maps', 'player-lab', 'competitive'];

export function sectionEnabled(section: Section, flags: FeatureFlagSet = featureFlags): boolean {
  if (section === 'scouting') return flags.scouting;
  if (['operations', 'team-hub', 'tactical-lab', 'utility-lab', 'match-prep'].includes(section)) return flags.teamTools;
  if (section === 'vod-studio') return flags.teamTools && flags.rankFeatures;
  if (['competitive', 'competition-centre', 'intelligence-hub'].includes(section)) return flags.competitive;
  return true;
}

export function filterEnabledSections(sections: readonly Section[], flags: FeatureFlagSet = featureFlags): Section[] {
  return sections.filter((section) => sectionEnabled(section, flags));
}

export function isInMenu(section: Section, flags: FeatureFlagSet = featureFlags): boolean {
  return !hiddenSections.includes(section) && sectionEnabled(section, flags);
}

export function getVisibleNavigation(flags: FeatureFlagSet = featureFlags): Section[] {
  return filterEnabledSections(navGroups.flatMap((group) => group.subgroups.flatMap((subgroup) => subgroup.items)), flags).filter((section) => !hiddenSections.includes(section));
}

export function isPlainLeftClick(event: Pick<MouseEvent, 'button' | 'ctrlKey' | 'metaKey' | 'shiftKey'>): boolean {
  return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

export function getVisibleOverviewSections(flags: FeatureFlagSet = featureFlags): Section[] {
  return filterEnabledSections(overviewSections, flags);
}
