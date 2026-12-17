# Engineering state and competitive benchmark — 17 December 2026

**Repository:** `HexDrifter0/siege-institute`  
**Reviewed base:** `9de0fd106464d362a750600494522b3d75effac7`  
**Scope:** GitHub source, current CI configuration, workspace synchronisation, product/architecture documentation and public competitor references.  
**Method:** Static repository inspection and public-source review. No production account, database, or browser session was exercised.

## 1. Repository snapshot

- Main HEAD at review: `9de0fd106464d362a750600494522b3d75effac7`.
- Open pull requests: none returned by repository-scoped GitHub search.
- Open issues: none returned by repository-scoped GitHub search.
- The latest commit changes `src/CloudAuth.tsx`, `src/workspaceSync.ts` and `src/workspaceSync.test.ts`.
- GitHub Actions for that exact commit: **CI succeeded** and **Deploy to GitHub Pages succeeded**.
- CI currently runs `npm install`, `npm run typecheck`, `npm test` and `npm run build`. There is no lint script in the inspected `package.json`.

A successful Pages workflow proves that the publishing workflow completed; it does not prove that every route, authentication flow or persisted-data path works in a real browser.

## 2. Material documentation/runtime drift — P0

The repository's current documentation is internally inconsistent with the checked runtime:

1. `README.md` says account systems and persistent player profiles are not part of the current runtime.
2. `docs/ARCHITECTURE.md` says Supabase has not been connected and no dedicated project has been created.
3. `docs/DATABASE-ARCHITECTURE.md` describes project capacity as a blocker and says no database has been modified.
4. In contrast, `src/CloudAuth.tsx` imports and instantiates Supabase, exposes an `AuthWorkspaceProvider`, restores sessions, subscribes to auth changes, reads/writes `user_workspace`, upserts `profiles`, and queries feature entitlements from `App.tsx`.
5. The same runtime currently offers Google OAuth and email magic-link sign-in. Documentation should describe the actual enabled providers, not an earlier target design.
6. The Supabase client has a repository-level fallback project URL and publishable browser key. A publishable key is not a service-role secret, but the project identity must be reconciled with the approved dedicated-project boundary before any claim that production persistence is safe.

**Interpretation:** source code proves that a Supabase client and flows are implemented; it does not prove that the referenced project is the approved Siege Institute project, that migrations match the deployed schema, that RLS is correct, or that production data is isolated. Do not run writes, migrations, project changes or account tests against the configured backend until project ownership and schema/RLS are independently confirmed.

### Required closure evidence

- Identify the Supabase project referenced by the deployed build and confirm it is dedicated to Siege Institute.
- Compare committed SQL migrations with the actual schema and grants.
- Verify RLS is enabled for every exposed personal-data table and test anonymous denial plus cross-account SELECT/INSERT/UPDATE/DELETE.
- Confirm UPDATE cannot reassign `user_id`; verify child VOD events inherit parent ownership.
- Confirm sign-in providers and redirect URLs match the intended public experience.
- Update README, architecture, database and privacy documents only after those facts are established.

## 3. Workspace synchronisation review

The latest code introduces a debounced, serialised write queue and tests for consecutive functional updates, latest-value debounce, flush-before-sign-out, account identity filtering and serialised pagehide flushing.

Static review confirms useful safeguards:
- writes carry the originating user ID and access token;
- the save callback checks that the active session still belongs to that user;
- write errors are surfaced in application state;
- auth transitions attempt to flush the previous user's pending write before switching;
- the migration adapter checks cloud write errors and reads data back for verification.

Remaining limits:
- Unit tests do not establish browser lifecycle reliability or real Supabase RLS behaviour.
- `pagehide`/visibility flushes are best-effort browser lifecycle handling, not a guarantee that a request completes before process termination.
- The latest QA checklist still requires manual desktop/mobile and persistence testing.
- Do not close the data-integrity workstream until the owner completes the real-account checks and the backend boundary is verified.

## 4. Competitive benchmark — checked 17 December 2026

