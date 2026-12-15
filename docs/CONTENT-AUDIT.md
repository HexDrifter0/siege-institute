# Siege Institute — Content Audit

**Audit snapshot:** 15 December 2026  
**Branch:** `docs/content-audit`  
**Scope:** Academy lessons, study manuals, map dossiers and player profiles currently represented in the public website source.  
**Method:** Static inspection of the records and their metadata in `src/data.ts`, `src/AcademyManuals.tsx`, `src/AcademyPlatform.tsx`, and `src/playerProfiles.ts`, cross-checked against the content registers in `docs/`. This is an inventory, not a factual re-verification of every game mechanic, map layout or player setting.

## 1. Status definitions

| Status | Meaning in this audit |
|---|---|
| **Completo** | The record meets the published content standard, has traceable sources/review metadata where required, and has no material gaps found in this audit. |
| **Incompleto** | A substantive record exists, but one or more required elements, provenance details, review steps or catalogue links are missing. |
| **Placeholder** | The entry is a stub, generic filler or temporary copy rather than usable subject-specific content. |
| **Sin fuente** | The entry makes source-dependent claims but no usable source locator or traceable evidence is present in the repository. |

A record can contain useful material and still be marked **incompleto** or **sin fuente**. A source identifier without a resolvable source URL is not treated as independently verifiable evidence. No status below is upgraded based only on the presence of a title, a populated card or a count in a README.

## 2. Executive inventory

| Collection | Records found in code | Audit result |
|---|---:|---|
| Academy lessons | 20 | 20 incompletos |
| Study manuals | 8 | 8 incompletos |
| Map dossiers | 27 | 27 sin fuente verificable |
| Player profiles | 52 | 52 incompletos |
| **Total** | **107** | **0 completos · 0 placeholders confirmed · 80 incompletos · 27 sin fuente** |

The category totals describe the current code snapshot, not a claim that every item has equal severity. Detailed reasons follow.

## 3. Academy lessons

**Implementation:** `lessons` in `src/data.ts`.  
**Curriculum register:** `docs/ACADEMY-CURRICULUM.md`.

The 20 records contain an ID, level, track, title, duration, learning objective, concepts, exercise, checkpoint and reference labels. They are substantive lesson outlines, not empty cards. However, the published curriculum standard also calls for prerequisite knowledge, a worked demonstration/example, traceable related records and game-version context for mechanics. The lesson objects do not consistently carry those fields as structured, auditable content. Their `refs` values are labels/IDs rather than source URLs or complete citations.

**All 20 are therefore classified as INCOMPLETO, not as placeholders.**

| ID | Lesson | Status | Audit note |
|---|---|---|---|
| EDU-FND-001 | The round as an information problem | Incompleto | Outline and exercise exist; structured prerequisites, worked example and traceable citations are not present in the record. |
| EDU-FND-002 | Attacker and defender win conditions | Incompleto | Same curriculum gaps; references are broad labels. |
| EDU-MEC-001 | Movement, stance and exposure | Incompleto | Practice outline exists; test/version context is not attached to the lesson record. |
| EDU-MEC-002 | Crosshair placement and target acquisition | Incompleto | Exercise exists; source labels do not identify a reproducible reference. |
| EDU-MEC-003 | Recoil control as a repeatable skill | Incompleto | Refers to research ID RES-MEC-001; the lesson record does not itself provide a resolvable evidence link. |
| EDU-MAP-001 | Build a mental map | Incompleto | Practical exercise exists; no linked map dossier/source citation is embedded in the record. |
| EDU-MAP-002 | Lines of sight and angle discipline | Incompleto | References template ARC-MAP-001; the linked evidence/template is not resolved from this record. |
| EDU-UTL-001 | Utility as a finite resource | Incompleto | References RES-UTL-001 without a resolvable source record in this lesson object. |
| EDU-TEAM-001 | Information that creates action | Incompleto | References RES-COM-001 without a resolvable source record in this lesson object. |
| EDU-TEAM-002 | Trading, spacing and refrag potential | Incompleto | Exercise exists; references are not full citations. |
| EDU-ADV-001 | Tempo, pressure and adaptation | Incompleto | References RES-TEM-001 without a resolvable source record in this lesson object. |
| EDU-ADV-002 | Mid-round problem solving | Incompleto | References COM-STR-001; no complete source citation is attached. |
| EDU-ANL-001 | VOD review without hindsight bias | Incompleto | References research/archive IDs without a resolvable evidence link. |
| EDU-PER-001 | Build a deliberate practice loop | Incompleto | References ARC-PRF-001; no complete linked dossier/source is attached. |
| EDU-SET-001 | Sensitivity, DPI and consistency | Incompleto | Refers to public player profiles and RES-PLT-001; source provenance and version/date evidence are not attached. |
| EDU-STR-001 | Build a site plan from responsibilities | Incompleto | References ARC-STR-001 and COM-STR-001 without resolvable source records. |
| EDU-STR-002 | Preparation, adaptation and anti-stratting | Incompleto | References ANA-OPP-001 and COM-STR-001 without resolvable source records. |
| EDU-IGL-001 | IGL communication under pressure | Incompleto | References RES-COM-001 without a resolvable source record. |
| EDU-PRO-001 | From individual skill to team system | Incompleto | References COM-STR-001 and ANA-VOD-001 without complete source citations. |
| EDU-TEAM-003 | The six attacking roles: responsibilities and synergy | Incompleto | Contains a substantial role framework and exercise; the cited user-supplied video and internal IDs are not independently traceable in the record. |

