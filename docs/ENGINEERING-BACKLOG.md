# Engineering Backlog — Siege Institute

**Reviewed:** 11 December 2026  
**Target architecture:** Supabase Free · hybrid public/private access · hybrid VOD  
**Status:** Work queue; only verified delivery is marked complete.

## P0 — Release reliability
- [x] Mobile navigation touch target and backdrop (merged PR #6).
- [x] Mobile navigation focus management (merged PR #7).
- [x] Manual VOD timeline and local JSON backup implementation (PR #8; awaiting final release checks).
- [ ] Re-run CI against the latest PR #8 head.
- [ ] Manual keyboard, screen-reader, mobile, import/export and storage-quota QA.
- [ ] Add automated tests for navigation, search, map selection, language and VOD workflows.
- [ ] Verify public external links and volatile game-data sources.

## P1 — Supabase foundation
- [x] Confirm target architecture: dedicated Supabase, public/private hybrid, manual + assisted VOD direction, Free-only budget.
- [x] Inspect Supabase organization plan, available projects and project cost quote.
- [x] Define first-release data model and RLS security requirements.
- [ ] Resolve Free project capacity without touching unrelated projects.
- [ ] Create dedicated EU project only after explicit user approval and available Free slot.
- [ ] Add pinned @supabase/supabase-js dependency and committed lockfile.
- [ ] Add CLI-generated migrations for profiles, player profiles, lesson progress, practice sessions, VOD reviews and VOD events.
- [ ] Enable RLS and explicitly grant Data API privileges only to required roles.
- [ ] Add Auth and secure session lifecycle.
- [ ] Add private cloud persistence and non-destructive local-to-cloud migration.
- [ ] Add export and account/data deletion flows.
- [ ] Generate database TypeScript types and integration tests.
- [ ] Run Supabase security/performance/health checks and cross-user RLS tests.

## P2 — Product depth
- [ ] Audit all 27 maps for playlist/site/source/build freshness.
- [ ] Expand operator references with site-specific roles, utility, synergy, counters and contingencies.
- [ ] Turn lessons into teach-practise-assess units.
- [ ] Add player-settings provenance and review metadata.
- [ ] Build team preparation brief and printable map/site plan.

## P3 — Future team and assisted VOD
- [ ] Team spaces, invitations, roles and shared playbooks (blocked on RLS and threat-model tests).
- [ ] Structured VOD tags and transcript import.
- [ ] Evaluate browser/on-device assistance within the free-only budget.
- [ ] External AI/transcription, video uploads, licensed data feeds and paid services remain blocked pending explicit approval.

## Known technical constraints
- React 18 + TypeScript + Vite; GitHub Pages static deployment.
- No Supabase project is connected.
- Supabase organization is on Free plan; two active projects currently occupy the documented two-project Free allowance. Do not pause or repurpose unrelated projects.
- No test runner is currently configured.
- Performance/accessibility targets exist, but no Lighthouse/field metrics or assistive-technology test evidence is recorded.

## Execution discipline
Work in feature branches. Review complete diffs and CI before merge. Never claim a cloud feature, deployment, test or device check that has not been executed.
