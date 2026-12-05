-- BCA Hub: paste this complete file into the SQL Editor of a Supabase project.
-- Rerunnable. Only the named BCA policies are replaced. No existing notes are deleted.
begin;
create schema if not exists bca_private;
revoke all on schema bca_private from public, anon, authenticated;
grant usage on schema bca_private to anon, authenticated, service_role;

create table if not exists bca_private.courses (
  semester smallint not null check (semester between 1 and 8),
  code text not null, primary key (semester,code)
);
insert into bca_private.courses values
 (1,'BCAN111'),(1,'BCAM112'),(1,'BCAC113'),(1,'BCAC114'),(1,'BCAC115'),
 (2,'BCAE121'),(2,'BCAM122'),(2,'BCAC123'),(2,'BCAC124'),(2,'BCAC125'),
 (3,'BCAE231'),(3,'BCAS232'),(3,'BCAM233'),(3,'BCAC234'),(3,'BCAC235'),
 (4,'BCAS241'),(4,'BCAS242'),(4,'BCAC243'),(4,'BCAC244'),(4,'BCAC245'),
 (5,'BCAS351'),(5,'BCAC352'),(5,'BCAC353'),(5,'BCAC354'),(5,'BCAC355'),(5,'BCAP356'),
 (6,'BCAS361'),(6,'BCAR362'),(6,'BCAC363'),(6,'BCAC364'),(6,'Elective I'),(6,'BCAP365'),
 (7,'BCAS471'),(7,'BCAM472'),(7,'BCAC473'),(7,'BCAC474'),(7,'Elective II'),(7,'BCAP475'),
 (8,'BCAC481'),(8,'BCAC482'),(8,'Elective III'),(8,'BCAI483') on conflict do nothing;

create table if not exists public.note_settings (
  singleton boolean primary key default true check(singleton),
  require_approval boolean not null default true
);
insert into public.note_settings(singleton) values(true) on conflict do nothing;
alter table public.note_settings enable row level security;
revoke all on public.note_settings from public,anon,authenticated;

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  semester smallint not null check(semester between 1 and 8),
  course_code text not null,
  title text not null check(title=btrim(title) and char_length(title) between 1 and 100 and title !~ '[[:cntrl:]]'),
  uploader_name text check(uploader_name=btrim(uploader_name) and char_length(uploader_name) between 1 and 40 and uploader_name !~ '[[:cntrl:]]'),
  file_path text not null unique,
  file_type text not null check(file_type in ('pdf','image')),
  file_size integer not null check(file_size between 1 and 10485760),
  status text not null default 'pending' check(status in ('pending','published','rejected')),
  report_count integer not null default 0 check(report_count>=0),
  foreign key(semester, course_code) references bca_private.courses(semester, code),
  check(file_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(pdf|jpg|jpeg|png|webp)$'),
  check(split_part(file_path,'.',1)=id::text and (file_type='pdf')=(file_path like '%.pdf'))
);
create index if not exists bca_notes_subject_newest on public.notes(semester,course_code,created_at desc,id desc) where status='published' and report_count<3;
alter table public.notes enable row level security;
revoke all on public.notes from public,anon,authenticated;
grant select on public.notes to anon,authenticated;
grant insert(id,semester,course_code,title,uploader_name,file_path,file_type,file_size,status) on public.notes to anon;
grant all on public.notes,public.note_settings to service_role;

create table if not exists bca_private.rate_secret(singleton boolean primary key check(singleton),pepper text not null);
insert into bca_private.rate_secret values(true,gen_random_uuid()::text||gen_random_uuid()::text) on conflict do nothing;
create table if not exists bca_private.upload_grants (
 id uuid primary key, actor text not null, request_id uuid not null, created_at timestamptz not null default now(),
 semester smallint not null,course_code text not null,title text not null,uploader_name text,
 file_path text not null unique,file_size integer not null,file_type text not null,mime text not null,
 note_status text not null,consumed boolean not null default false, unique(actor,request_id),
 foreign key(semester,course_code) references bca_private.courses(semester,code)
);
create index if not exists bca_upload_rate on bca_private.upload_grants(actor,created_at);

