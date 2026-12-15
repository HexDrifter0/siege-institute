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

export const navGroups: NavGroup[] = [
  { id: 'institute', title: { en: 'THE INSTITUTE', es: 'EL INSTITUTO' }, subgroups: [{ id: 'overview', title: { en: 'Institution', es: 'Institución' }, items: ['overview', 'institute'] }] },
  { id: 'academy', title: { en: 'ACADEMY & KNOWLEDGE', es: 'ACADEMIA Y CONOCIMIENTO' }, subgroups: [{ id: 'learning', title: { en: 'Learning system', es: 'Sistema formativo' }, items: ['academy', 'academy-lessons', 'academy-manuals'] }, { id: 'knowledge', title: { en: 'Knowledge resources', es: 'Recursos de conocimiento' }, items: ['maps', 'research', 'archive'] }] },
  { id: 'player', title: { en: 'INDIVIDUAL DEVELOPMENT', es: 'DESARROLLO INDIVIDUAL' }, subgroups: [{ id: 'player-tools', title: { en: 'Player development', es: 'Desarrollo del jugador' }, items: ['player-lab', 'players', 'performance-lab'] }] },
  { id: 'operations', title: { en: 'OPERATIONS DESK', es: 'CENTRO DE OPERACIONES' }, subgroups: [{ id: 'team-ops', title: { en: 'Team systems', es: 'Sistemas de equipo' }, items: ['operations', 'team-hub', 'tactical-lab', 'utility-lab'] }, { id: 'match-ops', title: { en: 'Match operations', es: 'Operaciones de partido' }, items: ['match-prep', 'vod-studio'] }] },
  { id: 'competitive', title: { en: 'COMPETITIVE & INTELLIGENCE', es: 'COMPETICIÓN E INTELIGENCIA' }, subgroups: [{ id: 'competitive-tools', title: { en: 'Competitive ecosystem', es: 'Ecosistema competitivo' }, items: ['competitive', 'intelligence-hub', 'scouting', 'competition-centre', 'tools'] }] }
];

export const overviewSections: Section[] = ['academy', 'maps', 'players', 'research', 'archive', 'competitive'];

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

export function getVisibleNavigation(flags: FeatureFlagSet = featureFlags): Section[] {
  return filterEnabledSections(navGroups.flatMap((group) => group.subgroups.flatMap((subgroup) => subgroup.items)), flags);
}

export function getVisibleOverviewSections(flags: FeatureFlagSet = featureFlags): Section[] {
  return filterEnabledSections(overviewSections, flags);
}
