# Engineering Backlog — Siege Institute

**Reviewed:** 23 December 2026 against `main` at `948d44ec4b79e1926dce4ac7b295f5dde0bcbae7`.
**Status:** Evidence-based work queue. A source implementation is not proof of a healthy production service.

## P0 — Runtime confidence, privacy and release reliability

- [ ] Verify the configured remote Supabase project's identity, region, health and Auth provider settings without changing project settings.
- [ ] Run an approved, non-destructive live smoke test for sign-in, workspace read/write, sign-out and cross-user isolation; record evidence. Do not apply migrations.
- [ ] Review all six tracked migrations and the pgTAP RLS suite; confirm anonymous grants and user-to-user isolation.
- [ ] Complete privacy verification for PostHog and Sentry: controller identity, lawful basis/consent assessment, provider terms/DPAs, retention, deletion and actual project settings.
- [ ] Complete manual keyboard, screen-reader, mobile, import/export and storage-quota QA; record device/browser evidence.
- [ ] Verify public external links and volatile game-data claims against dated primary sources.

## P1 — Product depth and content accuracy

- [ ] Audit all 27 map records for current playlist/site/build, provenance and source freshness. Distinguish the 15 per-site guides from the 27-map catalogue.
- [ ] Revalidate Bank's Y11S4 map changes in a current custom match; official patch notes alone do not prove every tactical route or sightline.
- [ ] Review operator dossiers affected by Y11S4.1 (Osa, Flores and Thorn) against Ubisoft's 15 December 2026 patch notes; separate documented changes from tactical inference.
- [ ] Check the announced Y11S4.2 operator rebalance when its official patch notes are published; do not pre-emptively change live operator data.
- [ ] Turn Academy lessons into teach → practise → assess units with measurable, explainable feedback.
- [ ] Connect Academy learning objectives to Practice sessions and manual VOD review without duplicating progress systems.
- [ ] Add player-settings provenance and review metadata.
- [ ] Build a team preparation brief and printable map/site plan only after validating the existing gated team features.

## P1 — Engineering quality and performance

- [ ] Measure production bundle composition and route-level loading; split large feature modules only where measurements justify it.
- [ ] Add/maintain regression tests for navigation, search, map selection, language, workspace migration and VOD import/export.
- [ ] Add a lint tool/script only after selecting and configuring a compatible rule set; do not claim lint is currently available.
- [ ] Measure Lighthouse/Core Web Vitals on the deployed site and record mobile results.
- [ ] Verify Sentry source-map upload behaviour; current workflow upload is conditional on `SENTRY_AUTH_TOKEN`.
- [ ] Validate the new `public/perf-lite.js` animation pausing on dynamic content, reduced-motion preferences and browsers with/without IntersectionObserver.

## P2 — Competitive and team capabilities

- [ ] Prototype original decision-making scenarios with licensed/owned clips, accessible controls, explicit scoring rationale and practice-only labelling.
- [ ] Evaluate sensitivity-aware aim drills against the current Siegelabs feature set; prioritise a transparent, local calibration utility over copying a paid progression system.
- [ ] Design role-aware performance analysis; avoid a single K/D-led score.
- [ ] Use the 2027 Ubisoft Major format changes to plan a dated competitive calendar and explain Swiss-stage/qualification structure when the season begins.
- [ ] Team spaces, invitations, roles and shared playbooks remain gated on tested membership/RLS policies.
- [ ] Evaluate browser/on-device VOD assistance within the free-only budget.
- [ ] External AI/transcription, video uploads, licensed data feeds and paid services remain blocked pending explicit approval.

## Verified repository baseline

- React 18 + TypeScript + Vite; GitHub Pages static deployment.
- `package.json` defines `npm run typecheck`, `npm test` (Vitest) and `npm run build`.
- CI runs typecheck, Vitest, production build, and a local Supabase start + `supabase test db`.
- Supabase JS client and auth/workspace integration are present in `src/CloudAuth.tsx`.
- Six SQL migrations and `supabase/tests/rls.test.sql` are tracked.
- The client source contains a default Supabase URL and publishable/anon key. This is evidence of client configuration, not proof of remote service health or correct production RLS.
- Production initialises PostHog EU and Sentry in `src/main.tsx`.
- The VOD workflow is manual notes/timeline; no raw video upload or automated analysis is established.
- No dedicated lint script is defined in `package.json`.
- The map guide source and regression test currently define 15 detailed per-site guides; the public catalogue contains 27 map records.
- PR #83 adds new shield branding, favicon assets and a web manifest; PR #84 adds crest preloading and a small script that pauses off-screen infinite animations. Runtime performance benefit has not yet been measured.

## Execution discipline

Work in feature/fix branches. Review complete diffs and CI before merge. Never claim a cloud feature, remote database check, deployment, lint run or device test that has not been executed. Do not change hosting, credentials, secrets, remote database settings, auth providers or apply migrations without explicit approval.
