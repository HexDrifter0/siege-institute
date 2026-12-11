# Siege Institute — Database Architecture

**Status:** Approved target model; implementation blocked on dedicated Free project capacity.  
**Backend:** Supabase Postgres + Auth  
**Access:** Public read-only content + authenticated private player data  
**Budget:** Free tier only; no paid add-ons or overages.

## 1. Platform boundary

- Siege Institute must have a dedicated Supabase project.
- Never reuse or alter unrelated Supabase projects.
- Public editorial content remains in the repository during the first backend release; a CMS is deferred.
- Supabase stores only data that needs identity, persistence or private access.
- No payments, public uploads, chat, social feed, analytics or user-generated public content in the first release.
- Never commit database passwords, service-role keys, access tokens or secrets.

## 2. First database release

| Table | Purpose | Access |
|---|---|---|
| profiles | Minimal display name and account preferences | Owner only |
| player_profiles | Voluntary player context such as platform/input method | Owner only |
| lesson_progress | Completion state and timestamps by lesson ID | Owner only |
| practice_sessions | Saved practice focus, duration, notes and drills | Owner only |
| vod_reviews | Match review metadata and private visibility | Owner only |
| vod_events | Round/timestamp observations, decisions and learning actions | Owner only; parent review must also belong to owner |

The first release does not need to copy public lesson/map/player content into Postgres. Stable content IDs in the repository are the references stored by progress records.

## 3. Later team domain (not enabled in release 1)

Potential tables: teams, team_members, team_playbooks, team_playbook_entries and explicit review-sharing grants. Do not expose team data until policies enforce membership and role checks in both USING and WITH CHECK. Team ownership transfer, invitations, removal and audit history need separate tests.

## 4. Data rules

- Primary keys are UUIDs.
- Every personal row carries user_id UUID NOT NULL referencing auth.users(id) ON DELETE CASCADE.
- Use UTC timestamptz for event timestamps; use date-only fields for match/practice dates.
- Validate enums, lengths, ranges and JSON shape in Postgres as well as in the UI.
- Index user_id, foreign keys and common user-scoped sort columns.
- Do not store raw video in the initial release. Store only annotations and an optional user-entered reference URL.
- Avoid collecting Ubisoft IDs, Discord IDs, dates of birth, precise location, device fingerprints or other unnecessary identifiers.

## 5. RLS and API exposure

- Enable RLS on every table in the exposed public schema.
- For each private table, grant only the required operations to authenticated; no anonymous grants.
- Policies use TO authenticated plus (select auth.uid()) = user_id.
- UPDATE policies require both USING and WITH CHECK to prevent owner reassignment.
- Child event policies must verify that the referenced review belongs to the same authenticated user.
- Do not rely on client-side filters, user_metadata, or the mere fact that a request is authenticated.
- Supabase changed Data API exposure defaults: new tables are not automatically exposed. Explicit grants/exposure are required in addition to RLS.
- No SECURITY DEFINER function is planned for release 1.
- Never expose the service_role or secret key in client code.

## 6. Auth and free-tier constraints

- Start with email/password authentication and email confirmation.
- The built-in email service has restrictive sending limits; no custom SMTP provider is assumed because it may introduce cost.
- Free projects can pause after low activity; the UI must show a recoverable offline/backend-unavailable state.
- The free database quota is 500 MB; the free object-storage quota is 1 GB. Avoid VOD uploads.
- No paid backups/PITR, custom domain, compute upgrade or other paid add-on.
- Keep local JSON export/import available as a user-controlled fallback.

## 7. Migration and verification workflow

1. Use the Supabase CLI command supabase migration new <descriptive_name> to generate migration files; do not hand-invent migration filenames.
2. Review SQL and security policies in Git before applying.
3. Apply to the dedicated project only after project identity and environment are verified.
4. Run Supabase security, performance and health issues/advisors.
5. Test anonymous access, owner access, cross-user denial, update ownership invariants and cascade behaviour.
6. Generate and commit TypeScript database types.
7. Add integration tests and verify no secret key enters the frontend bundle or Git history.

## 8. Current blocker

The connected Supabase organization is on the Free plan. Supabase documents a limit of two free projects across organizations for which the account is Owner or Administrator; paused projects do not count. The account currently has two active projects for unrelated work. A separate Siege Institute project therefore requires an available free-project slot. Do not pause, delete, transfer or repurpose any existing project without the user's explicit choice and approval.

A project-cost quote for the available organization returned $0/month, but the Free project-count limit still applies. No project has been created and no database has been modified.
