// Writes one static HTML page per map guide and language, plus sitemap.xml and robots.txt.
// Runs after `vite build`. Crawlers get real content; the SPA takes over on load.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapGuides } from '../src/mapGuides.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ORIGIN = 'https://hexdrifter0.github.io';
const BASE = '/siege-institute/';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const pathFor = (slug, lang) => `${BASE}${lang === 'es' ? 'es/' : ''}maps/${slug}/`;

const copy = {
  en: { title: n => `${n} guide: every bomb site, attack and defence (Y11S4) | Siege Institute`, atk: 'Attack', def: 'Defence', err: 'Common mistake', src: 'Sources', checked: 'Checked', ops: 'Operators' },
  es: { title: n => `Guía de ${n}: todos los sitios, ataque y defensa (Y11S4) | Siege Institute`, atk: 'Ataque', def: 'Defensa', err: 'Error común', src: 'Fuentes', checked: 'Comprobado', ops: 'Operadores' },
};

export function renderPage(template, guide, lang) {
  const c = copy[lang];
  const url = ORIGIN + pathFor(guide.slug, lang);
  const desc = guide.overview[lang].slice(0, 155);
  const image = `${ORIGIN}${BASE}og/${guide.slug}.png`;
  const head = [
    `<title>${esc(c.title(guide.name))}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${ORIGIN + pathFor(guide.slug, 'en')}" />`,
    `<link rel="alternate" hreflang="es" href="${ORIGIN + pathFor(guide.slug, 'es')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${ORIGIN + pathFor(guide.slug, 'en')}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(c.title(guide.name))}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_GB'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');
  const sites = guide.sites.map(s => `<section><h2>${esc(s.name)} (${esc(s.floor)})</h2><p>${esc(s.summary[lang])}</p><h3>${c.atk}</h3><p>${esc(s.attack[lang])}</p><p>${c.ops}: ${esc(s.attackOperators.join(', '))}</p><h3>${c.def}</h3><p>${esc(s.defence[lang])}</p><p>${c.ops}: ${esc(s.defenceOperators.join(', '))}</p><h3>${c.err}</h3><p>${esc(s.mistake[lang])}</p></section>`).join('');
  const sources = guide.sources.map(s => `<li><a href="${esc(s.url)}" rel="noreferrer">${esc(s.name)}</a></li>`).join('');
  const body = `<main class="prerender"><article><h1>${esc(guide.name)}</h1><p>${esc(guide.overview[lang])}</p>${sites}<h2>${c.src}</h2><ul>${sources}</ul><p>${c.checked}: ${guide.verifiedAt} · ${esc(guide.season)}</p></article></main>`;
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<meta property="og:[^>]*>\s*/g, '')
    .replace(/<meta name="twitter:card"[^>]*>/, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

export function sitemap() {
  const urls = [`${ORIGIN}${BASE}`, `${ORIGIN}${BASE}maps`];
  const entries = urls.map(u => `<url><loc>${u}</loc></url>`);
  for (const g of mapGuides) for (const lang of ['en', 'es']) {
    const alt = ['en', 'es'].map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN + pathFor(g.slug, l)}"/>`).join('');
    entries.push(`<url><loc>${ORIGIN + pathFor(g.slug, lang)}</loc><lastmod>${g.verifiedAt}</lastmod>${alt}</url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (!existsSync(join(dist, 'index.html'))) throw new Error('Run vite build first');
  const template = readFileSync(join(dist, 'index.html'), 'utf8');
  for (const g of mapGuides) for (const lang of ['en', 'es']) {
    const file = join(dist, pathFor(g.slug, lang).replace(BASE, ''), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderPage(template, g, lang));
  }
  writeFileSync(join(dist, 'sitemap.xml'), sitemap());
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}${BASE}sitemap.xml\n`);
  console.log(`prerendered ${mapGuides.length * 2} map pages`);
}
