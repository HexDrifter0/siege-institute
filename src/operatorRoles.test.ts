import { describe, it, expect } from 'vitest';
import { operatorRoles } from './MapDossier';
import { mapGuides } from './mapGuides';
import { maps } from './data';

describe('operator roles', () => {
  it('has a real role (no placeholder) for every operator used on map pages', () => {
    const names = new Set<string>();
    for (const m of maps as Array<{ attackPicks?: string[]; defencePicks?: string[] }>) [...(m.attackPicks ?? []), ...(m.defencePicks ?? [])].forEach(n => names.add(n));
    for (const g of mapGuides) [...g.attackOperators, ...g.defenceOperators].forEach(n => names.add(n));
    const missing = [...names].filter(n => !operatorRoles[n]);
    expect(missing).toEqual([]);
  });
});