### Academy catalogue discrepancy

`docs/ACADEMY-CURRICULUM.md` lists 19 foundation lessons. The live lesson array contains those 19 plus **EDU-TEAM-003**. The curriculum register must be reconciled with the implementation. This is a documentation mismatch, not evidence that EDU-TEAM-003 is a placeholder.

## 4. Study manuals

**Implementation:** `manuals` in `src/AcademyManuals.tsx`.  
The source contains eight substantial bilingual (Spanish and English) study documents. Each has a title, level, estimated reading time and structured Markdown body. The UI also exposes print/PDF and Markdown download actions, and maps all 20 current lesson IDs to one of these manuals.

These are usable study materials, so they are **not placeholders**. They remain **INCOMPLETO** as a collection because the source section is generic (official maps/operators/game overview links), rather than a per-manual claim-to-source bibliography; the records do not include reviewer/date/version metadata; and the content has not been evidenced as independently reviewed against the current build.

| ID | Manual | Status | Audit note |
|---|---|---|---|
| FND-01 | The tactical round: structure, objectives and win conditions | Incompleto | Substantive bilingual theory and review questions; needs specific references and editorial review metadata. |
| MAP-01 | Map control, geometry and route planning | Incompleto | Substantive bilingual theory and practical route exercise; map-specific facts still require current-build verification. |
| OPS-01 | Roles, responsibilities and team composition | Incompleto | Substantive bilingual role framework; operator-specific claims need dated sources/version checks. |
| UTL-01 | Utility economy, site execution and post-plant | Incompleto | Substantive bilingual theory; device/mechanics examples need claim-level references and version context. |
| COM-01 | Drones, intel discipline and team communication | Incompleto | Substantive bilingual communication framework; needs review metadata and direct references where factual claims are made. |
| DEC-01 | Decision-making, tempo and mid-round adaptation | Incompleto | Substantive bilingual decision framework; needs specific source/review metadata. |
| VOD-01 | VOD review, deliberate practice and feedback | Incompleto | Substantive bilingual method and exercises; needs reviewer metadata and traceable supporting references. |
| COACH-01 | Teaching method, lesson design and assessment | Incompleto | Substantive bilingual instructional framework; needs review/ownership metadata and assessment validation. |

**Lesson-to-manual mapping:** all 20 lesson IDs are explicitly mapped in `lessonManualMap`. The mapping is present, but mapping a lesson to a manual does not establish that every manual fully covers every lesson objective.

## 5. Map dossiers

**Implementation:** `maps` in `src/data.ts`.  
**Register:** `docs/MAP-LIBRARY-REGISTER.md`.

The code contains 27 named map records. The register groups nine as Professional/Ranked, six as additional Ranked records and twelve as other maps/playlists. The records contain tactical descriptions and attack/defence operator recommendations. However, inspection of the data shows that **all 27** have:
- `statusReview: "needs_review"`;
- empty `source`, `sourceUrl` and `sourceName` fields;
- empty `verifiedAt` fields.

The map register and foundation notes state that the material originates from the project’s Notion map dossiers, but the individual website records do not expose a usable source locator or review evidence. Consequently, all 27 are classified **SIN FUENTE (verificable)** for this audit. This does not prove that no source material exists elsewhere; it means the source cannot be traced from the checked repository records. None is marked complete or verified.

