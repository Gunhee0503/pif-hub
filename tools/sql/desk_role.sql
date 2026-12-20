-- 2026-12-21 실장(desk) 권한: 일일리포트 + 학생 기기 승인·거절·해제 + 반 이동
-- 학습 기록(vt_progress·progress·AI 리포트)은 can_manage_class()를 그대로 쓰므로 실장에게 열리지 않음
alter table public.staff drop constraint staff_role_check;
alter table public.staff add constraint staff_role_check check (role = any (array['owner','teacher','ta','desk']));

create or replace function public.is_desk() returns boolean language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.staff s where s.email = public.jwt_email() and s.role = 'desk') $$;
create or replace function public.is_report_user() returns boolean language sql stable security definer set search_path to '' as $$
  select exists (select 1 from public.staff s where s.email = public.jwt_email() and s.role in ('owner','teacher','ta','desk')) $$;

-- 보기: 반·학생 명단·기기 요청·담당 선생님 (전체 반)
create policy classes_desk_select on public.classes for select to authenticated using (public.is_desk());
create policy students_desk_select on public.students for select to authenticated using (public.is_desk());
create policy devices_desk_select on public.devices for select to authenticated using (public.is_desk());
create policy class_teachers_desk_select on public.class_teachers for select to authenticated using (public.is_desk());

-- 처리: 승인·거절, 기기 해제, 반 이동
create or replace function public.decide_device(p_user uuid, p_approve boolean)
 returns text language plpgsql security definer set search_path to '' as $function$
declare d public.devices; v_sid uuid;
begin
  select * into d from public.devices where user_id = p_user;
  if not found then raise exception 'NOT_FOUND'; end if;
  if not (public.can_manage_class(d.class_code) or public.is_desk()) then raise exception 'FORBIDDEN'; end if;
  if p_approve then
    insert into public.students(class_code, name, last4) values (d.class_code, d.name, d.last4)
      on conflict (class_code, name, last4) do update set name = excluded.name
      returning id into v_sid;
    update public.devices set status = 'approved', student_id = v_sid, decided_at = now(), decided_by = public.jwt_email()
      where user_id = p_user;
    return 'approved';
  else
    update public.devices set status = 'rejected', student_id = null, decided_at = now(), decided_by = public.jwt_email()
      where user_id = p_user;
    return 'rejected';
  end if;
end $function$;

create or replace function public.remove_device(p_user uuid)
 returns void language plpgsql security definer set search_path to '' as $function$
declare v_code text;
begin
  select class_code into v_code from public.devices where user_id = p_user;
  if v_code is null or not (public.can_manage_class(v_code) or public.is_desk()) then raise exception 'FORBIDDEN'; end if;
  delete from public.devices where user_id = p_user;
end $function$;

create or replace function public.vt_move_student(p_student uuid, p_class text)
 returns void language plpgsql security definer set search_path to '' as $function$
declare v_old text; v_new text := upper(trim(p_class)); s public.students;
begin
  select * into s from public.students where id = p_student;
  if not found then raise exception 'NOT_FOUND'; end if;
  v_old := s.class_code;
  if v_old = v_new then return; end if;
  if not exists (select 1 from public.classes where code = v_new) then raise exception 'CLASS_NOT_FOUND'; end if;
  if not public.is_desk() and (not public.can_manage_class(v_old) or not public.can_manage_class(v_new)) then raise exception 'FORBIDDEN'; end if;
  if exists (select 1 from public.students where class_code = v_new and name = s.name and last4 = s.last4) then raise exception 'DUPLICATE_IN_CLASS'; end if;
  update public.students set class_code = v_new where id = p_student;
  update public.devices set class_code = v_new where student_id = p_student;
end $function$;
