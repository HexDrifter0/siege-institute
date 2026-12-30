# Engineering Backlog — Siege Institute

**Reviewed:** 31 December 2026  
**Repository baseline:** `main` at `590e07b995d382fb18e60133c3ba42c477766a7f`  
**Status rule:** checked means supported by current repository code/configuration; remote service operation and real-device behaviour require separate evidence.

## P0 — Reliability, security and truthful product state

- [x] React/TypeScript/Vite application and Vitest runner are configured.
- [x] Supabase client, Auth lifecycle and workspace persistence are implemented in `src/CloudAuth.tsx`.
- [x] Six migration files and database test suite are present in the repository; remote application state is not established by file presence.
- [ ] Verify the configured Supabase project, Auth providers, production RLS policies and cross-user isolation without modifying remote data.
- [ ] Test workspace transitions: guest → sign-in, user A → user B, sign-out, token refresh, offline save, failed save and retry.
- [ ] Review debounced-save lifecycle and pagehide/visibility flush behaviour for duplicate, stale or lost writes.
- [ ] Complete privacy-provider retention, lawful-basis, processor and controller/contact verification; do not describe telemetry as anonymous without evidence.
- [ ] Run keyboard, screen-reader, mobile and storage-quota QA on current production build.
- [ ] Add regression tests for auth/workspace transitions and VOD import/export.

## P1 — Game-data accuracy and learning quality

- [ ] Audit all 27 map records for current playlist, site names, floors, source quality and verification date.
- [ ] Audit the 15 per-site map guides; distinguish source-backed claims from in-game observations and recommendations.
- [ ] Re-verify Bank after the Y11S4 map update in a controlled custom game; current guide's source-review timestamp is not proof of in-game validation.
- [ ] Review Osa, Flores and Thorn dossiers against Y11S4.1 notes dated 15 Dec 2026.
- [ ] Add build/season, platform, source URL and verification status to volatile game-data records.
- [ ] Turn lessons into teach → practise → assess units with explicit learning outcomes and feedback.
- [ ] Connect an existing Academy objective to a Practice activity and a manually tagged VOD review; avoid creating a parallel progress system.
- [ ] Review operator recommendations for role, site, utility purpose, dependencies and contingency rather than unsupported “best operator” rankings.

## P1 — Performance, accessibility and UX

- [ ] Validate PR #86 CSS fallback on actual low-end devices; no FPS or Core Web Vitals improvement is yet measured.
- [ ] Audit dynamic content and whether the low-end/reduced-motion behaviours cover elements inserted after initial page load.
- [ ] Measure bundle composition, route-level loading and Core Web Vitals before splitting chunks or adding dependencies.
- [ ] Verify mobile filters, tables, VOD timeline, map selectors and account controls at narrow widths.
- [ ] Add automated tests for navigation, search, map selection, language and VOD workflows.
- [ ] Establish an explicit lint script only after selecting a compatible tool/configuration; do not weaken TypeScript or test checks.

## P2 — Competitive intelligence and team preparation

- [ ] Maintain a dated benchmark of Ubisoft R6 Esports, SiegeGG, Liquipedia, R6 Tracker, Aimlabs, Leetify (UX patterns only) and Siege-specific training/coaching tools.
- [ ] Build a dated 2027 esports format/calendar reference from official Ubisoft rules and announcements.
- [ ] Evaluate original decision-making drills using licensed/owned material only.
- [ ] Explore team preparation briefs and printable map/site plans after individual learning workflows are reliable.

## P3 — Gated future work

- [ ] Team spaces, invitations and shared playbooks only after RLS isolation and threat-model tests.
- [ ] Assisted VOD, transcript import and on-device analysis only after a free-only feasibility review.
- [ ] External AI/transcription, video hosting, licensed data feeds and paid services remain blocked pending explicit approval.

## Current implementation facts

- React 18, TypeScript, Vite and Vitest are declared in `package.json`; scripts include `typecheck`, `test` and `build`. There is no dedicated lint script.
- `src/CloudAuth.tsx` contains Supabase client initialization, session handling, guest local storage, cloud workspace reads/writes and profile upsert logic.
- The configured Supabase project lookup on 31 December 2026 returned `INACTIVE`. Do not describe remote Auth or cloud persistence as operational.
- Six migration files are present under `supabase/migrations/`; database tests are run by CI against a local Supabase instance. This does not verify the remote project's applied migration history.
- `src/mapGuides.ts` includes a Bank guide with `verifiedAt: 2026-12-18`; this is a source-review timestamp, not a claim of in-game validation.
- `public/perf-lite.js` sets the low-end class. PR #86 adds CSS consumers for that class; no real-device performance result is claimed.
- GitHub Pages is the declared hosting target. Do not change hosting, workflows, secrets or project settings without approval.

## Execution update — 31 December 2026

- PR #88 was merged by squash after CI run #354 passed on the exact PR head `2d50e431b57ba9247d91afc8686d21dbba46abcc`. Both CI jobs passed: `build` (install, typecheck, Vitest, production build) and `db` (local Supabase startup and database tests).
- Merge commit: `590e07b995d382fb18e60133c3ba42c477766a7f`. The remote `main` branch was re-read and matched this SHA.
- Two obsolete inline review threads about future-dated benchmark consultation entries were resolved after the dated follow-up corrected the record.
- Direct Supabase project lookup returned `INACTIVE`. No restore, database query, migration, credential change or remote mutation was attempted.
- `docs/ARCHITECTURE.md` was found to contradict the current code: it still claimed Supabase had not been connected, while `src/CloudAuth.tsx` contains the integration. A documentation-only reconciliation is proposed in branch `docs/reconcile-architecture-state-2026-12-31`; it distinguishes implemented client code from unavailable/unverified remote operation.
- No local test/build result is claimed from this connected GitHub editing environment. The CI results above are the authoritative automated validation for PR #88.

## Execution discipline

Work on feature/fix branches, never commit directly to `main`. Inspect complete diffs and current CI before merge. Never claim remote service, deployment, device, accessibility or game-build verification that has not actually been performed. Preserve historical snapshots by adding dated revisions rather than silently rewriting their evidence.
