# Engineering Backlog — Siege Institute

**Reviewed:** 19 December 2026  
**Target architecture:** static GitHub Pages frontend + optional Supabase private workspace; Free-only budget  
**Status:** Work queue reconciled against the current `main` tree at `da8a173`. Open-PR work is not counted as merged delivery.

## P0 — Release reliability and trust

- [x] Vitest is configured; current main has automated navigation, workspace migration/sync, map provenance, content, sensitivity and learning tests.
- [x] CI runs TypeScript typecheck, Vitest, production build and a local Supabase/pgTAP database job.
- [ ] Fix and verify the current open PR #65 build failure in its prerender dependency graph; do not merge until both CI jobs pass.
- [ ] Perform manual keyboard, screen-reader, mobile-width, import/export and storage-quota QA; automated tests do not replace device/assistive-technology checks.
- [ ] Verify public external links and volatile game-data sources against the current live game build.
- [ ] Reconcile the public README's map-dossier wording with the actual distinction between the 27-map catalogue and the smaller per-site guide subset.

## P1 — Supabase integration verification

- [x] Add baseline migrations for profiles, player-related data and private workspace tables (merged PR #56).
- [x] Add pgTAP RLS tests and execute them in CI through local Supabase (merged PR #56).
- [x] Revoke unnecessary anonymous grants on player tables and update the RLS tests (merged PR #57).
- [x] Add client-side Supabase Auth/profile/workspace integration in the application source.
- [ ] Verify remote project availability and configuration without changing projects, providers, credentials or billing.
- [ ] Manually test Google OAuth and email magic-link redirects against the deployed URL and configured provider allow-list.
- [ ] Test authenticated workspace read/write, sign-out flush, user isolation and failure/retry behaviour against the intended remote project.
- [ ] Add generated database TypeScript types and integration coverage for the application-facing tables.
- [ ] Add user-facing account/data export and deletion flows; do not claim these exist until implemented and tested.

## P2 — Product depth and content accuracy

- [ ] Audit all 27 map catalogue entries for playlist/site/source/build freshness.
- [ ] Distinguish map catalogue records from per-site, sourced tactical guides in UI, README and SEO metadata.
- [ ] Verify Bank's Y11S4 map-update claims and revise affected floor/site guidance against Ubisoft's current references.
- [ ] Expand operator references with site-specific roles, utility, synergy, counters and contingencies.
- [ ] Complete the teach → practise → assess loop for Academy lessons and link manual VOD observations to one next practice action.
- [ ] Add player-settings provenance and review metadata; keep unverified values explicitly labelled.

## P3 — Future team and assisted VOD

- [ ] Team spaces, invitations, roles and shared playbooks (blocked on cross-tenant RLS and threat-model tests).
- [ ] Structured VOD tags and transcript import.
- [ ] Evaluate browser/on-device assistance within the free-only budget.
- [ ] External AI/transcription, video uploads, licensed data feeds and paid services remain blocked pending explicit approval.

## Verified technical baseline

- React 18 + TypeScript + Vite; GitHub Pages static deployment.
- `@supabase/supabase-js` is present and `src/CloudAuth.tsx` contains the browser auth/workspace integration. Source presence does not prove remote service availability or production OAuth configuration.
- Supabase migrations and a pgTAP RLS suite are present under `supabase/`; CI runs them against a local Supabase instance.
- Vitest is configured in `package.json`; the current CI workflow runs `npm run typecheck`, `npm test` and `npm run build`, plus `supabase db start` and `supabase test db`.
- There is no dedicated lint or formatting-check script in the current `package.json`; do not report lint as passing unless a separate check is run.
- Performance/accessibility targets exist, but no current Lighthouse field metrics or assistive-technology QA evidence is recorded.
- The 27-map catalogue and the per-site map-guide dataset are different sets. On the inspected main SHA, the guide dataset has 10 maps; PR #65 proposes 5 additional guides. Do not describe all 27 as having the same depth of sourced per-site content until that is true.

## Execution discipline

Work in feature branches. Review complete diffs and CI before merge. Never claim a cloud feature, deployment, test, remote account check or device check that has not been executed. Do not alter hosting, Supabase project settings, credentials, billing or unrelated projects without explicit approval.
