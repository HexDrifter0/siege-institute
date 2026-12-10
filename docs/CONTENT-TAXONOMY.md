# Content Taxonomy and Document Registry

## Top-level domains

| Prefix | Domain | Examples |
|---|---|---|
| EDU | Education | Lessons, exercises, learning paths, assessments |
| RES | Research | Mechanics tests, meta studies, experiments |
| ARC | Archive | Map, operator, glossary and reference dossiers |
| COM | Competitive | Playbooks, team systems, match preparation |
| ANA | Analysis | VOD reviews, opponent scouting, performance reports |
| GOV | Governance | Standards, policy, privacy and trust documentation |

## Identifier format

`PREFIX-SUBJECT-NNN`

Examples:
- `EDU-FND-001`
- `RES-MEC-001`
- `ARC-MAP-001`
- `COM-STR-001`
- `ANA-VOD-001`

IDs are permanent. If a document is replaced, retain the old record and link to its successor.

## Suggested tags

- Topic: map, operator, mechanics, utility, communication, strategy, performance
- Platform: PC, PlayStation, Xbox, cross-platform
- Game version: season/build identifier
- Level: Recruit, Operator, Specialist, Elite, Champion, Professional
- Evidence: Verified, Observed, Experimental
- Status: Draft, In Review, Published, Superseded, Archived
- Language: en, es

## Record relationships

A lesson may reference several Archive dossiers and Research publications. A Competitive playbook may cite lessons and research. A VOD analysis may link to the relevant map and strategy records. Relationships should be explicit and traceable rather than copied text that becomes stale.

## Content lifecycle

Draft → Editorial review → Technical/version review → Published → Periodic review → Updated, Superseded or Archived.

## Versioning

A patch may invalidate only part of a document. Record affected sections, date, old/new game version and reviewer. Keep historical versions available with a clear warning when they are no longer current.
