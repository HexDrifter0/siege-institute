# Data and Privacy Map

## Public website

| Capability | State | Data handled |
|---|---|---|
| Navigation, language, search/filter | Client-side | Temporary UI state |
| Academy/map/player/research content | Public static content | No account data |
| Public analytics/advertising | Not enabled | None |

## Authenticated personal workspace (target)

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

## User rights and operational requirements

Before enabling public sign-up, implement account deletion, data export, correction, clear retention rules, privacy notice and support contact. RLS must enforce ownership at database level. Backups and support logs must not be represented as user-controlled deletion if they are outside the app's direct control.

This is an engineering data map, not legal advice or a completed GDPR assessment. Review controller/processor roles, lawful basis, notices, international transfers and data-subject workflows before opening registration to the public.
