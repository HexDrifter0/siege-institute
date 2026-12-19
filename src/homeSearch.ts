import type { MapRecord } from './data';

export type SearchHit =
  | { kind: 'map'; name: string; map: string }
  | { kind: 'operator'; name: string; map: string; side: 'Attack' | 'Defence' };

const norm = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

/** Search ranked maps by name and operators by name; each operator hit points to a map dossier that covers it. */
export function searchCatalog(query: string, maps: MapRecord[], limit = 8): SearchHit[] {
  const q = norm(query);
  if (q.length < 2) return [];
  const score = (name: string) => { const n = norm(name); return n.startsWith(q) ? 0 : n.includes(q) ? 1 : -1; };
  const mapHits = maps.filter(m => score(m.name) >= 0)
    .sort((a, b) => score(a.name) - score(b.name) || a.name.localeCompare(b.name))
    .map<SearchHit>(m => ({ kind: 'map', name: m.name, map: m.name }));
  const operatorHits: SearchHit[] = [];
  for (const m of maps) {
    for (const [side, picks] of [['Attack', m.attackPicks], ['Defence', m.defencePicks]] as const) {
      for (const op of picks ?? []) if (score(op) >= 0) operatorHits.push({ kind: 'operator', name: op, map: m.name, side });
    }
  }
  operatorHits.sort((a, b) => score(a.name) - score(b.name) || a.name.localeCompare(b.name) || a.map.localeCompare(b.map));
  return [...mapHits, ...operatorHits].slice(0, limit);
}