| Map | Catalogue group | Status |
|---|---|---|
| Bank | Professional · Ranked | Sin fuente |
| Border | Professional · Ranked | Sin fuente |
| Chalet | Professional · Ranked | Sin fuente |
| Clubhouse | Professional · Ranked | Sin fuente |
| Villa | Professional · Ranked | Sin fuente |
| Fortress | Professional · Ranked | Sin fuente |
| Kafe Dostoyevsky | Professional · Ranked | Sin fuente |
| Lair | Professional · Ranked | Sin fuente |
| Nighthaven Labs | Professional · Ranked | Sin fuente |
| Oregon | Ranked additional | Sin fuente |
| Coastline | Ranked additional | Sin fuente |
| Consulate | Ranked additional | Sin fuente |
| Kanal | Ranked additional | Sin fuente |
| Outback | Ranked additional | Sin fuente |
| Calypso Casino | Ranked additional | Sin fuente |
| Emerald Plains | Other maps / playlists | Sin fuente |
| Favela | Other maps / playlists | Sin fuente |
| Hereford Base | Other maps / playlists | Sin fuente |
| House | Other maps / playlists | Sin fuente |
| Presidential Plane | Other maps / playlists | Sin fuente |
| Skyscraper | Other maps / playlists | Sin fuente |
| Stadium Alpha | Other maps / playlists | Sin fuente |
| Stadium Bravo | Other maps / playlists | Sin fuente |
| Theme Park | Other maps / playlists | Sin fuente |
| Tower | Other maps / playlists | Sin fuente |
| Yacht | Other maps / playlists | Sin fuente |
| Close Quarter | Other maps / playlists | Sin fuente |

**Important:** recommendations in these records must not be presented as verified current meta. Bank includes a Y11S4 update claim in its copy, but its record still has no source URL, verification date or reviewer sign-off. That claim remains unverified in this audit.

## 6. Player profiles and settings

**Implementation:** `playerProfiles` in `src/playerProfiles.ts`.  
**Dataset note:** `docs/PLAYER-SETTINGS-DATASET.md`.

The code contains 52 profile records: 50 entries labelled as a historical Top 50 plus two featured entries (Spoit and Jynxzi). The dataset note describes the ranking context as historical and records that the website edition is PC-focused.

All **52** records have:
- `statusReview: "needs_review"`;
- empty `sourceUrl` and `sourceName`;
- empty `verifiedAt`;
- a non-empty opaque `source` identifier, but no resolvable per-profile URL in the checked code.

Therefore all 52 are classified **INCOMPLETO**: profile records and some settings values exist, but the source cannot be independently opened from the website data and no profile has review/verification metadata. An opaque Notion page identifier is evidence of an intended internal reference, not proof that the displayed values were checked against it.

| # | Profile | Dataset label | Status |
|---:|---|---|---|
| 1 | Shaiiko | Historical Top 50 #1 | Incompleto |
| 2 | BriD | Historical Top 50 #2 | Incompleto |
| 3 | Herdsz | Historical Top 50 #3 | Incompleto |
| 4 | Jv92 | Historical Top 50 #4 | Incompleto |
| 5 | Kheyze | Historical Top 50 #5 | Incompleto |
| 6 | FelipoX | Historical Top 50 #6 | Incompleto |
| 7 | Canadian | Historical Top 50 #7 | Incompleto |
| 8 | Elemzje | Historical Top 50 #8 | Incompleto |
| 9 | Renshiro | Historical Top 50 #9 | Incompleto |
| 10 | julio | Historical Top 50 #10 | Incompleto |
| 11 | Geometrics | Historical Top 50 #11 | Incompleto |
| 12 | Psycho | Historical Top 50 #12 | Incompleto |
| 13 | LikEfac | Historical Top 50 #13 | Incompleto |
| 14 | nesk | Historical Top 50 #14 | Incompleto |
| 15 | Beaulo | Historical Top 50 #15 | Incompleto |
| 16 | pino | Historical Top 50 #16 | Incompleto |
| 17 | nade | Historical Top 50 #17 | Incompleto |
| 18 | Paluh | Historical Top 50 #18 | Incompleto |
| 19 | Muzi | Historical Top 50 #19 | Incompleto |
| 20 | Virtue | Historical Top 50 #20 | Incompleto |
| 21 | Kantoraketti | Historical Top 50 #21 | Incompleto |
| 22 | Fultz | Historical Top 50 #22 | Incompleto |
| 23 | ShepparD | Historical Top 50 #23 | Incompleto |
| 24 | JoyStiCK | Historical Top 50 #24 | Incompleto |
| 25 | Merc | Historical Top 50 #25 | Incompleto |
| 26 | Kamikaze | Historical Top 50 #26 | Incompleto |
| 27 | Cyber | Historical Top 50 #27 | Incompleto |
| 28 | Achieved | Historical Top 50 #28 | Incompleto |
| 29 | Bosco | Historical Top 50 #29 | Incompleto |
| 30 | Alem4o | Historical Top 50 #30 | Incompleto |
| 31 | Pengu | Historical Top 50 #31 | Incompleto |
| 32 | Rampy | Historical Top 50 #32 | Incompleto |
| 33 | Doki | Historical Top 50 #33 | Incompleto |
| 34 | soulz1 | Historical Top 50 #34 | Incompleto |
| 35 | Fabian | Historical Top 50 #35 | Incompleto |
| 36 | Dan | Historical Top 50 #36 | Incompleto |
| 37 | Goga | Historical Top 50 #37 | Incompleto |
| 38 | Benjamaster | Historical Top 50 #38 | Incompleto |
| 39 | Scyther | Historical Top 50 #39 | Incompleto |
| 40 | Chala | Historical Top 50 #40 | Incompleto |
| 41 | Thinkingnade | Historical Top 50 #41 | Incompleto |
| 42 | jNSzki | Historical Top 50 #42 | Incompleto |
| 43 | volpz | Historical Top 50 #43 | Incompleto |
| 44 | psk1 | Historical Top 50 #44 | Incompleto |
| 45 | Yuzus | Historical Top 50 #45 | Incompleto |
| 46 | Solotov | Historical Top 50 #46 | Incompleto |
| 47 | cameram4n | Historical Top 50 #47 | Incompleto |
| 48 | FoxA | Historical Top 50 #48 | Incompleto |
| 49 | Hotancold | Historical Top 50 #49 | Incompleto |
| 50 | RaFaLe | Historical Top 50 #50 | Incompleto |
| 51 | Spoit | Featured profile | Incompleto |
| 52 | Jynxzi | Featured content creator | Incompleto |

