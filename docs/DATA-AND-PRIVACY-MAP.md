# Data and Privacy Map

## Public website

| Capability | State | Data handled |
|---|---|---|
| Navigation, language, search/filter | Client-side | Temporary UI state |
| Academy/map/player/research content | Public static content | No account data |
| Production analytics | PostHog EU; pageviews/route changes and `email_signup_submitted`; memory persistence, DNT respected, autocapture and session recording disabled | Navigation metadata and one form-submit event; form values are not sent. Provider-side IP/connection metadata may still be processed. |\n| Production error diagnostics | Sentry EU; error events and 10% performance trace sampling; user-info, cookies, HTTP headers/bodies and URL query collection disabled | Technical error context may remain; client-side redaction targets email addresses and tokens. |

## Authenticated personal workspace (source implementation; remote operation not independently verified)

| Data | Purpose | Access | Retention approach |
|---|---|---|---|
| Email / auth identity | Sign-in and account recovery | Supabase Auth; account owner | Until account deletion |
| Minimal profile | Display name/preferences | Owner only | User-editable/deletable |
| Lesson progress | Remember learning state | Owner only | Until user deletes account/data |
| Practice sessions | Personal training history | Owner only | User-controlled deletion/export |
| VOD reviews/events | Match analysis notes | Owner only by default | User-controlled deletion/export |

Do not collect age, exact location, Ubisoft ID, Discord ID, raw video, voice recordings or biometric data for the first release.

## VOD and AI

- VOD review annotations are private by default.
- No video upload or third-party transcription in the first release.
- Any future AI feature must disclose exactly what text/media is sent, to which processor, for what purpose and retention period.
- No paid model/API or background inference is enabled under the free-only decision.
- Prefer user-initiated local/browser processing where it is reliable and supported.

## Open verification items\n\n- Confirm actual PostHog and Sentry project settings, provider terms, processing agreements, retention and deletion controls.\n- Confirm controller identity, lawful basis, notices and any consent requirement for the actual deployment and audience.\n- Verify all routes, form events and error paths avoid sending account/workspace content or sensitive fields.\n- Keep this map aligned with the live SDK configuration and public privacy/cookie notice.\n\n## User rights and operational requirements

Before enabling public sign-up, implement account deletion, data export, correction, clear retention rules, privacy notice and support contact. RLS must enforce ownership at database level. Backups and support logs must not be represented as user-controlled deletion if they are outside the app's direct control.

This is an engineering data map, not legal advice or a completed GDPR assessment. Review controller/processor roles, lawful basis, notices, international transfers and data-subject workflows before opening registration to the public.
