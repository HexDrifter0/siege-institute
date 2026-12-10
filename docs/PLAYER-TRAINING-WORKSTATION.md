# Player Training Workstation

## Purpose

The Academy and Tools divisions form a lightweight personal training system. It connects lesson study with deliberate practice without requiring an account or collecting personal data on a server.

## Academy progress

- Each lesson can be marked complete or reopened.
- A progress indicator reports completed lessons against the current curriculum.
- Completion state is stored in the browser under `si_completed_lessons`.
- Progress is local to the browser profile and device. Clearing site data or changing browser/device can remove or separate the record.
- Storage failures are handled without blocking the learning interface.

## Practice-session builder

A session can be configured with:
- A total duration of 30, 45, 60, 90 or 120 minutes.
- A training objective.
- Any combination of mechanics, decision-making, team execution and review.
- Coaching notes describing the target behaviour and success criteria.

The total duration is distributed across selected blocks, including remainder minutes, so the plan always matches the chosen session length.

## Session history

- Saved sessions record date, objective, duration, selected blocks and notes.
- The most recent 30 sessions are retained in browser storage under `si_practice_history`.
- The interface displays the latest eight entries.
- Users can clear the local history.
- Printing hides navigation and controls and formats the session plan for paper/PDF.

## Data and privacy

No account, server request, analytics event or remote database is required for these features. The two storage keys remain in the browser's local storage. Do not store sensitive personal information in coaching notes on a shared device.

## Design principles

1. Make progress measurable without turning completion into a skill rating.
2. Keep practice objectives observable and specific.
3. Connect training blocks to a clear objective.
4. Keep player data and personal training records separate.
5. Preserve accessibility, responsive layouts and reduced-motion preferences.

## Future extensions

The next meaningful layer is an optional player workspace with per-skill assessments, VOD timestamps, team goals and review cycles. It should be designed around explicit privacy controls and export/import before any cloud account system is introduced.
