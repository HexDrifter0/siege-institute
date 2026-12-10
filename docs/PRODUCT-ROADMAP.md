# Product Roadmap — Siege Institute

**Release:** Foundation 0.2  
**Date:** 10 December 2026  
**Status:** Product direction; not a delivery guarantee

## Product objective

Build an independent, evidence-led Rainbow Six Siege knowledge and player-development platform. The product should help a user move from a question to a useful learning action, tactical plan or research record.

## User journeys the product must support

1. **New player:** understand the round, basic mechanics, map vocabulary and first practice routine.
2. **Ranked player:** find a map or operator reference, compare their own setup and choose one improvement priority.
3. **Competitive player:** prepare a map/site, review a VOD and convert observations into deliberate practice.
4. **Coach / IGL:** build team principles, assign responsibilities, preserve playbooks and review opponent tendencies.
5. **Analyst / researcher:** define a hypothesis, record method and version, cite evidence and publish a reviewed finding.
6. **Returning user:** see what changed since their last visit and whether a record is still valid for the current build.

## Product domains

### Academy
- Learning paths by level, topic, role and platform.
- Lesson objectives, prerequisite knowledge, explanations, examples, exercises and knowledge checks.
- Practice session builder and personal progress tracking.
- Future: flashcards, spaced repetition, assessments and coach-assigned tasks.

### Map intelligence
- Map catalogue with playlist, competitive status and last-checked date.
- Floor plans and callouts only where licensing permits.
- Site dossiers with attack/defence intent, roles, reinforcements, rotations, utility dependencies and contingencies.
- Search by map, site, side, operator, role and tactic.
- Future: editable stratboard, round timeline and exportable team brief.

### Player settings
- Public player settings with source, date, platform, game version and confidence.
- PC and controller data must be separate schemas.
- Search and compare; never imply that copying a pro setup creates pro performance.
- Keep a change history and mark stale profiles visibly.

### Research
- Public research register with hypotheses, protocols, methods, raw observations, limitations and reviewer.
- Version-aware findings.
- Clear separation of official facts, reproducible tests, match observations and hypotheses.

### Competitive
- Player development plans, team playbooks, scrim preparation, VOD review and opponent scouting.
- Private team content must never be exposed in a public static bundle.
- Future: roles and permissions, private workspaces and audit logs.

### Archive
- Stable IDs, typed records, relations, citations, revision history and supersession links.
- A record must not become “verified” merely because it has been published.

### Network
- Future community, events, contributors and collaboration.
- Requires moderation, reporting, age/safety controls and privacy review before launch.

## Current release boundary

Foundation 0.2 is a static React/Vite prototype. It contains authored reference content and local interactions. It does not have:
- user accounts or saved personal progress;
- a CMS or editor workflow;
- a database or server API;
- live Ubisoft game data;
- automated player-settings ingestion;
- real match statistics or analytics;
- team/private workspaces;
- community posting, moderation or payments.

Do not imply these capabilities exist.

## Prioritised roadmap

### P0 — Make the reference product trustworthy
- Fix build and deployment pipeline.
- Add source and update metadata to every volatile record.
- Separate current, historical, draft and unverified content.
- Add map and player search.
- Provide accessible mobile navigation and keyboard operation.
- Add privacy, accessibility and performance review checklists.

### P1 — Make the content genuinely useful
- Complete 27 map catalogue entries with current site-specific dossiers.
- Expand operator library with role, utility, synergy, counters and patch context.
- Turn every lesson into a full teaching unit with diagrams, drills and assessment.
- Expand public settings records with player-controlled sources and change history.
- Add filters by platform, season, side, map, objective and role.

### P2 — Enable real workflows
- Introduce a content backend and editorial CMS.
- Add private user accounts only when a clear use case and privacy model exist.
- Add saved lessons, practice plans, bookmarks and VOD annotations.
- Add team playbook workspaces with explicit permissions and audit history.

### P3 — Competitive intelligence
- Import licensed tournament results and match data.
- Build opponent scouting with sample-size and confidence controls.
- Add stratboard and round timeline.
- Add team performance dashboards only when the underlying data is real and sourced.

## Product acceptance criteria

A feature is not complete because it looks finished. It must:
- solve a named user problem;
- work on mobile and desktop;
- support keyboard and assistive technology;
- explain data provenance and limitations;
- have a clear owner and review trigger;
- avoid collecting data without a documented purpose;
- pass typecheck, production build and relevant manual QA.
