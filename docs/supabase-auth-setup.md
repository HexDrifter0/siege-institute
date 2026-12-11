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
- `practice_history`: per-user practice log records.

RLS is enabled on every table. Policies require `auth.uid()` to match the row owner. The `anon` role has no table privileges; the `authenticated` role receives the required CRUD grants. The frontend never uses a service-role key.

## Legacy data migration

On the first successful account sign-in, if that account has no cloud workspace, the app imports the known legacy localStorage records once. It does not overwrite an existing cloud workspace with browser data. A local migration marker prevents a second account on the same browser from inheriting the first account's legacy records.

Personal progress and workstations are account-gated. Public learning and reference content remain accessible without signing in. The JSON backup/import workflow remains available inside the authenticated VOD workspace.

## Operational checks

After schema changes, verify:

- RLS is enabled on all four public tables.
- Policies are scoped to `authenticated` and compare the owner column with `auth.uid()`.
- No service-role key appears in the built frontend or repository.
- Security, performance and health advisors return no unresolved high-severity findings.
- Google OAuth, email delivery, redirect URLs and sign-out are tested on the production GitHub Pages URL.
