// Writes static HTML pages for every visible menu destination, lesson and map guide.
// Runs after `vite build`; the SPA takes over after the page loads.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mapGuides } from '../src/mapGuides.ts';
import { lessons } from '../src/lessonCatalog.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ORIGIN = 'https://hexdrifter0.github.io';
const BASE = '/siege-institute/';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const pathFor = (slug, lang) => `${BASE}${lang === 'es' ? 'es/' : ''}maps/${slug}/`;

const copy = {
  en: { title: n => `${n} guide: every bomb site, attack and defence (Y11S4) | Siege Institute`, atk: 'Attack', def: 'Defence', err: 'Common attacker mistake', src: 'Sources', checked: 'Checked', ops: 'Operators' },
  es: { title: n => `Guía de ${n}: todos los sitios, ataque y defensa (Y11S4) | Siege Institute`, atk: 'Ataque', def: 'Defensa', err: 'Error común del ataque', src: 'Fuentes', checked: 'Comprobado', ops: 'Operadores' },
};

const flags = {
  scouting: process.env.VITE_FLAG_SCOUTING === 'true',
  rankFeatures: process.env.VITE_FLAG_RANK_FEATURES === 'true',
  teamTools: process.env.VITE_FLAG_TEAM_TOOLS === 'true',
  competitive: process.env.VITE_FLAG_COMPETITIVE === 'true',
};

const menuRoutes = [
  { slug: '', title: { en: 'Overview', es: 'Inicio' } },
  { slug: 'academy', title: { en: 'Academy', es: 'Academia' } },
  { slug: 'academy/lessons', title: { en: 'Lessons', es: 'Lecciones' } },
  { slug: 'academy/study-manuals', title: { en: 'Study manuals', es: 'Apuntes teóricos' } },
  { slug: 'maps', title: { en: 'Map library', es: 'Mapas' } },
  { slug: 'player-lab', title: { en: 'Player Lab', es: 'Laboratorio de jugador' } },
  { slug: 'performance-lab', title: { en: 'Performance Lab', es: 'Rendimiento' } },
  { slug: 'tools', title: { en: 'Tools', es: 'Herramientas' } },
  { slug: 'operations', title: { en: 'Operations desk', es: 'Centro de operaciones' }, enabled: flags.teamTools },
  { slug: 'team-hub', title: { en: 'Team Hub', es: 'Centro de equipo' }, enabled: flags.teamTools },
  { slug: 'tactical-lab', title: { en: 'Tactical Lab', es: 'Laboratorio táctico' }, enabled: flags.teamTools },
  { slug: 'utility-lab', title: { en: 'Utility Lab', es: 'Laboratorio de utilidad' }, enabled: flags.teamTools },
  { slug: 'match-preparation', title: { en: 'Match Preparation', es: 'Preparación de partido' }, enabled: flags.teamTools },
  { slug: 'vod-studio', title: { en: 'VOD Studio', es: 'Estudio VOD' }, enabled: flags.teamTools && flags.rankFeatures },
  { slug: 'competitive', title: { en: 'Competitive', es: 'Competición' }, enabled: flags.competitive },
  { slug: 'intelligence-hub', title: { en: 'Intelligence hub', es: 'Centro de inteligencia' }, enabled: flags.competitive },
  { slug: 'player-scouting', title: { en: 'Player Scouting', es: 'Scouting de jugadores' }, enabled: flags.scouting },
  { slug: 'competition-centre', title: { en: 'Competition Centre', es: 'Centro competitivo' }, enabled: flags.competitive },
].filter(route => route.enabled !== false);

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

export function routePath(slug, lang) {
  return `${BASE}${lang === 'es' ? 'es/' : ''}${slug ? `${slug}/` : ''}`;
}

export function renderRoutePage(template, route, lang) {
  const titleText = route.title?.[lang] ?? route.title;
  const title = `${titleText} | Siege Institute`;
  const description = route.description?.[lang] ?? (lang === 'es' ? `Página de ${titleText} en Siege Institute.` : `${titleText} page at Siege Institute.`);
  const url = ORIGIN + routePath(route.slug, lang);
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description.slice(0, 155))}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${ORIGIN + routePath(route.slug, 'en')}" />`,
    `<link rel="alternate" hreflang="es" href="${ORIGIN + routePath(route.slug, 'es')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${ORIGIN + routePath(route.slug, 'en')}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description.slice(0, 155))}" />`,
  ].join('\n    ');
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<link rel="canonical"[^>]*>/, '')
    .replace(/<meta property="og:url"[^>]*>/, '')
    .replace(/<meta property="og:title"[^>]*>/, '')
    .replace(/<meta property="og:description"[^>]*>/, '')
    .replace('</head>', `    ${head}\n  </head>`);
}

export function sitemap() {
  const urls = new Set([ORIGIN + BASE, ORIGIN + routePath('', 'es')]);
  for (const route of menuRoutes) for (const lang of ['en', 'es']) urls.add(ORIGIN + routePath(route.slug, lang));
  for (const lesson of lessons) for (const lang of ['en', 'es']) urls.add(ORIGIN + routePath(`academy/lessons/${lesson.id.toLowerCase()}`, lang));
  const lastmod = new Map();
  for (const guide of mapGuides) for (const lang of ['en', 'es']) {
    const url = ORIGIN + pathFor(guide.slug, lang);
    urls.add(url);
    lastmod.set(url, guide.verifiedAt);
  }
  const entries = [...urls].map(url => {
    const path = url.slice(ORIGIN.length);
    const englishPath = path.startsWith(BASE + 'es/') ? path.replace(BASE + 'es/', BASE) : path;
    const spanishPath = path.startsWith(BASE + 'es/') ? path : path.replace(BASE, BASE + 'es/');
    const alternates = `<xhtml:link rel="alternate" hreflang="en" href="${ORIGIN + englishPath}" /><xhtml:link rel="alternate" hreflang="es" href="${ORIGIN + spanishPath}" />`;
    return `<url><loc>${url}</loc>${lastmod.has(url) ? `<lastmod>${lastmod.get(url)}</lastmod>` : ''}${alternates}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (!existsSync(join(dist, 'index.html'))) throw new Error('Run vite build first');
  const template = readFileSync(join(dist, 'index.html'), 'utf8');
  let rendered = 0;
  for (const guide of mapGuides) for (const lang of ['en', 'es']) {
    const relative = pathFor(guide.slug, lang).replace(BASE, '');
    const file = join(dist, relative, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderPage(template, guide, lang));
    rendered += 1;
  }
  for (const route of menuRoutes) for (const lang of ['en', 'es']) {
    const relative = routePath(route.slug, lang).replace(BASE, '');
    const file = join(dist, relative, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderRoutePage(template, route, lang));
    rendered += 1;
  }
  for (const lesson of lessons) for (const lang of ['en', 'es']) {
    const slug = `academy/lessons/${lesson.id.toLowerCase()}`;
    const route = {
      slug,
      title: { en: `Lesson ${lesson.id}`, es: `Lección ${lesson.id}` },
      description: { en: `Learning dossier for ${lesson.id}.`, es: `Dossier de aprendizaje de ${lesson.id}.` },
    };
    const relative = routePath(slug, lang).replace(BASE, '');
    const file = join(dist, relative, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderRoutePage(template, route, lang));
    rendered += 1;
  }
  writeFileSync(join(dist, 'sitemap.xml'), sitemap());
  console.log(`prerendered ${rendered} pages across both languages`);
}
