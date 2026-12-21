# Architecture (repo map)

One-page map so a new contributor (human or AI) understands Siege Institute at first read. The longer design notes are in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and [`docs/DATABASE-ARCHITECTURE.md`](docs/DATABASE-ARCHITECTURE.md); the detailed runtime and verification boundaries are maintained in `docs/ARCHITECTURE.md`.

## What it is
A bilingual (ES/EN) Rainbow Six Siege learning platform: Academy, maps and callouts, operators, competitive and scouting resources, plus a personal workspace (progress, VOD notes). Public content needs no account; personal data syncs to Supabase when signed in.

## Runtime pieces
| Piece | Where | Hosting |
|---|---|---|
| SPA (React 18 + TypeScript + Vite, prerendered) | `src/`, `scripts/prerender.mjs` | GitHub Pages, base `/siege-institute/` (`deploy.yml`) |
| Auth + personal data | `src/CloudAuth.tsx`, `supabase/migrations` | Supabase (publishable key in the browser, RLS) |
| Email signups | Kit embed in `src/App.tsx` | Kit (ConvertKit) |
| Analytics / errors | `src/analytics.ts` (PostHog), Sentry (`VITE_SENTRY_DSN`) | PostHog, Sentry free tiers |

## Folder map
- `src/main.tsx` → `src/App.tsx`: shell, routes (`navigation.ts`), language (`i18n.tsx`), newsletter.
- Content: `data.ts`, `lessonCatalog.ts`, `mapGuides.ts`, `mapCallouts.ts`, `mapLabels.ts`, `mapProvenance.ts`, `playerProfiles.ts` (static, in the repo; no CMS).
- Pages: `AcademyPlatform`, `AcademyManuals`, `MapDossier`, `CalloutPlan`, `CompetitiveIntelligence`, `ScoutingWorkspace`, `PerformanceWorkbench`, `ArchiveWorkspace`, `DevelopmentWorkspace`, `PlayerOnboarding`, `LegalPage`, `HomeSearch`.
- Workspace: `workspaceSync.ts` (debounced saves), `legacyMigration.ts` (opt-in import of old local data), `historyExport.ts` (JSON export), `learningAssessment.ts`.
- `featureFlags.ts`: `VITE_FLAG_*` switches (scouting, rank features, team tools, rank upload, competitive), all off unless set to `true`.
- `supabase/`: migrations (`profiles`, `user_workspace`, `academy_progress`, usernames, rank verification and entitlements, anon grants revoked), `rollbacks/`, `tests/rls.test.sql`.
- Tests: `src/*.test.ts` (Vitest).

## Data flow
Public: static bundle → browser, nothing stored. Signed in: Supabase Auth session → UI changes → `workspaceSync` debounced save → `user_workspace` / `academy_progress` rows filtered by `auth.uid()` through RLS. Signup: Kit form → Kit, plus a PostHog `email_signup_submitted` event in production.

## Security boundaries
- RLS is the authorization boundary; filtering in React is not security. Anon has no grants on player tables (`20261218120000_revoke_anon_player_grants.sql`).
- Only the publishable key ships to the browser (it has a fallback in `CloudAuth.tsx`, which is safe because it is public). Never the service-role key.
- Auth changes and Supabase migrations need the owner's explicit approval before merging.
- No VOD footage is uploaded, only notes.

## Run / test / deploy
```sh
npm install
npm run dev
npm run typecheck && npm test && npm run build
supabase db start && supabase test db   # RLS tests (CI does this too)
```
CI: `ci.yml` (typecheck, tests, build, RLS tests on a local Supabase). Deploy: `deploy.yml` builds, strips source maps and publishes to GitHub Pages.

## Gotchas
- Supabase free projects pause after inactivity; the app has to work without it (local export).
- The GitHub Pages base path is `/siege-institute/`, so links and assets must respect `base`.
- Success is measured by real players (Kit signups, PostHog), not by feature count.
