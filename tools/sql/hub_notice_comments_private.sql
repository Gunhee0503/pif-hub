-- 공지 영상 비공개 댓글 (hub_notice_comments.sql 다음에 한 번 실행)
--   학생: '비공개'로 쓰면 그 학생과 선생님만 봄
--   선생님: 댓글에 답장. 비공개 댓글에 단 답장은 그 학생에게만 보이고, 공개 댓글에 단 답장은 모두에게 보임
-- 기존 댓글은 모두 공개(is_private=false)로 남음. 오늘 만든 hub_notice_comments_list만 다시 만듦(돌려주는 칸이 늘어서)

alter table public.hub_notice_comments add column if not exists is_private boolean not null default false;
alter table public.hub_notice_comments add column if not exists reply_to bigint references public.hub_notice_comments(id) on delete set null;
alter table public.hub_notice_comments add column if not exists to_student uuid references public.students(id) on delete cascade;

-- 목록: 비공개 댓글은 선생님, 쓴 학생, 답장을 받는 학생에게만
drop function if exists public.hub_notice_comments_list(text);
create function public.hub_notice_comments_list(p_notice text)
returns table(id bigint, author text, class_name text, body text, created_at timestamptz, mine boolean, teacher boolean, is_private boolean, reply_to bigint)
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
      (v_sid is not null and c.student_id = v_sid), (c.staff_email is not null), c.is_private, c.reply_to
    from public.hub_notice_comments c
    where c.notice_id = p_notice and not c.hidden
      and (not c.is_private or v_staff or (v_sid is not null and (c.student_id = v_sid or c.to_student = v_sid)))
    order by c.created_at asc
    limit 300;
end $$;

-- 댓글 쓰기 (비공개 선택). 선생님이 쓰는 새 댓글은 항상 공개
create or replace function public.hub_notice_comment_add(p_notice text, p_body text, p_private boolean)
returns bigint language plpgsql security definer set search_path to '' as $$
declare v_sid uuid := public.my_student_id(); v_body text := btrim(regexp_replace(coalesce(p_body, ''), '\s+', ' ', 'g'));
        v_name text; v_class text; v_id bigint; v_email text := public.jwt_email();
begin
  if char_length(v_body) < 1 then raise exception 'EMPTY'; end if;
  if char_length(v_body) > 300 then raise exception 'TOO_LONG'; end if;
  if not exists (select 1 from public.hub_notices n where n.id = p_notice and n.comments_open) then raise exception 'CLOSED'; end if;
  if public.is_staff() then
    select nullif(st.name, '') into v_name from public.staff st where st.email = v_email;
    insert into public.hub_notice_comments(notice_id, staff_email, author, body)
    values (p_notice, v_email, btrim(coalesce(v_name, '') || ' 선생님'), v_body) returning id into v_id;
    return v_id;
  end if;
  if not public.hub_notice_can_see(p_notice) then raise exception 'NOT_ALLOWED'; end if;
  if (select count(*) from public.hub_notice_comments c where c.notice_id = p_notice and c.student_id = v_sid
        and c.created_at > now() - interval '1 day') >= 5 then raise exception 'TOO_MANY'; end if;
  select s.name, c.name into v_name, v_class from public.students s join public.classes c on c.code = s.class_code where s.id = v_sid;
  insert into public.hub_notice_comments(notice_id, student_id, author, class_name, body, is_private)
  values (p_notice, v_sid, v_name, v_class, v_body, coalesce(p_private, false)) returning id into v_id;
  return v_id;
end $$;

-- 예전 2칸짜리 호출도 그대로 동작 (공개)
create or replace function public.hub_notice_comment_add(p_notice text, p_body text)
returns bigint language sql security definer set search_path to '' as $$
  select public.hub_notice_comment_add(p_notice, p_body, false)
$$;

-- 선생님 답장: 비공개 댓글에 단 답장은 그 학생에게만
create or replace function public.hub_notice_comment_reply(p_id bigint, p_body text)
returns bigint language plpgsql security definer set search_path to '' as $$
declare v_body text := btrim(regexp_replace(coalesce(p_body, ''), '\s+', ' ', 'g'));
        v_notice text; v_student uuid; v_private boolean; v_name text; v_email text := public.jwt_email(); v_id bigint;
begin
  if not public.is_staff() then raise exception 'NOT_ALLOWED'; end if;
  if char_length(v_body) < 1 then raise exception 'EMPTY'; end if;
  if char_length(v_body) > 300 then raise exception 'TOO_LONG'; end if;
  select c.notice_id, c.student_id, c.is_private into v_notice, v_student, v_private from public.hub_notice_comments c where c.id = p_id;
  if v_notice is null then raise exception 'NOT_FOUND'; end if;
  select nullif(st.name, '') into v_name from public.staff st where st.email = v_email;
  insert into public.hub_notice_comments(notice_id, staff_email, author, body, is_private, reply_to, to_student)
  values (v_notice, v_email, btrim(coalesce(v_name, '') || ' 선생님'), v_body, v_private, p_id, case when v_private then v_student end)
  returning id into v_id;
  return v_id;
end $$;

revoke all on function public.hub_notice_comments_list(text), public.hub_notice_comment_add(text, text, boolean), public.hub_notice_comment_add(text, text), public.hub_notice_comment_reply(bigint, text) from public, anon;
grant execute on function public.hub_notice_comments_list(text), public.hub_notice_comment_add(text, text, boolean), public.hub_notice_comment_add(text, text), public.hub_notice_comment_reply(bigint, text) to authenticated;