-- Moderation reasons can be inspected in Table Editor; never accessible to visitors.
create table if not exists public.note_reports (
 id uuid primary key default gen_random_uuid(),note_id uuid not null references public.notes(id) on delete cascade,
 created_at timestamptz not null default now(),reporter_hash text not null,
 reason text not null check(reason in ('wrong_subject','inappropriate','copyright','other')),unique(note_id,reporter_hash)
);
create index if not exists bca_report_rate on public.note_reports(reporter_hash,created_at);
alter table public.note_reports enable row level security;
revoke all on public.note_reports from public,anon,authenticated;
grant all on public.note_reports to service_role;
revoke all on all tables in schema bca_private from public,anon,authenticated;

create or replace function bca_private.actor_hash(ip text) returns text
language sql stable security definer set search_path='' as $$
 select encode(sha256(convert_to(coalesce(nullif(btrim(ip),''),'shared-fallback')||s.pepper,'UTF8')),'hex') from bca_private.rate_secret s where s.singleton;
$$;
revoke all on function bca_private.actor_hash(text) from public,anon,authenticated;

-- Only the byte-verifying Edge Function can issue a short-lived, unguessable
-- grant. The filename is not disclosed until Storage and the row have committed.
create or replace function public.reserve_note_upload(p_ip text,p_request_id uuid,p_semester smallint,p_course text,p_title text,p_name text,p_extension text,p_size integer,p_expected_approval boolean)
returns jsonb language plpgsql security definer set search_path='' as $$
declare actor_key text:=bca_private.actor_hash(p_ip); uid uuid:=gen_random_uuid(); approval boolean;
  st text; object_name text; media text; kind text; old_grant bca_private.upload_grants%rowtype;
begin
 select require_approval into strict approval from public.note_settings where singleton;
 if approval is distinct from p_expected_approval then raise exception 'Approval configuration mismatch. Ask the site owner to match the website and database settings.'; end if;
 if p_request_id is null or p_size is null or p_size not between 1 and 10485760 or p_extension is null or p_extension not in ('pdf','jpg','jpeg','png','webp') then raise exception 'Invalid file format or size.'; end if;
 if p_title is null or char_length(btrim(p_title)) not between 1 and 100 or p_title ~ '[[:cntrl:]]' or char_length(coalesce(btrim(p_name),''))>40 or p_name ~ '[[:cntrl:]]' then raise exception 'Invalid title or uploader name.'; end if;
 if not exists(select 1 from bca_private.courses c where c.semester=p_semester and c.code=p_course) then raise exception 'Choose a subject belonging to the selected semester.'; end if;
 perform pg_advisory_xact_lock(hashtextextended('bca-upload:'||actor_key,0));
 delete from bca_private.upload_grants where created_at < now()-interval '2 hours';
 select * into old_grant from bca_private.upload_grants g where g.actor=actor_key and g.request_id=p_request_id;
 if found then
   if old_grant.consumed then return jsonb_build_object('id',old_grant.id,'status',old_grant.note_status,'already_saved',true); end if;
   raise exception 'This file is already being processed. Please wait before retrying.';
 end if;
 if (select count(*) from bca_private.upload_grants g where g.actor=actor_key and g.created_at>now()-interval '1 hour')>=5 then raise exception 'Hourly limit reached: at most 5 files per hour. Try again later.';end if;
 st:=case when approval then 'pending' else 'published' end;
 kind:=case when p_extension='pdf' then 'pdf' else 'image' end;
 media:=case p_extension when 'pdf' then 'application/pdf' when 'jpeg' then 'image/jpeg' when 'jpg' then 'image/jpeg' else 'image/'||p_extension end;
 object_name:=uid::text||'.'||p_extension;
 insert into bca_private.upload_grants(id,actor,request_id,semester,course_code,title,uploader_name,file_path,file_size,file_type,mime,note_status)
 values(uid,actor_key,p_request_id,p_semester,p_course,btrim(p_title),nullif(btrim(p_name),''),object_name,p_size,kind,media,st);
 return jsonb_build_object('id',uid,'path',object_name,'status',st,'already_saved',false);
