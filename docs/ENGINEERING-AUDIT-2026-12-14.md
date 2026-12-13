# Engineering audit — 14 December 2026

## Scope and evidence

Reviewed the live `main` tree at `963d8ab6164f9c30dc807906d96d763c40b8b808`, including `src/CloudAuth.tsx`, `docs/PRODUCT-ROADMAP.md`, `docs/supabase-auth-setup.md`, `package.json`, the CI workflow, open PRs/issues, recent commits and branch inventory.

This is a source-level audit. No production user data, Supabase rows, Storage objects, secrets, or hosting settings were accessed or changed.

## P1 — Cloud workspace migration can discard recoverable local data

### Observed implementation

In `src/CloudAuth.tsx` the loader:

1. Reads the authenticated user's `user_workspace` row.
2. Imports legacy keys only when the row is absent or its workspace value is not a valid object.
3. Upserts the workspace only in that import branch.
4. Calls `profiles.upsert(...)` but ignores its returned error.
5. Removes every key in `LEGACY_KEYS` unconditionally after the profile request.
6. Writes one browser-global `si_cloud_migration_v1=completed` marker.

### Consequences

- A valid but partial cloud object prevents import of local-only legacy keys; those keys are then deleted.
- A failed workspace write throws before deletion, which is good, but a failed profile upsert is ignored and does not prevent deletion.
- The migration marker is not scoped to the authenticated user. A second account in the same browser may be blocked from importing its own eligible legacy data.
- Invalid JSON is left untouched during parsing, but the subsequent unconditional cleanup still removes that key.
- The current documentation says the marker prevents another account inheriting the first account's data; the code actually uses one global marker. The policy and implementation are not equivalent.

Issue tracking: [#39](https://github.com/HexDrifter0/siege-institute/issues/39). This review confirms the code path, not actual production data loss.

### Safe correction design

Do not implement a blind object spread or delete-first migration. Use a staged, account-scoped protocol:

1. Read and parse legacy keys without mutating them. Keep parse failures intact and report a recoverable warning.
2. Identify the authenticated user before deciding whether a migration has already completed for that account.
3. Merge only missing workspace properties. Cloud values win on conflicts; retain a local conflict snapshot for explicit recovery rather than silently dropping it.
4. Persist the merged workspace and re-read the row to verify the exact values are durable.
5. Treat profile persistence as a separate operation with explicit error handling; it must not be a prerequisite for deleting unrelated workspace backups unless the product explicitly couples them.
6. Only after durable verification, record completion for that user and remove only keys proven represented in the persisted workspace.
7. Make retries idempotent. A failed read/write, malformed JSON, account switch, or interrupted run must leave source data available.
8. Keep unauthenticated local mode unchanged.

Avoid putting raw user IDs in broadly readable storage keys if a safer scoped metadata record is available. The migration marker is bookkeeping, not an authorization boundary.

### Required regression matrix

| Scenario | Expected result |
|---|---|
| No cloud row + valid local keys | Import, verify persisted row, then remove imported keys |
| Complete cloud row + no local keys | No-op |
| Partial cloud row + local-only keys | Preserve cloud values; import missing keys; verify before cleanup |
| Same key differs locally and in cloud | Cloud value remains authoritative; preserve local conflict for recovery |
| Workspace upsert fails | Keep every local key; expose retryable error |
| Read-back differs from attempted write | Keep every local key; do not mark complete |
| Profile upsert fails | Report profile error; do not misreport full account setup as successful |
| Invalid legacy JSON | Preserve original key and surface recovery warning |
| Two accounts in one browser | Account-scoped migration; never import one account's data into another |
| Interrupted migration then retry | Idempotent; no duplicate/lost data |
| Sign out / account switch during load | Do not publish prior account's workspace into the next session |

## Other verified engineering observations

- `package.json` exposes `typecheck` and `build`; no lint or test script is defined.
- `.github/workflows/ci.yml` runs `npm install`, `npm run typecheck` and `npm run build` on pushes to `main` and PRs targeting `main`. It does not run automated behavioral tests or lint.
- The frontend uses a public Supabase publishable key. This is expected to be client-visible; access must be enforced by database grants and RLS, not by hiding the key.
- Rank OCR is not proof of rank. Manual evidence review and server/database-enforced entitlement checks remain necessary.
- The current public static deployment cannot safely hold private provider API credentials.

## Competitive benchmark refresh — 14 December 2026

| Reference | Verified pattern | Siege Institute adaptation | Priority |
|---|---|---|---|
| [Ubisoft / GRID R6 Data Portal](https://grid.gg/get-rainbow-six/) | Official esports data portal; access is requested and professional-team oriented | Treat as authoritative only where access and rights are actually granted; never imply the public site has this feed | P1 |
| [Tracker.gg R6](https://tracker.gg/r6siege) | Profile stats, match history, operator/map breakdowns, live roster/scouting, damage and round timeline overlays | Keep player-stat provider integrations separate from manual learning records; show provider, platform and freshness | P2 |
| [SiegeGG Pro](https://siege.gg/news/introducing-siegegg-pro-pages-trial-available-now) | Team/operator lineups contextualised by objective, opponent and round outcomes | Structure strategy/VOD notes around site, opponent, lineup, round and outcome rather than generic tags alone | P1 |
| [Aimlabs 2.0](https://aimlabs.com/) | Training grid, consolidated results, comparisons and recommended next training | Close the loop from a diagnosed weakness to a drill, result and next recommendation; do not fabricate aim telemetry | P1 |
| [R6 Arenyze](https://r6.arenyze.com/) | Publicly describes player stats plus operator, weapon, map and rank datasets/API | Potential alternative provider to evaluate; verify API terms, provenance, coverage, freshness and platform support before integration | P2 |

Sources were inspected on 14 December 2026. Product descriptions are not proof that Siege Institute has access to their APIs or data. No provider has been integrated in this audit.

## Backlog order

1. P1 — Implement and test a non-destructive, account-scoped legacy workspace migration.
2. P1 — Add integration tests for RLS owner isolation and rank entitlement enforcement.
3. P1 — Add an explicit reviewer workflow or keep manual review tightly documented and operationally restricted.
4. P1 — Expand CI with migration regression tests and lint once a stable test harness exists.
5. P2 — Connect Academy objective → practice drill → VOD evidence → next action.
6. P2 — Evaluate third-party R6 data providers under documented API/licensing constraints.

## Validation and release status

This change is documentation-only. It does not alter runtime code, database schema, data, secrets, authentication configuration, or hosting.

The repository CI currently validates typecheck and production build only. A passing build cannot validate migration correctness; the regression matrix above must be implemented before the P1 migration issue is considered resolved.

No deployment is expected from this documentation change unless merged to `main`.
