create table if not exists public.player_rank_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null check (platform in ('PC','PlayStation','Xbox')),
  ubisoft_name text not null check (char_length(ubisoft_name) between 2 and 64),
  claimed_rank text not null,
  claimed_division text,
  season text not null,
  screenshot_path text not null,
  ocr_text text,
  ocr_rank text,
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected','needs_review')),
  reviewer_note text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  unique (user_id, id)
);
create index if not exists player_rank_submissions_user_submitted_idx on public.player_rank_submissions(user_id, submitted_at desc);
alter table public.player_rank_submissions enable row level security;
create policy "Players can read their own rank submissions" on public.player_rank_submissions for select to authenticated using ((select auth.uid()) = user_id);
create policy "Players can submit their own rank evidence" on public.player_rank_submissions for insert to authenticated with check ((select auth.uid()) = user_id and verification_status = 'pending' and reviewed_at is null and reviewer_note is null);
create table if not exists public.player_feature_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  feature_key text not null,
  grant_reason text not null,
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  unique(user_id, feature_key)
);
create index if not exists player_feature_entitlements_user_idx on public.player_feature_entitlements(user_id);
alter table public.player_feature_entitlements enable row level security;
create policy "Players can read their own feature entitlements" on public.player_feature_entitlements for select to authenticated using ((select auth.uid()) = user_id);
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('rank-evidence','rank-evidence',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=false, file_size_limit=5242880, allowed_mime_types=array['image/jpeg','image/png','image/webp'];
create policy "Players can upload their own rank evidence" on storage.objects for insert to authenticated with check (bucket_id = 'rank-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Players can read their own rank evidence" on storage.objects for select to authenticated using (bucket_id = 'rank-evidence' and (storage.foldername(name))[1] = (select auth.uid())::text);
