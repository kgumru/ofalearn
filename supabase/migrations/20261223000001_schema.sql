-- Ofa Learn: accounts, catalogue and learning activity.
-- Rule of thumb: people may READ their own data directly. Everything that creates children,
-- stars or purchases goes through the "api" Edge Function, which checks and grades it.

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

-- ---------- people ----------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('parent', 'student', 'admin')),
  created_at timestamptz not null default now()
);

create table public.grades (
  id smallint primary key check (id between 1 and 11),
  name text not null,
  open boolean not null default false
);

create table public.students (
  id uuid primary key references public.profiles (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  name text not null check (char_length(btrim(name)) between 1 and 20),
  avatar text not null check (avatar in ('qiz', 'ofi', 'ulduz', 'raket', 'kubok', 'qesr', 'kesfiyyatci', 'xeyalperest', 'astronavt', 'kitabsever', 'cempion', 'sehrbaz')),
  grade_id smallint not null default 3 references public.grades (id),
  owned text[] not null default '{}',
  look jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.parent_students (
  parent_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (parent_id, student_id)
);
create index parent_students_student on public.parent_students (student_id);

-- ---------- catalogue: grade > subject > topic > lesson ----------
-- Lesson texts and questions live in the code, because sums get new numbers each time.
-- The catalogue lets an admin hide a lesson and gives the statistics their names.

create table public.subjects (id text primary key, name text not null, position smallint not null);
create table public.topics (
  id text primary key,
  grade_id smallint not null references public.grades (id),
  subject_id text not null references public.subjects (id),
  title text not null, position smallint not null
);
create table public.lessons (
  id text primary key,
  topic_id text not null references public.topics (id),
  title text not null, position smallint not null,
  published boolean not null default true
);

-- ---------- activity ----------
-- One append-only list holds lessons read, exercises, quiz attempts, talks and game sessions.
-- Stars, levels, progress and badges are worked out from it, so they can never disagree with it.

create table public.activities (
  id uuid primary key, -- made on the device, so sending twice after a lost connection counts once
  student_id uuid not null references public.students (id) on delete cascade,
  kind text not null,
  ref text not null check (char_length(ref) between 1 and 40),
  score smallint,
  total smallint,
  created_at timestamptz not null default now(),
  constraint activity_shape check (
    (kind in ('read', 'practice', 'talk') and score is null and total is null)
    or (kind = 'quiz' and score is not null and total is not null and total between 1 and 50 and score between 0 and total)
    or (kind = 'game' and score is not null and score between 0 and 20 and total is null)
  )
);
create index activities_student on public.activities (student_id, created_at);

-- ---------- helpers used by the access rules ----------

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin')
$$;

create function private.is_parent_of(child uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.parent_students where parent_id = (select auth.uid()) and student_id = child)
$$;

-- Everyone who signs up is a parent. Only the server can mark an account as a student
-- (app_metadata cannot be set by the person signing up). Admins are appointed by hand in SQL.
create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, role)
  values (new.id, case when new.raw_app_meta_data ->> 'role' = 'student' then 'student' else 'parent' end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

revoke all on all functions in schema private from public;
grant execute on function private.is_admin(), private.is_parent_of(uuid) to authenticated;

-- ---------- access rules ----------

alter table public.profiles enable row level security;
alter table public.grades enable row level security;
alter table public.students enable row level security;
alter table public.parent_students enable row level security;
alter table public.subjects enable row level security;
alter table public.topics enable row level security;
alter table public.lessons enable row level security;
alter table public.activities enable row level security;

revoke all on public.profiles, public.grades, public.students, public.parent_students,
  public.subjects, public.topics, public.lessons, public.activities from anon, authenticated;
grant select on public.profiles, public.students, public.parent_students, public.activities to authenticated;
grant select on public.grades, public.subjects, public.topics, public.lessons to anon, authenticated;
grant update (name, avatar) on public.students to authenticated;
grant update (published) on public.lessons to authenticated;
grant all on public.profiles, public.grades, public.students, public.parent_students,
  public.subjects, public.topics, public.lessons, public.activities to service_role;

create policy "own profile" on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "student and parents read" on public.students for select to authenticated
  using (id = (select auth.uid()) or private.is_parent_of(id));
create policy "student and parents rename" on public.students for update to authenticated
  using (id = (select auth.uid()) or private.is_parent_of(id))
  with check (id = (select auth.uid()) or private.is_parent_of(id));

create policy "own links" on public.parent_students for select to authenticated
  using (parent_id = (select auth.uid()));

create policy "student and parents read" on public.activities for select to authenticated
  using (student_id = (select auth.uid()) or private.is_parent_of(student_id));

create policy "everyone reads" on public.grades for select to anon, authenticated using (true);
create policy "everyone reads" on public.subjects for select to anon, authenticated using (true);
create policy "everyone reads" on public.topics for select to anon, authenticated using (true);
create policy "everyone reads" on public.lessons for select to anon, authenticated using (true);
create policy "admin publishes" on public.lessons for update to authenticated
  using (private.is_admin()) with check (private.is_admin());

-- ---------- admin statistics: totals only, never a child's name ----------

create function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then raise exception 'admin only' using errcode = '42501'; end if;
  return jsonb_build_object(
    'parents', (select count(*) from public.profiles where role = 'parent'),
    'students', (select count(*) from public.students),
    'active', (select count(distinct student_id) from public.activities where created_at > now() - interval '7 days'),
    'activities', (select count(*) from public.activities where created_at > now() - interval '7 days'),
    'lessons', coalesce((
      select jsonb_object_agg(ref, jsonb_build_object('tests', tests, 'percent', percent)) from (
        select ref, count(*) as tests, round(100.0 * sum(score) / sum(total)) as percent
        from public.activities where kind = 'quiz' group by ref) q), '{}'::jsonb)
  );
end $$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
