# Source Verification Plan

## Purpose

Establish a consistent, auditable standard for verifying Rainbow Six Siege map and player-profile data before it is published or refreshed. Do not infer missing facts or fabricate source URLs, dates, statistics, teams, or map details.

## Required provenance fields

Every sourced record (and each independently sourced field where provenance differs) must carry:

- `sourceUrl`: direct URL to the specific page, dataset, patch note, or official reference used. Avoid generic homepages when a more precise URL exists.
- `sourceName`: publisher or data provider (for example, Ubisoft, SiegeGG, Liquipedia, or R6 Tracker).
- `verifiedAt`: date the information was checked, in ISO 8601 format (`YYYY-MM-DD`). Record the actual verification date; never backdate or guess it.

For statistics, also retain the applicable season, competition, and/or reporting period where the data model supports it. A statistic without its period is not sufficiently contextualized.

## Verification states

Use exactly these four states:

- `verified`: checked against an authoritative primary source that directly supports the value.
- `cross_verified`: checked against at least two independent, credible sources that agree. Record the sources used.
- `needs_review`: a source exists, but it is stale, ambiguous, incomplete, conflicting, or does not directly substantiate the value.
- `unverified`: no adequate source has been found. Do not present the value as confirmed.

A source's existence alone does not make a record verified. When evidence conflicts, downgrade to `needs_review` and document the discrepancy.

## Accepted sources by data type

### Maps, layouts, availability, and rotations

1. **Ubisoft Rainbow Six Siege official site, roadmap, and official patch notes** — primary sources for map names, official availability/rotation, seasonal changes, and announced reworks.
2. **Ubisoft-published map documentation and floor plans** — primary visual reference where available.
3. **SiegeGG** — secondary source for competitive map context, match/map statistics, and professional strategy analysis.
4. **In-game inspection** — required practical validation for room names, callouts, routes, destructibility, and current layout details when public documentation is insufficient.

Community callout maps and third-party databases may be used as leads, not as sole authority for a disputed or current layout. Confirm important callouts against the current in-game map.

### Player identity, team, and competitive history

1. **Ubisoft Rainbow Six Esports / official team and tournament announcements** — primary sources for official roster membership, event participation, and competition outcomes when published.
2. **SiegeGG** — accepted specialist secondary source for professional player statistics, match records, and competitive analysis. Preserve the competition and date/season range.
3. **Liquipedia Rainbow Six** — secondary cross-check for roster history, tournament placements, and career chronology; verify disputed or current roster details against official announcements where possible.
4. **R6 Tracker and R6 Arenyze** — third-party sources for publicly available Ranked/player statistics only. Label these as Ranked or public-tracker data; never represent them as professional competition statistics.

Do not conflate Ranked statistics with professional match statistics. A player's current team must be tied to a dated roster source because rosters change.

## Season and freshness rule

Season-sensitive data must be verified against the latest applicable season before publication. Re-check map rotations, map reworks, operator/map changes, active rosters, and current competitive statistics after each relevant seasonal update or official roster announcement. Historical statistics must retain their original season or date range and must not be silently replaced with current figures.

If the latest applicable source cannot be confirmed, set the record to `needs_review` (or `unverified` if no adequate source exists). Never assume that a previous season's value remains current.

## Verification procedure

1. **Identify the claim.** Separate compound records into individually verifiable facts (for example, map name, rotation status, layout, player identity, team, and statistic period).
2. **Select the appropriate source class.** Prefer official primary sources; use specialist secondary sources for competitive context and independent cross-checks.
3. **Open the specific source.** Capture its direct URL, publisher name, and the actual date checked.
4. **Check scope and freshness.** Confirm that the source supports the exact claim and applies to the correct map version, season, competition, player, or reporting period.
5. **Cross-check material claims.** Use an independent source for consequential or potentially volatile details. Two pages that reproduce the same underlying feed are not independent.
6. **Assign a verification state.** Apply one of the four states above based on evidence quality, not confidence or convenience.
7. **Record uncertainty.** For conflicts, missing dates, inaccessible sources, or ambiguous identities, explain the issue and use `needs_review` or `unverified`.
8. **Review before publishing.** Audit all affected records after seasonal updates and roster changes. Keep a dated coverage report showing verified, cross-verified, needs-review, and unverified totals.
9. **Do not fabricate.** Never invent a source, direct URL, verification date, roster, callout, statistic, or season. Leave unsupported fields explicitly unverified rather than filling gaps with guesses.

## Implementation boundary

This document defines the research and provenance standard only. It does not modify application data, map records, player profiles, database schemas, migrations, or CloudAuth behavior. Any future data changes should be proposed separately after the source audit and review.
