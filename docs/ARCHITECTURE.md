# Technical Architecture

**Target:** Hybrid public/private application  
**Frontend:** React 18 + TypeScript + Vite  
**Hosting:** GitHub Pages  
**Backend target:** Dedicated Supabase Free project, subject to project-capacity approval

## Access model

- **Public:** Overview, Academy, Maps, Player Reference, Research, Archive and public Competitive resources remain browseable without an account.
- **Authenticated:** personal profile, lesson progress, practice history, bookmarks and private VOD reviews.
- **Team:** private team spaces and shared playbooks are a later phase, gated by tested membership and role policies.
- **Editorial:** public content remains repository-managed initially; no CMS is required for the first account release.

## Components

- Supabase Auth for identity.
- Supabase Postgres for private personal data.
- Supabase publishable key in the browser, protected by RLS.
- Static repository content for public knowledge.
- Local JSON export/import as an offline and recovery fallback.
- Future team domain only after cross-tenant authorization tests.

## Data ownership and privacy

Every private row has an immutable user_id linked to auth.users. RLS is the authorization boundary; filtering in React is not security. Public visitors receive no access to personal tables. No service-role or secret key is shipped to the browser. VOD footage is not uploaded in the first release; only notes and optional user-entered external references are stored.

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

## Current implementation state

The delivery layer remains a static Vite application hosted through GitHub Pages. The current source tree also contains an optional Supabase client integration: `src/CloudAuth.tsx` implements Google OAuth, email magic-link access, profile reads/writes and a per-user `user_workspace` sync path. The browser client uses a publishable key; no service-role key belongs in the client bundle.

The repository includes CLI-managed migrations under `supabase/migrations/`, including the baseline private-data schema, username constraints, rank/entitlement rules and the anonymous-grant revocation for player tables. `supabase/tests/rls.test.sql` is run by the database job in `.github/workflows/ci.yml` through local Supabase CLI startup and pgTAP.

**Verification boundary:** repository code and local database-test wiring are verified; the availability and current configuration of the remote Supabase project, OAuth provider settings, redirect allow-list, email delivery and real-account round trips have not been independently smoke-tested in this audit. Do not describe cloud sync as operational for every deployment until those checks pass. No remote project, provider, credential, secret or hosting settings were changed.

VOD footage is not uploaded by the current first-release workflow; manual VOD notes and user-controlled JSON backup remain the safe baseline. Team spaces and hosted AI/transcription remain future work subject to RLS, privacy and explicit cost approval.
