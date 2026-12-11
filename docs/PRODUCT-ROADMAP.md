# Product Roadmap — Siege Institute

**Release:** Hybrid Foundation 0.3  
**Date:** 11 December 2026  
**Status:** Approved direction; delivery depends on free Supabase capacity and verified implementation.

## Product objective

Build an evidence-led Rainbow Six Siege knowledge and player-development platform that connects public learning resources with private, persistent player development.

## Access model

- **Public:** Overview, Academy, Maps, Player Reference, Research, Archive and public Competitive resources remain browseable without an account.
- **Authenticated:** private player profile, lesson progress, practice history, bookmarks and VOD reviews.
- **Team:** private team spaces and shared playbooks are a later release, gated by tested membership and role policies.
- **Administration:** editorial content remains repository-managed until a separate CMS/editor permission model is implemented.

## VOD model

Hybrid VOD means manual annotation is always available, with assisted analysis introduced only when it can be delivered within the free-only budget and privacy boundaries. Release 1 stores notes and timeline events, not video files. No paid AI/transcription API is assumed.

## Player intelligence and live statistics

- Public player scouting should use a documented provider/API with explicit platform selection, attribution, freshness timestamps, rate-limit handling and clear unavailable states.
- The current static GitHub Pages runtime must not embed private API keys. Until a secure server-side proxy or approved public endpoint exists, the Player Scout UI links to independent public trackers rather than pretending to fetch live values.
- A linked personal account and synchronised private player profile require the separate authenticated backend phase; browser-local practice data is not a cloud account.

## Phases

### Phase 0 — Stabilise current release
- Finish VOD review and portable backup PR #8.
- Recheck CI on latest head and complete manual mobile/accessibility QA.
- Preserve local-only fallback.

### Phase 1 — Supabase foundation
- Secure dedicated project in EU region on Free plan.
- Add pinned Supabase JS dependency and lockfile.
- Add Auth, profiles, lesson progress, practice sessions and VOD persistence.
- Apply reviewed migrations with RLS and explicit Data API grants.
- Test owner isolation, anonymous denial and account deletion/export.
- No team tables or public CMS in this phase.

### Phase 2 — Hybrid product
- Public browsing remains open.
- Account prompt appears only when a user saves progress or private work.
- Migrate local data only after user confirmation; retain JSON backup.
- Graceful offline/paused-project experience.

### Phase 3 — VOD assistance
- Better review templates, structured tags and transcript import.
- Evaluate local/on-device assistance; no hosted AI without explicit budget/privacy approval.
- Never present automated interpretation as verified fact.

### Phase 4 — Team systems
- Teams, invitations, role-based access, playbooks, shared VOD reviews and audit history.
- Only after threat model, RLS policy tests and account deletion workflows pass.

### Phase 5 — Quality and scale
- Automated interaction/integration tests, accessibility audit, performance budgets, observability and recovery drills.
- Revisit paid infrastructure only if user approves a budget change.

## Free-tier constraints

Free projects can pause after inactivity and have storage/database/egress quotas. No custom SMTP, paid compute, paid backups, custom domains, AI API or overages are part of the current plan. Local export/import remains a fallback.

## Acceptance standard

A feature is not complete because it renders. It must work end-to-end, protect user data, have loading/error/empty states, support keyboard/mobile, pass automated tests and document limits.
