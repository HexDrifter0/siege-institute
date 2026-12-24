# Siege Institute — Engineering Handoff

**Checkpoint:** 23 December 2026  
**Main baseline inspected:** `948d44ec4b79e1926dce4ac7b295f5dde0bcbae7`  
**Scope:** Siege Institute only. No other project is in scope.

## Verified repository state

- React 18, TypeScript and Vite; static GitHub Pages deployment.
- 20 Academy lessons, 27 map catalogue records and 15 detailed per-site map guides.
- Supabase Auth/workspace client integration and six tracked SQL migrations exist in source. Remote project health, region, provider settings and live RLS behaviour are not independently verified.
- Manual VOD timeline/notes and JSON import/export; no raw video upload or automated analysis established.
- PostHog and Sentry production integrations are present. Provider retention, legal basis, controller identity and all remote settings still require verification.
- Vitest, typecheck, build and local Supabase DB tests are configured. No dedicated lint script exists.
- PR #83 branding and PR #84 animation/performance changes are merged. The performance effect has not been measured.

## Current work

| PR | Purpose | State at checkpoint |
|---|---|---|
| #85 | Architecture/backlog reconciliation, README corrections and dated competitive intelligence | Open; CI run #341 in progress |
| #86 | Apply the low-end-device blur fallback that `public/perf-lite.js` expects | Open; CI run #342 queued |
| #82 | Earlier architecture reconciliation | Open but 2 commits behind/diverged; superseded by #85 |
| #80 | Earlier Y11S4.1 benchmark update | Open; content superseded by #85 |
| #79 | Privacy Markdown line-break correction | Open; content superseded by later main history |

Do not merge stale PRs #82, #80 or #79 blindly. Compare their unique content before closing or recovering anything.

## Current public intelligence

- Ubisoft Y11S4.1 notes dated 15 December 2026: Osa Talon-8 count 3; Flores RCE-Ratero maximum speed reached in 2.2 seconds, environmental destruction range 4 m and damage range 2 m; Thorn receives Observation Blocker instead of Barbed Wire.
- Ubisoft's 17 December 2026 esports update announces a 2027 Major format with Swiss Stage and Playoffs, 16 teams, three spots per regional league plus one performance slot.
- Siegelabs' current directory lists nine browser drills. Its 11 December update documents sensitivity/FOV settings and raw mouse input; its 22 December changelog adds high-score and weekly-position feedback. Do not copy its drills, clips, scoring formulas or branding.
- Y11S4.2 operator rebalance is mentioned as forthcoming in Ubisoft's retrospective; do not modify operator data until official patch notes are available.

## Priorities

1. Verify CI on #85 and #86; do not claim a merge or performance gain before checks complete.
2. Resolve stale PRs by preserving unique changes and avoiding merges against outdated bases.
3. Audit the 27 map records and 15 detailed guides for source freshness; validate Bank's Y11S4 change in a current custom match.
4. Review Osa, Flores and Thorn dossiers against Y11S4.1 and label tactical recommendations separately from official facts.
5. Perform approved, non-destructive remote Supabase smoke tests and cross-user RLS verification; do not apply migrations or alter project settings.
6. Measure bundle composition, Core Web Vitals and the PR #84 low-end-device fallback on representative mobile/desktop devices.
7. Connect existing Academy objectives to Practice and manual VOD follow-up actions without creating duplicate progress systems.

## Safety and execution constraints

- Work only in feature/fix branches; never commit directly to `main`.
- No secrets, credential changes, hosting changes, billing, paid services, remote migrations or destructive data operations without explicit approval.
- Never treat local Supabase CI as proof of production RLS.
- Never treat source configuration as proof of remote service health.
- Preserve the distinction between official game facts, third-party statistics, observations and editorial recommendations.
- Record test, device and deployment evidence only when actually obtained.
