# Technical Architecture

**Reviewed:** 22 December 2026 against `main` at `12a586b66f4dfe64cb9b6583ae9390abed8cf51e`.
**Frontend:** React 18 + TypeScript + Vite.
**Hosting:** GitHub Pages (static frontend).
**Personal data service:** Supabase Auth + Postgres client integration is present in source. The remote project's current health, region, provider configuration and live RLS behaviour were not independently tested in this review.

## Runtime architecture

- **Public content:** repository-managed TypeScript data and static pages; no CMS or live game-data synchronisation is present.
- **Personal workspace:** `src/CloudAuth.tsx` creates a Supabase client, restores auth sessions, handles auth-state transitions and reads/writes the `user_workspace` table for signed-in users.
- **Guest workspace:** browser-local storage; guest data is merged into the signed-in workspace through the legacy migration/sync helpers.
- **VOD:** manual round timeline, observations, decisions and learning notes. No raw footage upload or automated video analysis is implemented.
- **Analytics and diagnostics:** PostHog EU and Sentry are initialised in production in `src/main.tsx`; see `docs/DATA-AND-PRIVACY-MAP.md` for the documented configuration and remaining legal/provider verification.
- **Newsletter:** Kit embed, as documented in the repository map.
- **Feature flags:** `src/featureFlags.ts`; optional scouting/rank/team features remain gated by environment flags.

## Source map

- `src/main.tsx`: production observability setup and React entry point.
- `src/App.tsx`: application shell and page composition.
- `src/navigation.ts`, `src/i18n.tsx`: navigation and ES/EN localisation.
- `src/data.ts`, `src/lessonCatalog.ts`, `src/mapGuides.ts`, `src/mapCallouts.ts`, `src/mapLabels.ts`, `src/mapProvenance.ts`, `src/playerProfiles.ts`: static product and game reference data.
- `src/CloudAuth.tsx`, `src/workspaceSync.ts`, `src/legacyMigration.ts`, `src/historyExport.ts`: auth, workspace persistence, legacy import and JSON backup.
- `src/*.test.ts`: Vitest tests.
- `supabase/migrations/`: six SQL migrations currently tracked.
- `supabase/tests/rls.test.sql`: database RLS test suite.

## Data flow and security boundaries

1. Public pages render repository content without requiring a session.
2. Guest progress remains in browser storage.
3. On sign-in, the client attempts to load the user's `user_workspace` row and migrate/merge guest data.
4. Authenticated workspace writes use the user's access token; database row ownership must be enforced by RLS, not by client-side filtering.
5. The browser contains a Supabase publishable/anon key fallback in `CloudAuth.tsx`. This is not a service-role key. Never add a service-role or other privileged secret to client code.
6. The current source contains a default Supabase project URL and publishable key. Their presence proves configuration in the bundle, not that the remote project is healthy, correctly provisioned, in the intended region, or passing live authorization tests.
7. CI starts a local Supabase instance and runs `supabase test db`; this verifies the checked-in migrations/tests against the CI local database, not the state of the production project.

## Database migrations currently tracked

- `20261211000000_baseline_core_tables.sql`
- `20261211182344_add_unique_institute_usernames.sql`
- `20261211183208_remove_legacy_profiles_platform_check.sql`
- `20261212132109_player_rank_verification_and_feature_entitlements.sql`
- `20261212132144_player_diagnostic_and_rank_unlock_rules.sql`
- `20261218120000_revoke_anon_player_grants.sql`

RLS tests: `supabase/tests/rls.test.sql`. Review migration semantics and cross-user isolation before any change to auth, schema, grants or policies. No remote migration should be applied without explicit approval.

## VOD and data handling

- Manual VOD notes are supported; raw video is not uploaded by the current documented flow.
- JSON export/import is the local recovery path. Preserve validation, size limits and non-destructive behaviour.
- Team collaboration, hosted transcription, AI video processing and paid data feeds are not assumed to exist. They require separate product, privacy, security and cost approval.

## Build, test and deployment

```sh
npm install
npm run typecheck
npm test
npm run build
supabase db start
supabase test db
```

The current `package.json` defines `typecheck`, `test` and `build`; it does not define a dedicated lint script. CI runs typecheck, Vitest, production build and local Supabase database tests. GitHub Actions deploys the static build to GitHub Pages.

## Known gaps and verification boundaries

- Remote Supabase health, region, Auth provider settings, live RLS and production data were not tested during this documentation review.
- Do not describe the backend as absent: the client integration and migrations exist in the repository.
- Do not describe the remote backend as operational solely because the client has a configured URL/key.
- Manual mobile, keyboard, screen-reader and real-device QA still needs evidence recorded in the release checklist.
- The production Sentry source-map upload is conditional on a repository secret; the presence of the workflow step does not prove that upload ran.
- Main bundle size and field performance require measurement; do not lower warning thresholds to mask regressions.
