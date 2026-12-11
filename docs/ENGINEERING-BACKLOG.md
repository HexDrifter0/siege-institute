# Engineering Backlog — Siege Institute

**Reviewed:** 11 December 2026  
**Baseline:** `main` at `2b79301d6c2555bceabf51095406e1d75a3dee68`  
**Status:** Working queue; items are not complete until implementation and verification evidence are attached.

## P0 — Reliability and trust

- [x] Increase mobile navigation touch target and add backdrop, Escape dismissal and body-scroll lock (merged PR #6).
- [x] Implement keyboard focus entry, Tab/Shift+Tab containment and focus restoration (merged PR #7).
- [ ] Complete manual keyboard, screen-reader and real-device QA for the mobile navigation.
- [ ] Add automated interaction tests for mobile navigation, search empty states, map selection and language switching. The current package has no test runner or test script.
- [ ] Run keyboard-only, screen-reader, 320 px, 200% zoom and real iOS/Android checks; record evidence rather than marking checklist items complete from code inspection.
- [ ] Verify all external resource links and map/player source metadata; identify stale, dead or untraceable references.
- [ ] Review Y11S4 source baseline, including the 1 Dec 2026 patch notes/addendum and Bank map changes, before asserting tactical currency.

## P1 — Learning and tactical depth

- [ ] Audit all 27 map records for current playlist status, site coverage, source, game build, last-reviewed date and evidence classification.
- [ ] Expand operator references into map/site-specific role, utility, synergy, counter and contingency records without generic pick lists.
- [ ] Turn lessons into complete teach-practise-assess units with measurable exercises and answer criteria.
- [x] Add a manual VOD round timeline workflow with timestamps, facts, decision quality and next practice action (local browser storage; no video upload or automated analysis).
- [ ] Improve player settings provenance: individual source URL, checked date, platform, game version and historical/current classification.

## P2 — Product workflows

- [x] Add user-controlled JSON export/import for academy progress, practice history and VOD reviews, with schema validation and local-only storage.
- [ ] Build a lightweight team preparation brief and printable map/site plan before considering accounts or cloud storage.
- [ ] Evaluate accessible charts only when real sourced data exists.
- [ ] Add content freshness indicators driven by explicit review metadata, not arbitrary timers.

## P3 — Larger capabilities (blocked on product and data decisions)

- [ ] Licensed tournament/match data ingestion with attribution and sample-size controls.
- [ ] Optional private workspace, authentication, permissions, retention and threat model.
- [ ] Community features only after moderation, reporting, privacy and safeguarding workflows exist.

## Known technical constraints

- Static React 18 + TypeScript + Vite application on GitHub Pages.
- No backend, database, authentication, CMS, live Ubisoft sync, match-statistics ingestion, accounts, remote progress sync or moderation.
- Package scripts currently expose `dev`, `build`, `preview` and `typecheck`; no lint or automated test script is defined.
- Performance and accessibility documents define targets but do not contain recorded Lighthouse, field Core Web Vitals or assistive-technology results.

## Execution discipline

Work in feature/fix branches. Do not push or merge until the complete diff, CI, generated bundle and secret scan have been reviewed. Do not claim manual device QA or public deployment verification without direct evidence.
