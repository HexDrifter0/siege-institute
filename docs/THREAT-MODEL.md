# Threat Model — Siege Institute

**Scope:** Static public app plus planned Supabase Auth and private player workspace. This is a design review, not a penetration test.

## Assets

- Public editorial integrity and sourced Rainbow Six knowledge.
- Account identity and email address.
- Private lesson progress, practice notes and VOD annotations.
- Future team playbooks and shared match material.
- Repository, GitHub Pages deployment and Supabase project credentials.

## Principal threats and controls

| Threat | Required control |
|---|---|
| Cross-account data exposure (BOLA/IDOR) | RLS owner predicate on every private table; cross-user integration tests |
| Anonymous access to private rows | No anon grants/policies on personal tables; explicit Data API exposure review |
| User changes owner ID | UPDATE USING + WITH CHECK; immutable ownership in database |
| Child VOD event attached to another user's review | Parent ownership check in policy and FK integrity |
| Secret key leaked to browser/repository | Only publishable key in Vite; secret scanning; no service-role key in frontend |
| Malicious or malformed notes/import | Length/range/schema validation; bounded JSON import; output escaping |
| Account enumeration / email abuse | Rate limits, CAPTCHA where appropriate, confirmation and generic auth responses |
| Free project pauses or quota exhaustion | Offline state, local export/import, no assumption of 24/7 availability |
| Future team workspace leaks | Do not launch until membership/role policies and cross-tenant tests pass |
| External AI provider receives private VOD notes | No external AI by default; explicit disclosure and approval before any processor |

## Release 1 security gates

- RLS enabled on all public-schema tables.
- Anonymous role cannot read/write personal data.
- Authenticated users can access only their own rows.
- Cross-user SELECT/INSERT/UPDATE/DELETE tests pass.
- UPDATE cannot reassign user_id.
- No secrets in Git history, build output or client bundle.
- Dependency versions pinned and lockfile committed.
- Security and performance advisors reviewed after schema changes.

## Operational boundary

No unrelated Supabase project may be paused, transferred, modified or repurposed for this product. No paid service, SMTP provider, AI endpoint, storage add-on or usage overage may be enabled without explicit approval.
