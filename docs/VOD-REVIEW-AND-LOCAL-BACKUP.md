# VOD Review and Data Portability

## Current implementation

The Competitive workspace provides manual match review with match metadata and a round/timestamp timeline. Each moment separates observation, decision and learning. The current implementation stores data in the browser and supports JSON export/import.

## Target hybrid workflow

1. **Manual baseline:** timestamped review, structured categories, observations, decisions and actionable learning.
2. **Private cloud sync:** after Supabase Auth and RLS are active, signed-in users can optionally sync reviews to their own account.
3. **Assisted analysis:** user-provided notes/transcripts can be structured into review suggestions. Suggestions remain editable and must not be presented as objective truth.
4. **On-device evaluation:** browser-based assistance may be tested where supported and performant.
5. **External processing:** video upload, hosted transcription or AI analysis is not enabled under the free-only budget. Any such service requires explicit cost and privacy approval.

## Data handling

- Current browser keys: si_vod_reviews, si_completed_lessons, si_practice_history.
- Until cloud sync ships, records remain in the browser/device that created them.
- JSON export contains lesson completion, practice history and VOD reviews.
- Import validates the file and asks before replacing current local records.
- Keep backups private: notes can include player names, team details or tactical information.
- No video is uploaded by the current workspace.

## Cloud migration requirements

- Cloud sync must be opt-in and require a verified account.
- Never silently upload local notes during sign-in.
- Show a preview/count of records to be uploaded and handle duplicates.
- Preserve the original local copy until the user confirms sync and a successful server response is verified.
- RLS must prevent all cross-account reads and writes.
- Account deletion and export must cover VOD events as well as parent reviews.

## Known limitations

No cloud sync, video processing, AI inference or team sharing is currently active. This document describes the target workflow, not deployed capabilities.
