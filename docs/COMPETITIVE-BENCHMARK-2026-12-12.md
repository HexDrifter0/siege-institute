# Competitive Benchmark — 12 December 2026

This register records observable product patterns, not endorsements or claims of partnership. References were checked on 12 December 2026. Features may change; verify again before implementation. Do not copy protected UI, branding, datasets or editorial text.

## Decision summary

Siege Institute's differentiator should be the bridge between **learning → deliberate practice → match preparation → VOD reflection → next learning action**. Public trackers are stronger at telemetry; pro analytics are stronger at team/operator/round evidence; aim trainers are stronger at closed-loop skill feedback. The Institute should connect those workflows without pretending to have access to private APIs or live telemetry.

## Reference register

| Reference | Observed capability (checked 2026-12-12) | Value | Adaptation for Siege Institute | Priority |
|---|---|---|---|---|
| [Ubisoft + GRID R6 Esports Data Portal](https://www.ubisoft.com/en-us/esports/rainbow-six/siege/news-updates/3IWFYa5AeScjokfgRVzWRo/ubisoft-and-grid-launch-the-rainbow-six-esports-data-portal) | Ubisoft describes an official professional-team data portal for strategy analysis, scouting and coaching, announced 18 March 2024. Access is for the pro ecosystem; this is not evidence of a public API for this project. | Provenance and controlled access matter as much as analytical depth. | Keep an explicit source/provenance label on every statistic. Never imply access to R6DP. Use public match reports and manual analysis unless an authorised data source is available. | P0 |
| [SiegeGG Pro](https://siege.gg/news/introducing-siegegg-pro-pages-trial-available-now) | Its published feature description includes team/operator lineups by site, opponent and success, with links to individual match pages and round breakdowns. | Contextual tactical analytics beat isolated pick-rate charts. | Extend manual VOD review with structured site, side, operator, lineup, opponent, round outcome and evidence links. Label user-entered analysis as such; avoid invented win rates. | P1 |
| [R6 Tracker / Tracker.gg](https://tracker.gg/r6siege) | Profile stats, match history, operator and map breakdowns, leaderboards; its desktop app describes live rosters, previous-season stats, scoreboard, damage report and match timeline. | A compact profile plus drill-downs makes large datasets navigable. | Keep external tracker links for live/player telemetry. If an authorised feed is ever added, require freshness timestamp, platform, season, mode and unavailable/rate-limited states. No scraping or fake live panel. | P1 |
| [Aimlabs](https://aimlabs.com/) | Training programs, daily missions, personalised routines, performance feedback and coaching features are presented as part of its product. | Training recommendations should lead to a concrete next session and measurable behaviour. | Add a low-complexity review loop to the existing session builder: objective → drill → observable success criterion → self-rating/notes → next session. Do not claim Aimlabs scores predict Siege performance. | P1 |
| [Leetify](https://leetify.com/) | CS2 product messaging centres on automatic match reports, accomplishments, highlights and performance insights. | Explain what happened and why, not only show a score. | Use the existing manual VOD workspace to produce a concise after-action report: evidence, decision, consequence, alternative, recurring pattern and one follow-up drill. Clearly mark manual/user-entered evidence. | P1 |
| [R6 stats.cc API docs](https://r6.stats.cc/docs) | Public API documentation describes profile, match, map, operator, session and leaderboard endpoints; some leaderboard areas are marked beta. | A data contract can enable richer profiles, but provider stability and terms must be assessed. | Treat as a candidate provider only. Before integration, review terms, rate limits, attribution, platform coverage, freshness, privacy and failure behaviour. No API key in the static client. | P2 |

## Product implications

### 1. Build the learning-to-performance loop first

The existing release already has Academy lessons, study manuals, map dossiers, player references, practice planning and manual VOD review. The highest-value next increment is not another top-level section. It is a consistent cross-linking model:

1. Each lesson states one or more observable behaviours.
2. A practice block references the lesson and its success criterion.
3. A VOD observation can reference the same behaviour and a round/timestamp.
4. The review concludes with one recommended lesson or drill.
5. The user can export the cycle with the existing JSON backup.

Keep the first iteration browser-local. Do not imply cross-device sync.

### 2. Make analytical provenance visible

Every analytical record should identify one of:
- **Official:** published by Ubisoft/R6 Esports or an authorised competition source.
- **Third-party:** supplied by a named tracker or statistics provider.
- **Editorial analysis:** Siege Institute interpretation, with author/date and evidence.
- **User-entered:** manually recorded in a personal workspace.
- **Hypothesis:** an unverified explanation requiring further review.

Never merge these into one unqualified “stat”.

### 3. Treat map intelligence as a decision aid

Map pages should help users answer: which site, which win condition, which control areas, what utility is required, what is the fallback, and what should be reviewed after the round? Recommendations must be conditional on site, side, bans, operator availability and team composition. Avoid universal “best lineup” claims without a cited sample and context.

### 4. Mobile and accessibility acceptance

For every new workflow:
- One-column reading and interaction on narrow screens.
- Touch targets and focus states usable without hover.
- Keyboard-operable navigation and dialogs.
- Labels and errors announced to assistive technology.
- Reduced-motion support.
- No horizontal overflow in tables; use stacked cards or controlled scrolling.
- Empty, loading, saved, invalid-import and storage-unavailable states.

## Current implementation boundary (repository inspection)

The live README and architecture document describe a React 18 + TypeScript + Vite static client deployed through GitHub Pages. The current public application has browser-local learning progress, practice history, VOD notes and JSON backup. Supabase/Auth, cloud persistence, live game-data synchronisation, CMS and team moderation are explicitly outside the deployed runtime. The roadmap requires a dedicated approved Supabase project, migrations, RLS/grants and integration tests before that boundary changes.

The navigation currently exposes Academy, maps, player references, research, archive, individual development, team/operations and competitive intelligence sections. The last commit on main (7 December? verify exact date in GitHub before citing in a release note) adds study manuals and hierarchical navigation. This benchmark does not assert that every listed screen has passed end-to-end QA.

## Backlog (ranked)

- **P0 — Trust:** add a visible provenance/freshness pattern to any future statistics; retain explicit unavailable states.
- **P1 — Product loop:** connect lesson objectives, practice blocks and VOD observations with stable content IDs; add export coverage and regression tests.
- **P1 — VOD usefulness:** produce a structured after-action summary from existing manual notes without adding AI or remote processing.
- **P1 — Mobile QA:** test nested navigation, study manuals, VOD forms and JSON import/export at phone widths and keyboard-only.
- **P2 — Data integration discovery:** compare provider terms, platform coverage, rate limits and data freshness before selecting an API.
- **P2 — Team features:** defer until authentication, tenant isolation, RLS and account deletion/export are proven.

## Sources and limitations

- Ubisoft announcement: [Ubisoft and GRID launch the Rainbow Six Esports Data Portal](https://www.ubisoft.com/en-us/esports/rainbow-six/siege/news-updates/3IWFYa5AeScjokfgRVzWRo/ubisoft-and-grid-launch-the-rainbow-six-esports-data-portal) (18 March 2024).
- SiegeGG: [Introducing SiegeGG Pro](https://siege.gg/news/introducing-siegegg-pro-pages-trial-available-now) (30 June 2024).
- Tracker.gg: [Rainbow Six Siege stats and tracker](https://tracker.gg/r6siege) (checked 12 December 2026).
- Aimlabs: [Official product site](https://aimlabs.com/) (checked 12 December 2026).
- Leetify: [Official product site](https://leetify.com/) (checked 12 December 2026).
- stats.cc: [R6 API documentation](https://r6.stats.cc/docs) (checked 12 December 2026).

This is a product/UX benchmark, not a full legal, API-terms or security review of third-party providers. Publicly visible product descriptions do not establish permission to reuse their data.
