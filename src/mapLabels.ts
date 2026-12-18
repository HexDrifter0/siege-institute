// EN/ES labels for map groups and statuses stored in data.ts (which mixes both languages).
const labels: Record<string, { en: string; es: string }> = {
  'Professional · Ranked': { en: 'Professional · Ranked', es: 'Profesional · Clasificatoria' },
  'Professional · Ranked · Y11S4': { en: 'Professional · Ranked · Y11S4', es: 'Profesional · Clasificatoria · Y11S4' },
  'Ranked additional': { en: 'Ranked additional', es: 'Clasificatoria adicional' },
  'Ranked additional · según rotación': { en: 'Ranked additional · rotating', es: 'Clasificatoria adicional · según rotación' },
  'Mapa de playlist/evento': { en: 'Playlist / event map', es: 'Mapa de playlist/evento' },
  'Playlist / evento': { en: 'Playlist / event', es: 'Playlist / evento' },
  'Otros mapas': { en: 'Other maps', es: 'Otros mapas' },
  'Otros mapas · casual': { en: 'Other maps · casual', es: 'Otros mapas · casual' },
  'Otros mapas · disponibilidad según playlist': { en: 'Other maps · playlist dependent', es: 'Otros mapas · disponibilidad según playlist' },
  'Otros mapas · principalmente casual/playlist': { en: 'Other maps · mostly casual/playlist', es: 'Otros mapas · principalmente casual/playlist' },
  'Team Deathmatch · modo de combate': { en: 'Team Deathmatch · combat mode', es: 'Team Deathmatch · modo de combate' },
  'Team Deathmatch': { en: 'Team Deathmatch', es: 'Team Deathmatch' },
};
export const mapLabel = (value: string, lang: 'en' | 'es') => labels[value]?.[lang] ?? value;
export const mapLabelKeys = Object.keys(labels);
