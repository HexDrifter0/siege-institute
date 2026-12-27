# Competitive Benchmark Register

**First review:** 11 December 2026  
**Purpose:** Convert verified competitive-product patterns into scoped Siege Institute improvements. This register records observations, not endorsements or copied designs.

| Reference | Consulted | Verified pattern | Value to Siege Institute | Adaptation | Priority |
|---|---:|---|---|---|---|
| Ubisoft — Operators (https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators) | 11 Dec 2026 | Official operator catalogue with attacker/defender context and specialty filters. | Establishes a dependable baseline for operator identity and official role taxonomy. | Link operator dossiers to official operator records; preserve a dated game-version context for any tactical interpretation. | P1 |
| Ubisoft — Maps (https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps) | 11 Dec 2026 | Official map catalogue with playlist context and map guides. | Primary reference for map availability and official map identity. | Add source/date and playlist status to map records; separate official facts from Siege Institute tactical analysis. | P0 |
| Ubisoft — Year 11 roadmap (https://www.ubisoft.com/en-us/game/rainbow-six/siege/news-updates/roadmap) | 11 Dec 2026 | Dated live-service roadmap with release status and seasonal updates. | Helps identify content that may invalidate existing lessons and map dossiers. | Maintain a patch-review queue; never infer in-game mechanics from roadmap summaries alone. | P0 |
| SiegeGG (https://siege.gg/) and SiegeGG Pro announcement (https://siege.gg/news/introducing-siegegg-pro-pages-trial-available-now) | 11 Dec 2026 | Competitive news, match pages and deeper team/operator/lineup analysis with objective and round context. | Demonstrates the value of moving beyond aggregate win rates into matchup, lineup and round evidence. | Build a sourced VOD-review workflow and structured round observations before attempting dashboards. Do not reproduce proprietary Pro datasets. | P1 |
| R6 Tracker (https://tracker.gg/r6siege/) | 11 Dec 2026 | Player profiles, match history, operator/map statistics, leaderboards and desktop live-match overlays. | Strong reference for player-centric information architecture and progressive drill-down. | Keep Siege Institute focused on learning and preparation; clearly label the current absence of live match ingestion. | P1 |
| Tracker.gg standalone app (https://tracker.gg/r6siege/articles/standalone-r6-tracker-app/) | 11 Dec 2026 | Responsive native desktop interface, live roster, damage report and match timeline overlays. | Shows how useful round-by-round context is when data access exists. | Use the timeline as a model for a manual VOD annotation worksheet that works on console too. | P2 |
| Liquipedia Rainbow Six (https://liquipedia.net/rainbowsix/Siege) | 11 Dec 2026 | Structured tournament, team, player, match and transfer reference with competition tiers and filters. | Useful information architecture for a future competitive directory and event reference. | Add dated event/team records only when the source and maintenance process are defined. | P2 |
| Ubisoft + GRID R6 Esports Data Portal (https://www.ubisoft.com/en-us/esports/rainbow-six/siege/news-updates/3IWFYa5AeScjokfgRVzWRo/ubisoft-and-grid-launch-the-rainbow-six-esports-data-portal) | 11 Dec 2026 | Official data access initiative for professional teams, strategy analysis and scouting. | Establishes the distinction between official esports data access and public fan statistics. | Do not imply Siege Institute has access to the professional portal or licensed feeds. | P0 |
| Aimlabs | Not yet verified in this review | No feature claim recorded. | Potential reference for deliberate-practice design and training feedback. | Review current public product documentation before adapting any specific workflow. | Research |
| Leetify | Not yet verified in this review | No feature claim recorded. | Potential cross-esport reference for turning match evidence into actionable feedback; not a Rainbow Six data source. | Verify current feature set and applicability before making a design decision. | Research |

## Dated refresh — 28 December 2026

| Reference | Consulted | Verified pattern | Value to Siege Institute | Adaptation | Priority |
|---|---:|---|---|---|---|
| [Siegelabs changelog](https://siegelabs.io/changelog) | 28 Dec 2026 (entries dated 26 Dec) | Quick Peek now supports optional left/right leaning with toggle/hold controls; controller support covers navigation and drills, with controller-specific sensitivity/progress and separate leaderboards except Game Sense. | Input method changes what a practice score means; controller and mouse runs should not be casually compared. | Store input method and relevant setup with every future practice result; ensure non-mouse navigation and mobile fallbacks before adding new drills. | P1 |
| [Siegelabs disclaimer](https://siegelabs.io/disclaimer) | 28 Dec 2026 | Explicitly warns that browser scores can reflect hardware, connection, browser timing and input method, and do not guarantee in-game results. | Establishes a useful evidence boundary for training claims. | Label drill conditions and avoid converting practice scores into claims about ranked performance. | P1 |
| [SiegeGG Pro feature overview](https://siege.gg/news/introducing-siegegg-pro-pages-trial-available-now) | 28 Dec 2026 (article dated 30 Jun 2024) | Team operator lineups can be examined by site and opponent, linked to relevant matches/rounds, and filtered by date, tournament and opponent. | Strong example of contextual, traceable analysis rather than isolated aggregate rates. | Keep future team/VOD observations linked to map, site, opponent, match and round evidence; do not reproduce proprietary datasets. | P1 |

## Decision rules

1. Official Ubisoft sources establish published game facts and release context; they do not prove every practical interaction.
2. Third-party player statistics must be labelled by provider, platform, season, freshness and known limitations.
3. Competitive observations require match, round, opponent and sample context. Small samples must not be presented as stable tendencies.
4. Siege Institute should compete on the learning loop: understand → prepare → execute → review → practise. It should not pretend to be a live-statistics provider without data access.
5. Revisit this register after material product changes or seasonal game updates. Update the consultation date and record what was actually checked.
