# Supabase authentication and cloud workspace setup

## Project

- Supabase project: `gxqsyjqvzgugivwnwxgz`
- Region: `eu-west-1` (Ireland)
- Project URL: `https://gxqsyjqvzgugivwnwxgz.supabase.co`
- Browser key: publishable key only. Never place a service-role or secret key in this repository.

The frontend uses the pinned `@supabase/supabase-js` client. The project URL and publishable key are configured as public client settings in `src/CloudAuth.tsx`; optional Vite environment variables can override them.

## Redirect configuration (required)

In Supabase Dashboard → Authentication → URL Configuration:

- Site URL: `https://hexdrifter0.github.io/siege-institute/`
- Additional Redirect URLs: `https://hexdrifter0.github.io/siege-institute/**`

The application redirects OAuth and email-link callbacks to the GitHub Pages base path.

## Google sign-in (requires provider credentials)

1. Create a Web application OAuth client in Google Cloud Console.
2. Add this exact Authorized redirect URI to the Google OAuth client:

   `https://gxqsyjqvzgugivwnwxgz.supabase.co/auth/v1/callback`

3. In Supabase Dashboard → Authentication → Sign In / Providers → Google, enable Google and enter the Google Client ID and Client Secret.
4. Save the provider configuration and test sign-in from the deployed site.

The client secret belongs only in the Supabase provider configuration. Do not commit it or paste it into frontend code.

## Email sign-in

The application uses passwordless email OTP / magic links. It does not collect or store user passwords.

Before opening registration to the public, configure a production SMTP provider in Supabase Dashboard → Project Settings / Authentication SMTP settings. Supabase's default email service is rate-limited and intended for testing, not general public delivery. Verify sender domain, SPF and DKIM records, and test delivery and redirect behavior.

## Apple sign-in

The interface keeps Apple sign-in disabled until an Apple Developer configuration is available. Enabling it requires an Apple Developer account, a Services ID, a signing key and the matching redirect configuration. Do not advertise Apple sign-in as active until those credentials are configured and tested.

## Data model and access

The database contains:

- `profiles`: display name and optional player identity fields.
- `user_workspace`: private JSON workspace for Player Lab, Team Hub, VOD notes, scrims, strategies and related personal modules.
- `academy_progress`: per-user lesson completion records.

RLS is enabled on every table. Policies require `auth.uid()` to match the row owner. The `anon` role has no table privileges; the `authenticated` role receives the required CRUD grants. The frontend never uses a service-role key.

## Legacy data migration

Legacy migration is account-scoped and non-destructive. The first account that encounters legacy browser records claims them by writing `si_legacy_owner=<userId>` to localStorage. That claim is browser-wide: a different account on the same browser must not import, modify or delete those records. The completion marker is also account-scoped (`si_cloud_migration_v1:<userId>`), never a single global flag. A resolved conflict is acknowledged per user and key with `si_legacy_conflict_ack:<userId>:<key>` and records the resolved local JSON fingerprint; the same value is not reprocessed on later logins, while a changed value is treated as new local data. If a different account owns the browser's legacy data and the current account has no `user_workspace` row, the current account receives a new empty workspace without importing or deleting the owner's local records.

For the owning account, each known key is merged independently. If a key is absent from `user_workspace.workspace`, valid JSON from localStorage is imported. If it exists in both places with the same JSON value, the local copy is eligible for cleanup. If the values differ, the cloud value wins and the local value is preserved in `si_legacy_backup_<userId>_<key>`; the user is shown a bilingual conflict notice. Malformed JSON is neither imported nor deleted.

A local key is removed only after the workspace upsert succeeds, the row is read back from Supabase, and the stored JSON value passes a deep equality check against the local value. Profile upsert errors are surfaced without blocking the loaded workspace and without deleting local records. Failed writes or verification leave local data intact; the next sign-in retries the migration. The migration planner is pure and covered by Vitest regression tests.

Personal progress and workstations are account-gated. Public learning and reference content remain accessible without signing in. The JSON backup/import workflow remains available inside the authenticated VOD workspace.

## Operational checks

After schema changes, verify:

- RLS is enabled on all three public tables.
- Policies are scoped to `authenticated` and compare the owner column with `auth.uid()`.
- No service-role key appears in the built frontend or repository.
- Security, performance and health advisors return no unresolved high-severity findings.
- Google OAuth, email delivery, redirect URLs and sign-out are tested on the production GitHub Pages URL.
