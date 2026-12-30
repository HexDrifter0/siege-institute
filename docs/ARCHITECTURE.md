# Technical Architecture

**Target:** Hybrid public/private application  
**Frontend:** React 18 + TypeScript + Vite  
**Hosting target:** GitHub Pages  
**Backend target:** Supabase (project lifecycle and production readiness must be verified independently)

## Access model

- **Public:** Overview, Academy, Maps, Player Reference, Research, Archive and public Competitive resources remain browseable without an account.
- **Authenticated:** personal profile, lesson progress, practice history, bookmarks and private VOD reviews.
- **Team:** private team spaces and shared playbooks are a later phase, gated by tested membership and role policies.
- **Editorial:** public content remains repository-managed initially; no CMS is required for the first account release.

## Components

- Supabase Auth for identity.
- Supabase Postgres for private personal data.
- Supabase publishable key in the browser, with RLS as the authorization boundary.
- Static repository content for public knowledge.
- Local JSON export/import as an offline and recovery fallback.
- Future team domain only after cross-tenant authorization tests.

## Data ownership and privacy

Every private row must have an immutable `user_id` linked to `auth.users`. RLS is the authorization boundary; filtering in React is not security. Public visitors must receive no access to personal tables. No service-role or secret key may ship to the browser. VOD footage is not uploaded in the first release; only notes and optional user-entered external references are stored.

## VOD strategy

Hybrid means manual analysis remains fully usable, with optional assistance added later:
1. Manual round timeline, observation, decision and learning.
2. Structured review templates and user-controlled transcript/notes import.
3. Evaluate on-device/browser-assisted analysis only if supported devices can run it reliably.
4. Any hosted model, transcription API or video processing requires separate cost and privacy approval. It is not assumed to be free.

## Free-tier constraints

Free is a controlled early-release target, not an availability guarantee. Projects can pause after low activity, and database, storage, egress and authentication quotas apply. The product must degrade gracefully to local backup/export if the backend is paused or unavailable. No paid add-ons, custom domains, paid SMTP or usage overages are to be enabled.

## Release gates

1. A dedicated Siege Institute project is available in an approved organization and EU region.
2. Project keys are added securely; only the publishable key is exposed to Vite.
3. Migrations are generated through the Supabase CLI, reviewed and applied.
4. RLS and explicit Data API grants are tested for anonymous and authenticated users.
5. Auth, profile, progress and VOD flows pass integration tests.
6. Existing local data migration is opt-in and non-destructive.
7. No private data is embedded in the static bundle or public Git history.

## Current implementation state — checked 31 December 2026

This section records repository evidence separately from remote-service evidence.

- The repository contains a Supabase client integration in `src/CloudAuth.tsx`: client initialization, Auth session lifecycle, guest local-storage handling, profile upsert, workspace reads/writes, debounced saves and guest-to-cloud reconciliation are implemented in frontend code.
- The configured project reference is `gxqsyjqvzgugivwnwxgz` in `eu-west-1`. A direct project lookup on 31 December 2026 returned **INACTIVE**. Therefore the remote database is not currently available for live validation and authenticated cloud sync must not be described as operational.
- The repository contains six SQL migration files under `supabase/migrations/`, plus database tests. Their presence does not prove that all migrations are applied to the remote project or that production RLS is correct.
- The baseline migration defines `profiles`, `user_workspace` and `academy_progress`, enables RLS and scopes authenticated policies to the matching `auth.uid()`. A later migration revokes anonymous grants on player tables. These are repository declarations, not a live security attestation.
- `package.json` declares React 18, TypeScript, Vite, Vitest and Supabase JS. The CI workflow runs typecheck, unit tests, build, local Supabase startup and database tests.
- GitHub Pages remains the declared hosting target. This review did not change hosting, workflows, secrets or project settings, and did not verify a new public deployment.
- Guest/local functionality and repository content can still exist independently of the paused remote service. UI availability alone must not be treated as evidence of cloud persistence.

## Operational truth rules

- Use **implemented in code** for repository-backed integration.
- Use **remote inactive** only when confirmed by a current project lookup.
- Use **cloud verified** only after successful live Auth, read/write, isolation and failure-path checks.
- Never infer applied migrations, live RLS, production availability or deployment success from source files or a green local CI run.
- Restoring the Supabase project, applying migrations, changing credentials or enabling paid capacity requires explicit approval.
