create table if not exists public.player_diagnostics (
 user_id uuid primary key references auth.users(id) on delete cascade,
 answers jsonb not null check (jsonb_typeof(answers)='array'),
 score integer not null check (score between 0 and 5),
 recommended jsonb not null check (jsonb_typeof(recommended)='array'),
 completed_at timestamptz not null default now()
);
alter table public.player_diagnostics enable row level security;
create policy "Players can read their own diagnostic" on public.player_diagnostics for select to authenticated using ((select auth.uid())=user_id);
create policy "Players can create their own diagnostic" on public.player_diagnostics for insert to authenticated with check ((select auth.uid())=user_id);
create policy "Players can update their own diagnostic" on public.player_diagnostics for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create or replace function public.grant_rank_entitlements_after_review()
returns trigger language plpgsql security invoker set search_path = ''
as $$
declare rank_order integer;
begin
 if new.verification_status='verified' and old.verification_status is distinct from 'verified' then
   rank_order := case new.claimed_rank
     when 'Copper' then 1 when 'Bronze' then 2 when 'Silver' then 3
     when 'Gold' then 4 when 'Platinum' then 5 when 'Emerald' then 6
     when 'Diamond' then 7 when 'Champion' then 8 else 0 end;
   if rank_order >= 3 then
     insert into public.player_feature_entitlements(user_id,feature_key,grant_reason)
     values (new.user_id,'advanced_vod','Verified ranked evidence')
     on conflict(user_id,feature_key) do nothing;
   end if;
   if rank_order >= 5 then
     insert into public.player_feature_entitlements(user_id,feature_key,grant_reason)
     values (new.user_id,'team_analytics','Verified ranked evidence')
     on conflict(user_id,feature_key) do nothing;
   end if;
   if rank_order >= 6 then
     insert into public.player_feature_entitlements(user_id,feature_key,grant_reason)
     values (new.user_id,'competitive_lab','Verified ranked evidence')
     on conflict(user_id,feature_key) do nothing;
   end if;
   if rank_order >= 7 then
     insert into public.player_feature_entitlements(user_id,feature_key,grant_reason)
     values (new.user_id,'scouting_tools','Verified ranked evidence')
     on conflict(user_id,feature_key) do nothing;
   end if;
 end if;
 return new;
end $$;
drop trigger if exists on_rank_verification_grant_entitlements on public.player_rank_submissions;
create trigger on_rank_verification_grant_entitlements after update of verification_status on public.player_rank_submissions for each row execute function public.grant_rank_entitlements_after_review();
