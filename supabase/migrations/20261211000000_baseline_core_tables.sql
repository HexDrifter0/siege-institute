-- Baseline for tables created in the dashboard before migrations were tracked.
-- Snapshot taken from production on 2026-12-18 (Postgres 17). Idempotent: safe on the live DB.
-- Live DB: mark as applied with `supabase migration repair --status applied 20261211000000`.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  gamer_tag text,
  platform text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create table if not exists public.user_workspace (
  user_id uuid primary key references auth.users(id) on delete cascade,
  workspace jsonb not null default '{}'::jsonb constraint user_workspace_workspace_check check (jsonb_typeof(workspace) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.user_workspace enable row level security;

create table if not exists public.academy_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
alter table public.academy_progress enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='profiles' and policyname='Users manage their own profile') then
    create policy "Users manage their own profile" on public.profiles for all to authenticated
      using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='user_workspace' and policyname='Users manage their own workspace') then
    create policy "Users manage their own workspace" on public.user_workspace for all to authenticated
      using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='academy_progress' and policyname='Users manage their own academy progress') then
    create policy "Users manage their own academy progress" on public.academy_progress for all to authenticated
      using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
  end if;
end $$;

-- Production grants on these tables: authenticated only (no anon).
revoke all on public.profiles, public.user_workspace, public.academy_progress from anon;
grant select, insert, update, delete on public.profiles, public.user_workspace, public.academy_progress to authenticated;
