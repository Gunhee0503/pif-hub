-- 학생 홈 공지 영상 댓글 (shared/notice.js · 관리자 '영상·자료' 탭)
-- Supabase SQL Editor에서 한 번 실행. 새 표 2개와 함수 4개만 추가하고 기존 표·함수는 건드리지 않음
--   hub_notices          공지 목록 (어느 코스 반에 보이는지, 언제까지인지, 댓글 열림 여부)
--   hub_notice_comments  댓글 (학생·선생님). 지워도 기록은 남고 hidden 표시만 됨
-- 학생은 그 코스가 열린 승인 학생만 읽기·쓰기, 공지당 하루 5개까지. 다른 학생 이름은 가운데를 가림(김○수)

create table if not exists public.hub_notices (
  id text primary key,
  course text not null,
  title text,
  until date,
  comments_open boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.hub_notice_comments (
  id bigint generated always as identity primary key,
  notice_id text not null references public.hub_notices(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  staff_email text,
  author text not null,
  class_name text,
  body text not null check (char_length(body) between 1 and 300),
  hidden boolean not null default false,
  hidden_by text,
  created_at timestamptz not null default now()
);
create index if not exists hub_notice_comments_notice_idx on public.hub_notice_comments(notice_id, created_at);

alter table public.hub_notices enable row level security;
alter table public.hub_notice_comments enable row level security;
revoke all on public.hub_notices, public.hub_notice_comments from anon;
drop policy if exists hub_notices_read on public.hub_notices;
drop policy if exists hub_notices_write on public.hub_notices;
drop policy if exists hub_notice_comments_staff_read on public.hub_notice_comments;
drop policy if exists hub_notice_comments_staff_update on public.hub_notice_comments;
create policy hub_notices_read on public.hub_notices for select to authenticated using (true);
create policy hub_notices_write on public.hub_notices for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy hub_notice_comments_staff_read on public.hub_notice_comments for select to authenticated using (public.is_staff());
create policy hub_notice_comments_staff_update on public.hub_notice_comments for update to authenticated using (public.is_staff()) with check (public.is_staff());

-- 공지 등록 (shared/notice.js의 id와 같아야 함)
insert into public.hub_notices(id, course, title, until)
values ('yd-cheer-2026w', 'naesin', '영동일고 내신반 응원 영상', '2027-03-01')
on conflict (id) do nothing;

-- 이 공지를 볼 수 있는 승인 학생인지 (공지 코스가 반·학생에게 열려 있고 기간 안)
create or replace function public.hub_notice_can_see(p_notice text)
returns boolean language sql stable security definer set search_path to '' as $$
  select exists (
    select 1 from public.hub_notices n, public.students s join public.classes c on c.code = s.class_code
    where n.id = p_notice and s.id = public.my_student_id()
      and n.course = any(coalesce(s.courses, c.courses))
      and (n.until is null or (now() at time zone 'Asia/Seoul')::date <= n.until))
$$;

-- 댓글 목록
create or replace function public.hub_notice_comments_list(p_notice text)
returns table(id bigint, author text, class_name text, body text, created_at timestamptz, mine boolean, teacher boolean)
language plpgsql stable security definer set search_path to '' as $$
declare v_sid uuid := public.my_student_id(); v_staff boolean := public.is_staff();
begin
  if not v_staff and not public.hub_notice_can_see(p_notice) then raise exception 'NOT_ALLOWED'; end if;
  return query
    select c.id,
      case when c.staff_email is not null then c.author
           when v_staff or c.student_id = v_sid then c.author
           when char_length(c.author) <= 1 then c.author
           when char_length(c.author) = 2 then left(c.author, 1) || '○'
           else left(c.author, 1) || repeat('○', char_length(c.author) - 2) || right(c.author, 1) end,
      c.class_name, c.body, c.created_at,
      (v_sid is not null and c.student_id = v_sid), (c.staff_email is not null)
    from public.hub_notice_comments c
    where c.notice_id = p_notice and not c.hidden
    order by c.created_at asc
    limit 300;
end $$;

-- 댓글 쓰기
create or replace function public.hub_notice_comment_add(p_notice text, p_body text)
returns bigint language plpgsql security definer set search_path to '' as $$
declare v_sid uuid := public.my_student_id(); v_body text := btrim(regexp_replace(coalesce(p_body, ''), '\s+', ' ', 'g'));
        v_name text; v_class text; v_id bigint; v_email text := public.jwt_email();
begin
  if char_length(v_body) < 1 then raise exception 'EMPTY'; end if;
  if char_length(v_body) > 300 then raise exception 'TOO_LONG'; end if;
  if not exists (select 1 from public.hub_notices n where n.id = p_notice and n.comments_open) then raise exception 'CLOSED'; end if;
  if public.is_staff() then
    select coalesce(nullif(st.name, ''), '선생님') into v_name from public.staff st where st.email = v_email;
    insert into public.hub_notice_comments(notice_id, staff_email, author, body)
    values (p_notice, v_email, coalesce(v_name, '') || ' 선생님', v_body) returning id into v_id;
    return v_id;
  end if;
  if not public.hub_notice_can_see(p_notice) then raise exception 'NOT_ALLOWED'; end if;
  if (select count(*) from public.hub_notice_comments c where c.notice_id = p_notice and c.student_id = v_sid
        and c.created_at > now() - interval '1 day') >= 5 then raise exception 'TOO_MANY'; end if;
  select s.name, c.name into v_name, v_class from public.students s join public.classes c on c.code = s.class_code where s.id = v_sid;
  insert into public.hub_notice_comments(notice_id, student_id, author, class_name, body)
  values (p_notice, v_sid, v_name, v_class, v_body) returning id into v_id;
  return v_id;
end $$;

-- 지우기: 본인 댓글 또는 선생님 (기록은 남기고 숨김)
create or replace function public.hub_notice_comment_hide(p_id bigint)
returns void language plpgsql security definer set search_path to '' as $$
declare v_sid uuid := public.my_student_id();
begin
  if public.is_staff() then
    update public.hub_notice_comments set hidden = true, hidden_by = public.jwt_email() where id = p_id;
  else
    update public.hub_notice_comments set hidden = true, hidden_by = 'self' where id = p_id and student_id = v_sid and v_sid is not null;
    if not found then raise exception 'NOT_ALLOWED'; end if;
  end if;
end $$;

revoke all on function public.hub_notice_can_see(text), public.hub_notice_comments_list(text), public.hub_notice_comment_add(text, text), public.hub_notice_comment_hide(bigint) from public, anon;
grant execute on function public.hub_notice_comments_list(text), public.hub_notice_comment_add(text, text), public.hub_notice_comment_hide(bigint) to authenticated;
