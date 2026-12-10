# Siege Institute — Database Architecture

**Status:** Proposed architecture, pending creation of a dedicated Supabase project.
**Purpose:** Provide a secure, versioned content system for the Academy, Research, Archive and Competitive divisions.

## 1. Platform boundary

- Siege Institute must use its own Supabase project.
- Do not reuse BLACKVEIL, The Archivist's Files, or any unrelated project.
- The initial public website is a read-only publishing surface.
- No account system, user profiles, payments, private messages, analytics or user-generated content are in scope for the first database release.
- Never commit database passwords, service-role keys, access tokens or other secrets to Git.

## 2. Initial domain model

| Table | Responsibility | Public access |
|---|---|---|
| `divisions` | Institutional areas and navigation metadata | Read |
| `content_records` | Canonical record for a lesson, research dossier, archive entry, policy or competitive resource | Published records only |
| `content_revisions` | Immutable revision history and review trail | No direct public access initially |
| `sources` | Bibliographic/source metadata and evidence provenance | Published references only |
| `record_sources` | Many-to-many relation between records and sources | Published records only |
| `tags` | Controlled taxonomy | Read |
| `record_tags` | Many-to-many relation between records and tags | Published records only |
| `game_builds` | Explicit game version/build context, platform and date | Read |
| `curriculum_paths` | Learning pathways and intended outcomes | Published paths only |
| `curriculum_units` | Ordered lessons/units within a pathway | Published units only |

## 3. Content record requirements

Each record should support:

- Stable institutional identifier, e.g. `RES-MEC-001`.
- Slug, title, summary and structured body.
- Record type and institutional division.
- Language and optional translation-group identifier.
- Publication state: `draft`, `in_review`, `published`, `archived`.
- Evidence state: `verified`, `observed`, `experimental`, `not_applicable`.
- Platform context: PC, PlayStation, Xbox, or platform-independent.
- Game-build reference where relevant.
- Author, reviewer and review timestamps.
- Created/updated timestamps and a current revision pointer.
- Explicit limitations and confidence notes where appropriate.

Evidence labels are editorial classifications, not claims that a record is automatically correct. A verified claim must still cite a reproducible method and sources.

## 4. Security model

- Enable Row Level Security on every table in an exposed schema.
- Public/anonymous clients receive SELECT only, and only for published records and approved reference metadata.
- No public INSERT, UPDATE or DELETE policies.
- Drafts, review notes, internal moderation data and revision workflow remain inaccessible to anonymous users.
- Administrative writes are performed through trusted server-side tooling after an authenticated editorial workflow exists.
- Never expose the Supabase `service_role` key in browser code.
- Use a publishable key only in the browser, and only after table grants and RLS policies have been verified.
- Do not use user-editable metadata as an authorization source.
- Avoid SECURITY DEFINER functions in the initial release.

## 5. Data minimisation

The initial content database does not need personal data. Do not collect names, dates of birth, Discord IDs, Ubisoft IDs, gameplay identifiers, IP addresses or device fingerprints as part of public content publishing.

If accounts, coaching applications, minors' participation, community submissions or payments are proposed later, treat each as a separate privacy and threat-model review before implementation.

## 6. Operational controls

- Keep schema changes in reviewed migrations.
- Keep generated TypeScript database types in source control.
- Run Supabase security/performance/health advisors after schema changes.
- Test RLS with anonymous and authenticated roles before connecting the frontend.
- Separate development and production environments before accepting real user data.
- Maintain backups and document recovery procedures before production launch.

## 7. First release acceptance criteria

1. A dedicated Supabase project exists in the founder-approved organization and an appropriate EU region.
2. The schema is applied and verified.
3. All exposed tables have RLS enabled.
4. Anonymous users can read only published content and approved taxonomy.
5. Anonymous writes and access to drafts/revisions are denied.
6. No service credentials appear in Git history or frontend bundles.
7. A read-only integration is added to the website only after the above tests pass.

## 8. Current status

No new Siege Institute database has been created yet. Existing Supabase projects were deliberately left untouched. Project creation requires the founder to select the organization; any non-zero quoted cost must be reviewed and confirmed before creation.