**Do not interpret a blank setting as a placeholder automatically.** The dataset documentation says unpublished values should remain “Not published”/blank rather than being inferred. The audit flags the provenance and review gap, not the absence of an individual setting.

## 7. Placeholder and source findings

- **Placeholders confirmed in the four audited collections:** none identified from the inspected record structures and text. This is not a repository-wide placeholder scan.
- **Records with substantive content but incomplete publication evidence:** all 20 lessons and all 8 manuals.
- **Records with no usable per-record source locator in code:** all 27 map dossiers.
- **Profiles with opaque internal source IDs but no usable per-profile URL or verification metadata:** all 52 profiles.
- **Verified/complete records:** none can be responsibly certified from this static audit.

## 8. Priority actions for the content workstream

1. **Restore map provenance first:** resolve each map’s source record, add a stable source URL/name, record the applicable game build/date and complete a reviewer check. Keep tactical recommendations labelled as unverified until then.
2. **Resolve player profile provenance:** map each opaque source ID to its actual profile source; preserve historical ranking context; record the source date and reviewer; retain “Not published” for missing settings.
3. **Bring Academy records up to their own standard:** add prerequisites, worked examples/demonstrations, source links and relevant game-version context; reconcile the 19-vs-20 curriculum register discrepancy.
4. **Strengthen manuals’ references:** replace the generic source footer with relevant references per document/claim, add owner/reviewer and review date, and identify any content requiring current-build revalidation.
5. **Do not mass-upgrade statuses:** move a record to complete only after its source, scope, version/date, limitations and review evidence are actually checked.

## 9. Files inspected

- `src/data.ts` — lesson and map record arrays.
- `src/AcademyManuals.tsx` — eight bilingual manuals and lesson-to-manual mapping.
- `src/AcademyPlatform.tsx` — learning paths, drills, scenarios and Academy presentation.
- `src/playerProfiles.ts` — 52 player settings profiles.
- `docs/ACADEMY-CURRICULUM.md` — curriculum register and lesson standard.
- `docs/CONTENT-STANDARDS.md`, `docs/CONTENT-OPERATIONS.md`, `docs/CONTENT-TAXONOMY.md` — editorial requirements and record model.
- `docs/MAP-LIBRARY-REGISTER.md`, `docs/MAP-DOSSIERS-FOUNDATION.md` — map catalogue and stated provenance.
- `docs/PLAYER-SETTINGS-DATASET.md` — player dataset scope and stated provenance.

**Limitations:** This pass inspected repository text and metadata. It did not access the private Notion workspace, validate each source page, launch the site for a content-by-content visual review, reproduce in-game tactics, or verify individual player settings against current primary sources. Those checks must happen before any record is marked complete.
