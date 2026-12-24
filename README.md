# Siege Institute

**Understand the game. Control the outcome.**

Siege Institute is an independent Rainbow Six Siege knowledge and performance platform connecting **Academy, Research, Map Intelligence, Player Reference and Competitive Development**.

## Mission

Build an international environment where structured education, rigorous research and competitive practice reinforce one another. Research informs education; education develops players; competitive practice turns knowledge into repeatable performance.

## Institutional architecture

- **THE INSTITUTE** — governance, standards and direction
- **ACADEMY** — progressive curriculum and player development
- **RESEARCH** — mechanics, maps, operators, tactics and performance analysis
- **COMPETITIVE** — player development, team systems, scouting and VOD workflows
- **ARCHIVE** — structured knowledge, reference records and reusable formats
- **NETWORK** — community and collaboration

## Knowledge source

Siege Institute maintains its own structured knowledge base for map dossiers, player references and competitive learning. The website presents that material through searchable, interactive tools and editorial resources.

The current content library includes:

- **20 Academy lessons** across foundations, mechanics, map intelligence, utility, teamplay, strategy, analysis and performance.
- **27 map dossiers** with map classification, tactical objectives, attack and defence guidance, operator references, round plans and common mistakes.
- **52 player profiles** from the professional-player directory: the historical Top 50 and featured profiles.
- **12 research records** covering mechanics, information, map control, communication, utility, trading, tempo, VOD review, operator roles, setup repeatability and platform comparison.
- **20 Archive formats** for maps, operators, strategy, VOD analysis, scouting, player development and research.
- **Interactive tools** for sensitivity comparison, player-setting comparison and practice-session planning, with browser-local academy completion and a saved training-session history.
- **Manual VOD review workspace** with match records, round/timestamped observations, decision analysis and follow-up learning actions. VOD notes remain in browser storage.
- **User-controlled JSON backup** for academy progress, practice history and VOD reviews, with schema validation on import.

Player settings are presented as recorded in their published player profiles. The historical Top 50 label describes the directory's documented earnings-based reference; it is not a current skill ranking. Fields without a published value remain displayed as “—” rather than being estimated.

## Live platform

- **Website:** https://hexdrifter0.github.io/siege-institute/
- **Repository:** https://github.com/HexDrifter0/siege-institute
- **Deployment:** GitHub Actions builds the Vite application and publishes the generated `dist/` directory.

## Technology

React 18 · TypeScript · Vite · CSS · GitHub Pages

The deployed experience is a static, client-side application on GitHub Pages. Search, filters, comparisons and practice tools run in the browser.

Optional accounts use the Supabase Auth client integration (Google sign-in or an email magic link). A signed-in player's workspace is designed to sync to Supabase (`public.user_workspace`, protected by row-level security); without an account, progress stays in browser storage. The repository contains six migrations and RLS tests. The configured remote project's health, provider settings and live RLS behaviour have not been independently verified; see the architecture and privacy documents for the verification boundary.

Not part of the current runtime: a CMS, live game-data synchronisation, payment processing and community moderation.

Map guides: 15 maps have per-site attack/defence guides with cited sources (`src/mapGuides.ts`); the wider catalogue contains 27 map records. Guide coverage and catalogue size are distinct. `npm run build` also prerenders one static page per map and language (`/maps/<map>/` and `/es/maps/<map>/`) with hreflang, Open Graph images, `sitemap.xml` and `robots.txt` (`scripts/prerender.mjs`).

### Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Editorial principles

- Siege Institute maintains the canonical editorial knowledge base.
- Preserve the meaning and context of the original records.
- Attribute external sources and link to the underlying reference.
- Distinguish documented settings, tactical recommendations and research hypotheses.
- Do not invent player settings, team affiliations, official statistics or game mechanics.
- Present map recommendations as role-based guidance that adapts to site, bans and team composition.
- Keep the interface focused on the content; avoid repeating editorial caveats on every page.

## Project documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Product scope](docs/PRODUCT-SCOPE.md)
- [Curriculum map](docs/CURRICULUM-MAP.md)
- [Research protocol](docs/RESEARCH-PROTOCOL.md)
- [Rainbow Six Siege intelligence brief — December 2026](docs/INTELLIGENCE-BRIEF-2026-12.md)
- [Database architecture](docs/DATABASE-ARCHITECTURE.md)
- [Legal and trust checklist](docs/LEGAL-AND-TRUST-CHECKLIST.md)
- [Data and privacy map](docs/DATA-AND-PRIVACY-MAP.md)
- [Threat model](docs/THREAT-MODEL.md)
- [Competitive handbook](docs/COMPETITIVE-HANDBOOK.md)
- [Brand direction](docs/BRAND-DIRECTION.md)
- [Content taxonomy](docs/CONTENT-TAXONOMY.md)
- [Product roadmap](docs/PRODUCT-ROADMAP.md)
- [Performance and accessibility standard](docs/PERFORMANCE-AND-ACCESSIBILITY.md)
- [Player training workstation](docs/PLAYER-TRAINING-WORKSTATION.md)
- [Academy curriculum](docs/ACADEMY-CURRICULUM.md)
- [Map library register](docs/MAP-LIBRARY-REGISTER.md)
- [Map dossiers](docs/MAP-DOSSIERS-FOUNDATION.md)
- [Public player settings dataset](docs/PLAYER-SETTINGS-DATASET.md)
- [Content operations](docs/CONTENT-OPERATIONS.md)
- [Release QA checklist](docs/RELEASE-QA-CHECKLIST.md)
- [VOD review and local data backup guide](docs/VOD-REVIEW-AND-LOCAL-BACKUP.md)

## Independence and intellectual property

Siege Institute is an independent fan, education and research project. It is not affiliated with, endorsed by or sponsored by Ubisoft Entertainment. Rainbow Six Siege and related marks belong to their respective owners. Game assets, logos, screenshots, music and third-party material remain subject to their respective rights.

## Licence

The repository includes a GNU Affero General Public License v3.0. Third-party content, trademarks and external assets remain governed by their own rights and terms; the repository licence does not grant rights to those materials.

## Release

**Public web edition · December 2026**
