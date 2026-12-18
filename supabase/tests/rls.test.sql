begin;
create extension if not exists pgtap with schema extensions;
select plan(21);

-- RLS is on for every public table
select ok((select bool_and(relrowsecurity) from pg_class c join pg_namespace n on n.oid=c.relnamespace
  where n.nspname='public' and c.relkind='r'), 'RLS enabled on all public tables');

insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111','a@test.local'),
  ('22222222-2222-2222-2222-222222222222','b@test.local');
insert into public.user_workspace (user_id, workspace) values
  ('11111111-1111-1111-1111-111111111111','{"si_scouting_reports":[]}'),
  ('22222222-2222-2222-2222-222222222222','{"secret":true}');
insert into public.profiles (id, username) values
  ('11111111-1111-1111-1111-111111111111','alpha'),
  ('22222222-2222-2222-2222-222222222222','bravo');
insert into public.player_rank_submissions (id, user_id, platform, ubisoft_name, claimed_rank, season, screenshot_path)
  values ('33333333-3333-3333-3333-333333333333','22222222-2222-2222-2222-222222222222','PC','Bravo','Gold','Y11S4','x/y.png');

-- anon has no table privileges on player_* tables
select ok(not has_table_privilege('anon','public.player_rank_submissions','select,insert,update,delete,truncate'), 'anon: no privileges on player_rank_submissions');
select ok(not has_table_privilege('anon','public.player_feature_entitlements','select,insert,update,delete,truncate'), 'anon: no privileges on player_feature_entitlements');
select ok(not has_table_privilege('anon','public.player_diagnostics','select,insert,update,delete,truncate'), 'anon: no privileges on player_diagnostics');

-- anon sees nothing
set local role anon;
select throws_ok($$select count(*) from public.user_workspace$$, '42501', null, 'anon has no access to workspaces');
select throws_ok($$select count(*) from public.profiles$$, '42501', null, 'anon has no access to profiles');
select throws_ok($$select count(*) from public.player_rank_submissions$$, '42501', null, 'anon has no access to rank submissions');
select throws_ok($$insert into public.player_diagnostics(user_id,answers,score,recommended) values ('11111111-1111-1111-1111-111111111111','[]',1,'[]')$$, '42501', null, 'anon cannot write diagnostics');
reset role;

-- user A
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', true);
select is((select count(*) from public.user_workspace)::int, 1, 'A sees only own workspace');
select is((select user_id from public.user_workspace), '11111111-1111-1111-1111-111111111111'::uuid, 'the visible workspace is A''s');
select is((select count(*) from public.profiles)::int, 1, 'A sees only own profile');
select is((select count(*) from public.player_rank_submissions)::int, 0, 'A cannot see B''s rank submission');
select lives_ok($$update public.user_workspace set workspace='{"x":1}' where user_id='11111111-1111-1111-1111-111111111111'$$, 'A can update own workspace');
update public.user_workspace set workspace='{"hacked":true}' where user_id='22222222-2222-2222-2222-222222222222';
select throws_ok($$insert into public.user_workspace(user_id) values ('22222222-2222-2222-2222-222222222222')$$, '42501', null, 'A cannot create a workspace for B');
select throws_ok($$insert into public.player_rank_submissions(user_id,platform,ubisoft_name,claimed_rank,season,screenshot_path,verification_status) values ('11111111-1111-1111-1111-111111111111','PC','Alpha','Gold','Y11S4','a/b.png','verified')$$, '42501', null, 'A cannot self-verify a rank');
select lives_ok($$insert into public.player_rank_submissions(user_id,platform,ubisoft_name,claimed_rank,season,screenshot_path) values ('11111111-1111-1111-1111-111111111111','PC','Alpha','Gold','Y11S4','a/b.png')$$, 'A can submit pending rank evidence');
select is((select count(*) from public.player_rank_submissions where verification_status='verified')::int, 0, 'A cannot flip status (no update policy)');
update public.player_rank_submissions set verification_status='verified';
select is((select count(*) from public.player_rank_submissions where verification_status='verified')::int, 0, 'updates on rank submissions are blocked');
select throws_ok($$insert into public.player_feature_entitlements(user_id,feature_key,grant_reason) values ('11111111-1111-1111-1111-111111111111','scouting_tools','self')$$, '42501', null, 'A cannot grant itself features');
select lives_ok($$insert into public.player_diagnostics(user_id,answers,score,recommended) values ('11111111-1111-1111-1111-111111111111','[]',2,'[]')$$, 'A can save own diagnostic');
reset role;

select is((select workspace from public.user_workspace where user_id='22222222-2222-2222-2222-222222222222'), '{"secret":true}'::jsonb, 'B''s workspace untouched by A');

select * from finish();
rollback;
