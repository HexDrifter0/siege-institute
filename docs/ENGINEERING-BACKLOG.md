# Engineering Backlog — Siege Institute

**Reviewed:** 24 December 2026  
**Repository baseline:** `main` at `948d44ec4b79e1926dce4ac7b295f5dde0bcbae7`  
**Status rule:** checked means supported by current repository code/configuration; remote service operation and real-device behaviour require separate evidence.

## P0 — Reliability, security and truthful product state

- [x] React/TypeScript/Vite application and Vitest runner are configured.
- [x] Supabase client, Auth lifecycle and workspace persistence are implemented in `src/CloudAuth.tsx`.
- [x] Six migration files and pgTAP RLS test suite are present in the repository (verify exact current inventory before changing schema).
- [ ] Verify the configured Supabase project, Auth providers, production RLS policies and cross-user isolation without modifying remote data.
- [ ] Test workspace transitions: guest → sign-in, user A → user B, sign-out, token refresh, offline save, failed save and retry.
- [ ] Review debounced-save lifecycle and pagehide/visibility flush behaviour for duplicate, stale or lost writes.
- [ ] Complete privacy-provider retention, lawful-basis, processor and controller/contact verification; do not describe telemetry as anonymous without evidence.
- [ ] Run keyboard, screen-reader, mobile and storage-quota QA on current production build.
- [ ] Add regression tests for auth/workspace transitions and VOD import/export.

## P1 — Game-data accuracy and learning quality

- [ ] Audit all 27 map records for current playlist, site names, floors, source quality and verification date.
- [ ] Audit the 15 per-site map guides; distinguish source-backed claims from in-game observations and recommendations.
- [ ] Re-verify Bank after the Y11S4 map update in a controlled custom game; current guide was checked 18 Dec and is not proof of geometry validation.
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
- The existence of client integration and migration files does **not** prove the remote Supabase project is reachable, configured correctly or secure in production.
- `src/mapGuides.ts` includes a Bank guide with `verifiedAt: 2026-12-18`; this is a source-review timestamp, not a claim of in-game validation.
- `public/perf-lite.js` sets the low-end class. PR #86 adds CSS consumers for that class; its CI run #342 completed successfully on 23 December, but Codex review could not complete because of usage limits. No real-device performance result is claimed.
- GitHub Pages is the declared hosting target. Do not change hosting, workflows, secrets or project settings without approval.

## Execution discipline

Work on feature/fix branches, never commit directly to `main`. Inspect complete diffs and current CI before merge. Never claim remote service, deployment, device, accessibility or game-build verification that has not actually been performed. Preserve historical snapshots by adding dated revisions rather than silently rewriting their evidence.


## Execution update — 28 December 2026

- Found and corrected in branch `fix/dedupe-guest-workspace-merge-2026-12-28`: `mergeGuestIntoCloud` previously compared guest array items only against the original cloud set. Repeated guest-only entries with the same identity could therefore be appended more than once during a local-to-cloud merge.
- Added regression coverage for repeated object entries (identity = id + date), repeated primitive entries, distinct dates for the same id, cloud-order preservation and input immutability.
- CI is the validation gate for this change; no local test/build result is claimed from the connected GitHub editing environment.
- Supabase project lookup on 28 Dec 2026 confirmed the configured `Siege Institute` project (`gxqsyjqvzgugivwnwxgz`, `eu-west-1`) is `INACTIVE`. No restore, database access, migration or remote mutation was attempted. Authenticated cloud sync cannot be considered operational while this project remains inactive.
- This is a client merge correctness fix only. It does not establish RLS correctness or production data safety.
