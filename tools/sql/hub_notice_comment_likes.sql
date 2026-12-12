-- 공지 영상 댓글 좋아요 (hub_notice_comments_private.sql 다음에 한 번 실행)
--   한 사람이 댓글 하나에 한 번. 다시 누르면 취소. 볼 수 있는 댓글에만 누를 수 있음
--   선생님이 누른 좋아요는 학생 화면에 '선생님 ♥'로 따로 보임
-- 새 표 1개, 새 함수 1개. hub_notice_comments_list만 다시 만듦(좋아요 칸 추가)

create table if not exists public.hub_notice_comment_likes (
  comment_id bigint not null references public.hub_notice_comments(id) on delete cascade,
  liker text not null,                 -- 학생: students.id, 선생님: 'staff:' || 이메일
  is_staff boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (comment_id, liker)
);
alter table public.hub_notice_comment_likes enable row level security;
revoke all on public.hub_notice_comment_likes from anon;
drop policy if exists hub_notice_comment_likes_staff_read on public.hub_notice_comment_likes;
create policy hub_notice_comment_likes_staff_read on public.hub_notice_comment_likes for select to authenticated using (public.is_staff());

-- 목록 (좋아요 수, 내가 눌렀는지, 선생님이 눌렀는지 추가)
drop function if exists public.hub_notice_comments_list(text);
create function public.hub_notice_comments_list(p_notice text)
returns table(id bigint, author text, class_name text, body text, created_at timestamptz, mine boolean, teacher boolean, is_private boolean, reply_to bigint,
              likes int, liked boolean, teacher_liked boolean)
language plpgsql stable security definer set search_path to '' as $$
declare v_sid uuid := public.my_student_id(); v_staff boolean := public.is_staff();
        v_me text := case when public.is_staff() then 'staff:' || public.jwt_email() else public.my_student_id()::text end;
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
      (v_sid is not null and c.student_id = v_sid), (c.staff_email is not null), c.is_private, c.reply_to,
      (select count(*)::int from public.hub_notice_comment_likes l where l.comment_id = c.id),
      exists (select 1 from public.hub_notice_comment_likes l where l.comment_id = c.id and l.liker = v_me),
      exists (select 1 from public.hub_notice_comment_likes l where l.comment_id = c.id and l.is_staff)
    from public.hub_notice_comments c
    where c.notice_id = p_notice and not c.hidden
      and (not c.is_private or v_staff or (v_sid is not null and (c.student_id = v_sid or c.to_student = v_sid)))
    order by c.created_at asc
    limit 300;
end $$;

-- 좋아요 누르기/취소. 돌려주는 값: 지금 좋아요 수와 내가 눌렀는지
create or replace function public.hub_notice_comment_like(p_id bigint)
returns table(likes int, liked boolean)
language plpgsql security definer set search_path to '' as $$
declare v_staff boolean := public.is_staff(); v_sid uuid := public.my_student_id(); v_me text; v_ok boolean; v_liked boolean;
begin
  if v_staff then v_me := 'staff:' || public.jwt_email();
  elsif v_sid is not null then v_me := v_sid::text;
  else raise exception 'NOT_ALLOWED'; end if;
  select (v_staff or (public.hub_notice_can_see(c.notice_id)
            and (not c.is_private or c.student_id = v_sid or c.to_student = v_sid)))
    into v_ok from public.hub_notice_comments c where c.id = p_id and not c.hidden;
  if not coalesce(v_ok, false) then raise exception 'NOT_ALLOWED'; end if;
  delete from public.hub_notice_comment_likes l where l.comment_id = p_id and l.liker = v_me;
  if found then v_liked := false;
  else insert into public.hub_notice_comment_likes(comment_id, liker, is_staff) values (p_id, v_me, v_staff); v_liked := true; end if;
  return query select (select count(*)::int from public.hub_notice_comment_likes l where l.comment_id = p_id), v_liked;
end $$;

revoke all on function public.hub_notice_comments_list(text), public.hub_notice_comment_like(bigint) from public, anon;
grant execute on function public.hub_notice_comments_list(text), public.hub_notice_comment_like(bigint) to authenticated;
