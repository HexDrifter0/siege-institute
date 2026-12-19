import { describe, expect, it } from 'vitest';
import { maps } from './data';
import { searchCatalog } from './homeSearch';

describe('home search', () => {
  it('needs at least two characters', () => { expect(searchCatalog('b', maps)).toEqual([]); });
  it('finds maps by name, accent and case insensitive', () => {
    expect(searchCatalog('club', maps)[0]).toEqual({ kind: 'map', name: 'Clubhouse', map: 'Clubhouse' });
    expect(searchCatalog('OREG', maps)[0].map).toBe('Oregon');
  });
  it('finds operators and points to a real map dossier', () => {
    const hits = searchCatalog('thermite', maps);
    expect(hits.length).toBeGreaterThan(0);
    for (const h of hits) { expect(h.kind).toBe('operator'); expect(maps.some(m => m.name === h.map)).toBe(true); }
  });
  it('returns nothing for unknown text', () => { expect(searchCatalog('zzzz', maps)).toEqual([]); });
});
