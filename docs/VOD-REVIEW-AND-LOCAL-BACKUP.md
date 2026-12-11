# VOD Review and Local Data Backup

## Scope

The Competitive workspace includes a manual VOD annotation workflow. It stores review metadata and notes in the current browser's local storage. It does not upload video, inspect video frames, connect to Ubisoft services, or generate automated performance ratings.

## Review workflow

1. Create a review and record the map, mode, date and optional opponent/team label.
2. Select a round, video timestamp (MM:SS), phase and observation category.
3. Record three separate layers:
   - **Observation:** facts visible or audible in the footage.
   - **Decision:** the action selected and the information available at that moment.
   - **Learning:** one controllable adjustment or practice task.
4. Add multiple moments and review the timeline in round/time order.
5. Convert the learning item into a deliberate-practice block and revisit it in a later review.

Keep hindsight separate from what the player could reasonably know at the time. A lost round is not, by itself, evidence that the decision was wrong.

## Data handling

- Storage keys: `si_vod_reviews`, `si_completed_lessons`, `si_practice_history`.
- Data remains in the browser profile and device where it was created.
- Clearing site data, changing browser profiles or using another device can make local records unavailable.
- Use **Export backup** to download a JSON file containing academy completion, practice history and VOD reviews.
- Use **Import backup** to replace the current local records with a compatible schema-v1 backup. The import is explicit and validates the file before writing.
- The import file is limited to 5 MB. Reviews are capped at 50, with up to 300 timeline moments per review.
- Keep backups in a private location: notes may contain opponent names, team details or personal performance information.

## Backup schema

Top-level fields:
- `schemaVersion`: currently `1`.
- `exportedAt`: ISO-8601 export timestamp.
- `product`: `Siege Institute`.
- `data.completedLessons`: completed academy lesson identifiers.
- `data.practiceHistory`: saved practice sessions.
- `data.vodReviews`: review metadata and timeline events.

Future schema changes must preserve backwards compatibility or include an explicit migration. Never silently reinterpret or discard user data.

## Known limitations

- No cloud sync, user accounts, team sharing, access control or server-side backup.
- No direct video upload, playback synchronisation, AI transcription or automated gameplay analysis.
- Browser storage can be cleared or run out of quota. Export important work regularly.
- Import replaces local progress; export the current state first if it may need to be retained.
- This is an analysis aid, not a substitute for full-match context or coach judgement.