end;$$;
revoke all on function public.reserve_note_upload(text,uuid,smallint,text,text,text,text,integer,boolean) from public,anon,authenticated;
grant execute on function public.reserve_note_upload(text,uuid,smallint,text,text,text,text,integer,boolean) to service_role;

create or replace function public.release_note_upload(p_id uuid) returns void language sql security definer set search_path='' as $$
 delete from bca_private.upload_grants g where g.id=p_id and not g.consumed and not exists(select 1 from public.notes n where n.id=p_id);
$$;
revoke all on function public.release_note_upload(uuid) from public,anon,authenticated;
grant execute on function public.release_note_upload(uuid) to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('study-notes','study-notes',true,10485760,array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict(id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

create or replace function bca_private.allowed_object(p_path text,p_metadata jsonb) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from bca_private.upload_grants g where g.file_path=p_path and not g.consumed and g.created_at>now()-interval '10 minutes'
  and p_path ~ '^[0-9a-f-]{36}\.(pdf|jpg|jpeg|png|webp)$' and g.file_size between 1 and 10485760
  and p_metadata->>'mimetype'=g.mime and p_metadata->>'size'=g.file_size::text);
$$;
revoke all on function bca_private.allowed_object(text,jsonb) from public,anon,authenticated;
grant execute on function bca_private.allowed_object(text,jsonb) to anon,authenticated;
drop policy if exists bca_objects_verified_insert on storage.objects;
create policy bca_objects_verified_insert on storage.objects for insert to anon with check(bucket_id='study-notes' and bca_private.allowed_object(name,metadata));
-- Restrictive policies protect this bucket even if an unrelated permissive policy exists.
drop policy if exists bca_objects_insert_guard on storage.objects;
create policy bca_objects_insert_guard on storage.objects as restrictive for insert to anon,authenticated with check(bucket_id<>'study-notes' or bca_private.allowed_object(name,metadata));
drop policy if exists bca_objects_no_change on storage.objects;
create policy bca_objects_no_change on storage.objects as restrictive for update to anon,authenticated using(bucket_id<>'study-notes') with check(bucket_id<>'study-notes');
drop policy if exists bca_objects_no_delete on storage.objects;
create policy bca_objects_no_delete on storage.objects as restrictive for delete to anon,authenticated using(bucket_id<>'study-notes');
drop policy if exists bca_objects_no_listing on storage.objects;
create policy bca_objects_no_listing on storage.objects as restrictive for select to anon,authenticated using(bucket_id<>'study-notes');

create or replace function bca_private.allowed_note(p_id uuid,p_sem smallint,p_course text,p_title text,p_name text,p_path text,p_type text,p_size int,p_status text) returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from bca_private.upload_grants g join storage.objects o on o.bucket_id='study-notes' and o.name=g.file_path
  join public.note_settings s on s.singleton where g.id=p_id and not g.consumed and g.created_at>now()-interval '10 minutes'
  and g.semester=p_sem and g.course_code=p_course and g.title=p_title and g.uploader_name is not distinct from p_name
  and g.file_path=p_path and g.file_type=p_type and g.file_size=p_size and g.note_status=p_status
  and p_status=case when s.require_approval then 'pending' else 'published' end
  and o.metadata->>'size'=p_size::text and o.metadata->>'mimetype'=g.mime);
