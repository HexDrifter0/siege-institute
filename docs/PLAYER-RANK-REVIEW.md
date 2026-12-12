# Siege Institute — Rank evidence review

Rank evidence is not verified by OCR. OCR only extracts a suggested rank for the player to confirm.

## Reviewer workflow

1. Open the private `rank-evidence` bucket in Supabase Storage.
2. Find the object whose path matches `screenshot_path` for the pending submission.
3. Check that the screenshot is legible, belongs to the submitted platform/season, and visibly supports the claimed rank and division.
4. Review the Ubisoft name and the visible account context. Do not request passwords, 2FA codes, recovery codes or Ubisoft session tokens.
5. If the evidence is sufficient, update the submission using the Supabase SQL editor:

```sql
update public.player_rank_submissions
set verification_status = 'verified',
    reviewed_at = now(),
    reviewer_note = 'Evidence checked against the submitted season and platform.'
where id = '<submission-uuid>'
  and verification_status in ('pending', 'needs_review');
```

6. If it is insufficient, set `verification_status = 'needs_review'` or `rejected`, add a concise reviewer note, and set `reviewed_at = now()`.

The database trigger grants entitlements only when a submission transitions to `verified`:
- Silver or higher: `advanced_vod`
- Platinum or higher: `team_analytics`
- Emerald or higher: `competitive_lab`
- Diamond or higher: `scouting_tools`

The UI refreshes entitlements on the next sign-in/page load. Never grant access based on OCR text or a self-declared rank alone.

## Current limitation

The review process is performed by an authorized reviewer in Supabase Studio; this release does not include a public-facing staff review dashboard. Feature gating in the static website is a UI access layer. Any future server-backed premium or sensitive feature data must also enforce entitlements on the server/RLS boundary.
