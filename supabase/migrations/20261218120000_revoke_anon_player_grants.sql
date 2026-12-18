-- anon never reads or writes player_* tables: every client query runs after sign-in (PlayerOnboarding.tsx, App.tsx).
-- RLS already blocked anon; this removes the unneeded table privileges too (defense in depth).
-- Rollback: supabase/rollbacks/20261218120000_revoke_anon_player_grants.down.sql
revoke all on table public.player_rank_submissions, public.player_feature_entitlements, public.player_diagnostics from anon;
