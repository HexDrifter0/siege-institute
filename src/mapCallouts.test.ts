import { describe, expect, it } from 'vitest';
import { calloutMaps } from './mapCallouts';
import { layoutCallouts } from './CalloutPlan';
import { guideFor } from './mapGuides';

describe('callout maps', () => {
  for (const name of ['Clubhouse', 'Oregon']) {
    const data = calloutMaps[name];
    it(`${name}: every bomb-site room is a callout on the site's floor`, () => {
      expect(data.sites).toHaveLength(4);
      for (const site of data.sites) for (const room of site.rooms) expect(data.labels.some(l => l.en === room && l.floor === site.floor)).toBe(true);
    });
    it(`${name}: has bilingual names and sources`, () => {
      for (const l of data.labels) { expect(l.en.length).toBeGreaterThan(1); expect(l.es.length).toBeGreaterThan(1); }
      expect(data.sources.some(s => s.url.includes('ubisoft.com'))).toBe(true);
    });
    it(`${name}: site floors match the map guide`, () => {
      const guide = guideFor(name)!;
      expect(data.sites.map(s => s.floor).sort()).toEqual(guide.sites.map(s => s.floor).sort());
    });
    it(`${name}: layout leaves no overlapping chips`, () => {
      for (const floor of data.floors) {
        const placed = layoutCallouts(data.labels.filter(l => l.floor === floor || (floor === '1F' && l.floor === 'OUT')), [], true);
        for (let i = 0; i < placed.length; i++) for (let j = i + 1; j < placed.length; j++) {
          const a = placed[i], b = placed[j];
          const overlap = Math.abs(a.px - b.px) < (a.w + b.w) / 2 && Math.abs(a.py - b.py) < 26;
          expect(overlap, `${a.en} / ${b.en} on ${floor}`).toBe(false);
        }
      }
    });
  }
});
