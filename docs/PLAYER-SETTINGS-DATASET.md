# Public Player Settings Dataset

**Snapshot date:** 10 December 2026  
**Scope:** Public PC settings only  
**Status:** Reference dataset; not an endorsement or recommended configuration

## Purpose

This dataset helps players inspect and compare publicly reported Rainbow Six Siege PC settings. It is not a recipe for professional performance. A player's settings may change without notice, and third-party databases can contain stale or conflicting information.

## Data policy

Every player record must include:
- player handle and platform;
- DPI, polling rate, horizontal and vertical sensitivity;
- sensitivity multiplier;
- ADS mode and magnification values where published;
- FOV, resolution and aspect ratio where published;
- source URL and source update date;
- whether the source is an individual player page or a summary-list row;
- notes about conflicting, missing or historical fields.

Never fill missing values by guessing. Never convert mouse DPI or PC sensitivity into controller settings. Keep controller settings in a separate schema with platform, horizontal/vertical, ADS, deadzones, response curve and control layout only when directly sourced.

## Normalized hip-fire comparison

For a relative PC hip-fire comparison, the site uses:

`normalized eDPI = DPI × horizontal sensitivity × multiplier ÷ 0.02`

This normalizes values against a 0.02 baseline multiplier. It is a comparison aid, not a universal measure of aim quality. It does not calculate ADS equivalence, controller equivalence or identical physical distance across all game versions and settings.

Always display the raw fields beside the normalized value.

## Individual profile snapshots

| Player | DPI | Hz | H/V | Multiplier | ADS snapshot | FOV | Display | Source date |
|---|---:|---:|---:|---:|---|---:|---|---|
| Shaiiko | 400 | 2000 | 12/12 | 0.02 | 1x 35; 2.5x 61; higher values not published in current profile | 84 | 1920×1080, 4:3 | 3 Nov 2026 |
| Spoit | 1600 | 2000 | 60/60 | 0.001 | 35 / 65 / 75 / 85 / 90 | 89 | 1920×1080, 3:2 | 7 Dec 2026 |
| Beaulo | 800 | 2000 | 38/38 | 0.002 | 58 / 100 / 110 / 105 / 161 | 90 | 2560×1440, 4:3 | 26 Oct 2026 |
| CTZN | 400 | 8000 | 12/12 | 0.02 | Standard ADS 24 | 84 | 1920×1080, 4:3 | 3 Dec 2026 |
| Panbazou | 1600 | 1000 | 34/34 | 0.002 | 1x 29; 2.5x 54; higher values not published in current profile | 87 | 1920×1080, 4:3 | 7 Oct 2026 |

Sources:
- https://prosettings.net/players/shaiiko/
- https://prosettings.net/players/spoit/
- https://prosettings.net/players/beaulo/
- https://prosettings.net/players/ctzn/
- https://prosettings.net/players/panbazou/

## Workspace reconciliation

The existing Notion workspace contains earlier player notes reviewed on 16 November 2026. Some values conflict with later-dated ProSettings pages:
- Shaiiko: workspace note lists 1x/2.5x as 28/28; current ProSettings page reports 35/61.
- Spoit: workspace note lists H/V 55/55; current ProSettings page reports 60/60.
- Beaulo: the workspace note and current ProSettings page align on the main values listed above.

The public site follows the newer dated player page when one is available and preserves the discrepancy in the note. Do not silently overwrite the historical workspace record.

## Additional summary-list snapshots

The following rows were transcribed from the ProSettings R6 list as visible on 10 December 2026. They are **list-only snapshots**, not individually checked against a player-controlled source. They must be visually labelled as lower-confidence than individual profile pages.

| Player | DPI | Hz | H/V | Multiplier | ADS snapshot | FOV | Display |
|---|---:|---:|---:|---:|---|---:|---|
| BriD | 400 | 1000 | 6/6 | 0.02 | 58 / 58 / 87 / 89 / 105 / 161 | 90 | 1920×1080, 4:3 |
| Soulz1 | 400 | 2000 | 9/9 | 0.02 | 34 / 34 / 48; remaining not listed | 90 | 1920×1080, 4:3 |
| Doki | 400 | 1000 | 12/12 | 0.02 | 24 / 24 / 42 / 42 / 43 / 65 | 84 | 1920×1080, 4:3 |
| Dan | 1600 | 1000 | 5/5 | 0.02 | 32 / 32 / 55 / 56 / 57 / 87 | 90 | 1920×1080, 4:3 |
| Nafe | 400 | 2000 | 64/64 | Not listed | 60 across listed magnifications | 90 | 1920×1080, 4:3 |
| Fultz | 400 | 1000 | 9/9 | 0.02 | 59 / 59 / 102 / 103; remaining not listed | 90 | 1920×1080, 4:3 |
| njr | 800 | 2000 | 12/12 | 0.02 | 31.5 across listed magnifications | 90 | 1920×1080, 16:10 |
| Kyno | 400 | 1000 | 8/8 | Not listed | 35 / 35 / 60 / 61 / 62 / 93 | 87 | 1920×1080, 4:3 |
| P4 | 400 | 1000 | 11/11 | 0.02 | 25 / 25 / 43 / 43 / 44 / 67 | 84 | 1920×1080, 4:3 |
| Levy | 800 | 4000 | 9/9 | 0.02 | 39 / 39 / 50; remaining not listed | 90 | 1920×1080, 4:3 |

Source for every row above: https://prosettings.net/lists/rainbow-six-siege/  
Accessed: 10 December 2026. Values and team labels may change; verify before relying on them.

## Refresh workflow

1. Open the player's individual page.
2. Check the last-updated date.
3. Prefer a player-controlled source (stream command, player post, public configuration video) when available.
4. Compare with at least one independent specialist database.
5. Record all changed fields and the previous values.
6. Keep unknown fields blank.
7. Mark a record stale if the source is undated or has not been checked for 180 days.
8. Do not imply that a profile was directly confirmed by the player unless the evidence supports that statement.

## Source limitations

ProSettings describes its list as community-supported and updated over time, while acknowledging possible mistakes and missed player changes. Treat it as a specialist secondary source, not an official Ubisoft record. Community comments can be leads, but do not treat them as authoritative without a primary source.

Reference list: https://prosettings.net/lists/rainbow-six-siege/  
Alternative public database: https://www.r6sens.com/

## Copyright and attribution

Record factual settings with attribution and source links. Do not copy large blocks of prose, images, profile biographies or database presentation. Use original layouts and descriptions. Respect third-party terms and rights.