| Reference | Observed capability (source checked) | Value to Siege Institute | Adaptation | Priority |
|---|---|---|---|---|
| Ubisoft + GRID R6 Data Portal | Official esports data portal for professional teams; access is requested and commercial access is not universally free. Ubisoft announced the partnership on 18 March 2024. | Establishes the distinction between official esports telemetry and public/community statistics. | Keep an explicit provenance class on every statistic; do not imply public access to GRID feeds or scrape restricted data. | P1 |
| SiegeGG Pro | Team/player operator and lineup analysis by map/site, repicks, bans, opponent/date/tournament filters, linked match/round context. | Demonstrates that useful competitive analysis is contextual, not a single aggregate rating. | Build editorial case studies and VOD-review prompts around map, site, side, lineup and round context; do not reproduce its proprietary dataset. | P1 |
| Tracker.gg R6 | Public profiles, match history, operator/map statistics; desktop app advertises live roster, previous-season roster, scoreboard, damage report and match timeline. | Strong benchmark for player-facing information hierarchy and match context. | Focus Siege Institute on turning a user's own notes and practice outcomes into learning actions, rather than duplicating live tracking. | P2 |
| R6 Arenyze | Publicly advertises player stats, ranks, map/operator/weapon database and a developer API with plan/rate-limit considerations. | Potential alternative data provider; coverage and terms must be validated before dependence. | Conduct a separate API contract, attribution, freshness, privacy and rate-limit assessment before integration. | P2 |

### Source register

- GRID R6 Data Portal: https://grid.gg/get-rainbow-six/
- Ubisoft announcement of the Ubisoft/GRID portal (18 March 2024): https://www.ubisoft.com/en-us/esports/rainbow-six/siege/news-updates/3IWFYa5AeScjokfgRVzWRo/ubisoft-and-grid-launch-the-rainbow-six-esports-data-portal
- SiegeGG Pro feature description (30 June 2024): https://siege.gg/news/introducing-siegegg-pro-pages-trial-available-now
- Tracker.gg R6 feature page: https://r6.tracker.network/
- Tracker.gg desktop feature page: https://tracker.gg/r6siege/
- R6 Arenyze: https://r6.arenyze.com/

These sources were checked on 17 December 2026. Provider feature descriptions are not evidence that Siege Institute has access to their APIs or data.

## 5. Product/content findings

- The checked `docs/CONTENT-AUDIT.md` snapshot dated 15 December records 20 incomplete Academy lessons, 8 incomplete manuals, 27 map dossiers without verifiable source URLs/review dates and 52 incomplete player profiles. This is a static inventory, not a fresh verification of every gameplay claim.
- `README.md` lists 19 lessons while the audit records 20 in the current lesson array; reconcile the catalogue count.
- The intelligence brief dated 10 December is explicitly a snapshot. Re-check Ubisoft's current Y11S4 patch notes/addendum and current build before editing operator, weapon, ranked or Bank claims.
- The product roadmap correctly says not to fabricate live stats or claim secure server-side integrations without a supported backend.

## 6. Prioritised backlog

| Priority | Item | Acceptance evidence |
|---|---|---|
| P0 | Reconcile Supabase project identity, deployed env and actual schema/RLS | Confirmed project ownership; migration/schema diff; anonymous and cross-user integration tests |
| P0 | Complete real browser persistence/account-switch QA for workspace sync | Recorded device/browser, tested commit, account A/B results and recovery behaviour |
| P1 | Bring README, architecture, database and privacy docs into alignment with the verified runtime | One consistent current-state description; no target-state statements presented as deployed facts |
| P1 | Reconcile lesson catalogue count and source/review metadata | 20 lesson IDs accounted for; every published factual claim has a traceable source/version |
| P1 | Revalidate map dossiers, starting with Bank after Y11S4 | Build/platform, source links, reviewer, verified date and explicit unknowns |
| P2 | Add end-to-end learner loop between lesson, practice session and VOD action | A user can set a learning goal, record practice, review an observation and see the next action |
| P2 | Evaluate R6 Arenyze API contract without integrating it yet | Terms, quotas, coverage, provenance and failure behaviour documented |

## 7. Changes in this audit

This file records verified findings and a dated competitor benchmark. It intentionally makes no runtime, backend, secret, hosting, permission or database changes. Those changes would be unsafe before the P0 project-identity and RLS boundary is reconciled.
