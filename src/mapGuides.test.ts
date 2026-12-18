import { describe, expect, it } from 'vitest';
import { mapGuides } from './mapGuides';
import { lessons } from './lessonCatalog';
import { maps } from './data';
import { getMapProvenance } from './mapProvenance';
import { slugify } from './slug';
// @ts-expect-error plain JS build script
import { renderPage, sitemap, pathFor } from '../scripts/prerender.mjs';

describe('map guides', () => {
  it('covers 15 ranked maps with 4 complete bilingual sites each', () => {
    expect(mapGuides).toHaveLength(15);
    for (const g of mapGuides) {
      expect(g.sites).toHaveLength(4);
      expect(g.sources.length).toBeGreaterThanOrEqual(2);
      expect(Number.isFinite(Date.parse(g.verifiedAt))).toBe(true);
      for (const s of g.sites) for (const k of ['summary', 'attack', 'defence', 'mistake'] as const) {
        expect(s[k].en.length).toBeGreaterThan(20);
        expect(s[k].es.length).toBeGreaterThan(20);
      }
      for (const src of g.sources) expect(src.url.startsWith('https://')).toBe(true);
    }
  });
  it('routes every guide slug to its map', () => {
    for (const g of mapGuides) expect(slugify(g.name)).toBe(g.slug);
    expect(slugify('Café Ünïcode 2')).toBe('cafe-unicode-2');
  });
  it('marks every guided map as verified in the library', () => {
    for (const g of mapGuides) {
      const record = maps.find(m => m.name === g.name);
      expect(record, g.name).toBeTruthy();
      expect(getMapProvenance(record!).isVerified).toBe(true);
    }
  });
  it('prerenders a page per language with hreflang and og:image', () => {
    const tpl = '<html lang="en"><head><title>x</title><meta name="description" content="d" /><meta property="og:title" content="t" /></head><body><div id="root"></div></body></html>';
    const g = mapGuides[0];
    const es = renderPage(tpl, g, 'es');
    expect(es).toContain('<html lang="es">');
    expect(es).toContain('hreflang="en"');
    expect(es).toContain(`og/${g.slug}.png`);
    expect(es).toContain(g.sites[0].attack.es.slice(0, 20));
    expect(pathFor('bank', 'es')).toBe('/siege-institute/es/maps/bank/');
    for (const g of mapGuides) for (const l of ['en', 'es']) expect(sitemap()).toContain(pathFor(g.slug, l));
  for (const lesson of lessons) for (const lang of ['en', 'es']) {
    expect(sitemap()).toContain(`/academy/lessons/${lesson.id.toLowerCase()}/`);
    expect(sitemap()).toContain(`${lang === 'es' ? '/es' : ''}/academy/lessons/${lesson.id.toLowerCase()}/`);
  }
  const locs = [...sitemap().matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  expect(new Set(locs).size).toBe(locs.length);
  });
});
