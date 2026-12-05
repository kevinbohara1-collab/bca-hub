-- Run only in an isolated local test database with Supabase's Storage catalog.
-- No real Storage objects are created. Every fixture is rolled back.
begin;
do $$ begin if current_database() not like 'bca%test%' then raise exception 'Use a disposable bca_*test* database.';end if;end $$;
create temp table test_grant(g jsonb);
grant select,insert,update on test_grant to anon,service_role;
set local role service_role;
insert into test_grant select public.reserve_note_upload('192.0.2.40',gen_random_uuid(),1::smallint,'BCAC114','Loop traces','Asha','pdf',256,true);
reset role;
insert into storage.objects(bucket_id,name,metadata) select 'study-notes',g->>'path','{"size":256,"mimetype":"application/pdf"}'::jsonb from test_grant;
set local role anon;
do $$ declare g jsonb:=(select t.g from test_grant t);begin
 begin
   insert into public.notes(id,semester,course_code,title,uploader_name,file_path,file_type,file_size,status) values((g->>'id')::uuid,1,'BCAC114','Loop traces','Asha',g->>'path','pdf',256,'published');
   raise exception 'ERROR: browser selected its own published status';
 exception when insufficient_privilege then null;end;
 begin
   insert into public.notes(id,semester,course_code,title,uploader_name,file_path,file_type,file_size,status) values((g->>'id')::uuid,1,'BCAC114','Wrong title','Asha',g->>'path','pdf',256,'pending');
   raise exception 'ERROR: unverified metadata accepted';
 exception when insufficient_privilege then null;end;
 insert into public.notes(id,semester,course_code,title,uploader_name,file_path,file_type,file_size,status) values((g->>'id')::uuid,1,'BCAC114','Loop traces','Asha',g->>'path','pdf',256,'pending');
 if exists(select 1 from public.notes where id=(g->>'id')::uuid) then raise exception 'Pending note visible';end if;
 begin update public.notes set status='published';raise exception 'Visitor UPDATE allowed';exception when insufficient_privilege then null;end;
 begin delete from public.notes;raise exception 'Visitor DELETE allowed';exception when insufficient_privilege then null;end;
 begin perform public.reserve_note_upload('',gen_random_uuid(),1::smallint,'BCAC114','Test',null,'pdf',1,true);raise exception 'Visitor issued a grant';exception when insufficient_privilege then null;end;
 begin insert into storage.objects(bucket_id,name,metadata) values('study-notes',gen_random_uuid()::text||'.pdf','{"size":1,"mimetype":"application/pdf"}');raise exception 'Unverified object accepted';exception when insufficient_privilege then null;end;
end;$$;
reset role;
update public.notes set status='published' where id=(select (g->>'id')::uuid from test_grant);
set local role anon;
do $$ declare note uuid:=(select (g->>'id')::uuid from test_grant);begin
 if not exists(select 1 from public.notes where id=note) then raise exception 'Approved note missing';end if;
 perform set_config('request.headers','{"cf-connecting-ip":"192.0.2.1"}',true);
 if public.report_note(note,'copyright')<>'reported' or public.report_note(note,'other')<>'already_reported' then raise exception 'Report deduplication failed';end if;
 perform set_config('request.headers','{"cf-connecting-ip":"192.0.2.2"}',true);perform public.report_note(note,'other');
 perform set_config('request.headers','{"cf-connecting-ip":"192.0.2.3"}',true);perform public.report_note(note,'wrong_subject');
 if exists(select 1 from public.notes where id=note) then raise exception 'Three-report note visible';end if;
end;$$;
reset role;
do $$ declare response jsonb;i integer;begin
 for i in 1..5 loop perform public.reserve_note_upload('192.0.2.80',gen_random_uuid(),1::smallint,'BCAC114','Quota test',null,'jpg',30,true);end loop;
 begin perform public.reserve_note_upload('192.0.2.80',gen_random_uuid(),1::smallint,'BCAC114','Sixth file',null,'jpg',30,true);raise exception 'Sixth upload accepted';exception when raise_exception then if sqlerrm not like 'Hourly limit reached:%' then raise;end if;end;
 begin perform public.reserve_note_upload('192.0.2.81',gen_random_uuid(),8::smallint,'BCAC114','Wrong semester',null,'jpg',30,true);raise exception 'Wrong course accepted';exception when raise_exception then if sqlerrm not like 'Choose a subject%' then raise;end if;end;
 update public.note_settings set require_approval=false;
 response:=public.reserve_note_upload('192.0.2.82',gen_random_uuid(),1::smallint,'BCAC114','Immediate mode',null,'jpg',30,false);
 if response->>'status'<>'published' then raise exception 'Immediate mode failed';end if;
end;$$;
rollback;