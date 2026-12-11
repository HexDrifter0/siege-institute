-- Applied to the Siege Institute Supabase project on 2026-12-11.
-- Existing profile RLS remains in place: each authenticated user can manage only their own row.
alter table public.profiles
  add column if not exists username text;

create unique index if not exists profiles_username_unique_ci
  on public.profiles (lower(username))
  where username is not null and length(trim(username)) > 0;

alter table public.profiles
  drop constraint if exists profiles_username_format;

alter table public.profiles
  add constraint profiles_username_format
  check (username is null or username ~ '^[A-Za-z0-9_]{3,20}$');

alter table public.profiles
  drop constraint if exists profiles_platform_check;

alter table public.profiles
  drop constraint if exists profiles_platform_allowed;

alter table public.profiles
  add constraint profiles_platform_allowed
  check (platform is null or platform in ('PC', 'PlayStation', 'Xbox'));