$$;
revoke all on function bca_private.allowed_note(uuid,smallint,text,text,text,text,text,int,text) from public,anon,authenticated;
grant execute on function bca_private.allowed_note(uuid,smallint,text,text,text,text,text,int,text) to anon;
drop policy if exists bca_read_published on public.notes;
create policy bca_read_published on public.notes for select to anon,authenticated using(status='published' and report_count<3);
drop policy if exists bca_only_visible on public.notes;
create policy bca_only_visible on public.notes as restrictive for select to anon,authenticated using(status='published' and report_count<3);
drop policy if exists bca_insert_verified on public.notes;
create policy bca_insert_verified on public.notes for insert to anon with check(report_count=0 and bca_private.allowed_note(id,semester,course_code,title,uploader_name,file_path,file_type,file_size,status));
drop policy if exists bca_insert_guard on public.notes;
create policy bca_insert_guard on public.notes as restrictive for insert to anon with check(report_count=0 and bca_private.allowed_note(id,semester,course_code,title,uploader_name,file_path,file_type,file_size,status));
create or replace function bca_private.consume_grant() returns trigger language plpgsql security definer set search_path='' as $$
begin update bca_private.upload_grants set consumed=true where id=new.id; return new; end;$$;
revoke all on function bca_private.consume_grant() from public,anon,authenticated;
drop trigger if exists bca_consume_upload on public.notes;
create trigger bca_consume_upload after insert on public.notes for each row execute function bca_private.consume_grant();

create or replace function public.report_note(id uuid,reason text default 'other') returns text
language plpgsql security definer set search_path='' as $$
declare reporter text; last_seen timestamptz; recent_count integer;
begin
 if $2 is null or $2 not in ('wrong_subject','inappropriate','copyright','other') then raise exception 'Choose a valid report reason.';end if;
 -- Supabase's hosted gateway overwrites cf-connecting-ip. Missing identity shares
 -- one conservative quota, rather than trusting a visitor-supplied identity.
 reporter:=bca_private.actor_hash(nullif(current_setting('request.headers',true),'')::jsonb->>'cf-connecting-ip');
 perform pg_advisory_xact_lock(hashtextextended('bca-report:'||reporter,0));
 if exists(select 1 from public.note_reports r where r.note_id=$1 and r.reporter_hash=reporter) then return 'already_reported';end if;
 select count(*),max(r.created_at) into recent_count,last_seen from public.note_reports r where r.reporter_hash=reporter and r.created_at>now()-interval '1 hour';
 if recent_count>=5 or last_seen>now()-interval '30 seconds' then raise exception 'Reporting limit reached. Please wait before reporting again.';end if;
 perform 1 from public.notes n where n.id=$1 and n.status='published' and n.report_count<3 for update;
 if not found then return 'unavailable';end if;
 insert into public.note_reports(note_id,reporter_hash,reason) values($1,reporter,$2);
 update public.notes n set report_count=n.report_count+1 where n.id=$1;
 return 'reported';
end;$$;
revoke all on function public.report_note(uuid,text) from public,anon,authenticated;
grant execute on function public.report_note(uuid,text) to anon,authenticated;

-- Totals for subject cards. SECURITY INVOKER preserves the same RLS visibility
-- and search semantics as the paginated note listing.
create or replace function public.note_subject_counts(search_text text default '')
returns table(course_code text, file_count bigint) language sql stable security invoker set search_path='' as $$
 select n.course_code,count(*) from public.notes n where n.status='published' and n.report_count<3
 and (coalesce(search_text,'')='' or strpos(lower(n.title),lower(left(search_text,100)))>0)
 group by n.course_code;
$$;
revoke all on function public.note_subject_counts(text) from public,anon,authenticated;
grant execute on function public.note_subject_counts(text) to anon,authenticated;
create or replace function public.note_subject_page(p_course text,p_semester smallint,search_text text default '',before_time timestamptz default null,before_id uuid default null)
returns setof public.notes language sql stable security invoker set search_path='' as $$
 select n.* from public.notes n where n.course_code=p_course and n.semester=p_semester and n.status='published' and n.report_count<3
 and (coalesce(search_text,'')='' or strpos(lower(n.title),lower(left(search_text,100)))>0)
 and (before_time is null or (n.created_at,n.id)<(before_time,before_id))
 order by n.created_at desc,n.id desc limit 13;
$$;
revoke all on function public.note_subject_page(text,smallint,text,timestamptz,uuid) from public,anon,authenticated;
grant execute on function public.note_subject_page(text,smallint,text,timestamptz,uuid) to anon,authenticated;
notify pgrst,'reload schema';
commit;