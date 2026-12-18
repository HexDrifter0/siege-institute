-- Restores the exact anon grants that existed before 20261218120000 (snapshot 2026-12-18).
grant select, insert, update, delete, truncate, references, trigger
  on table public.player_rank_submissions, public.player_feature_entitlements, public.player_diagnostics to anon;
