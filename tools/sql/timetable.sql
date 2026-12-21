-- 2026-12-21 수업 시간표 (/timetable/): 보기 = 일일리포트 사용자(원장·선생님·조교·실장), 수정 = 원장·선생님·실장
create table if not exists public.hub_timetable (
  id text primary key,
  div text not null check (div in ('mid','high')),        -- 중등부 / 고등부
  kind text not null check (kind in ('naesin','regular')), -- 내신 / 정규
  name text not null default '',
  days int[] not null default '{}',                        -- 0=일 1=월 … 6=토
  start_t text default '', end_t text default '',          -- 'HH:MM'
  place text default '', room text default '',
  teacher text default '', memo text default '',
  rp_cls text default '',                                  -- 일일리포트 반 id (명단 연결)
  sort int not null default 0,
  updated_at timestamptz not null default now(),
  updated_by text default (auth.jwt()->>'email')
);
alter table public.hub_timetable enable row level security;
create policy hub_tt_select on public.hub_timetable for select to authenticated using (public.is_report_user());
create policy hub_tt_insert on public.hub_timetable for insert to authenticated with check (public.is_staff() or public.is_desk());
create policy hub_tt_update on public.hub_timetable for update to authenticated using (public.is_staff() or public.is_desk()) with check (public.is_staff() or public.is_desk());
create policy hub_tt_delete on public.hub_timetable for delete to authenticated using (public.is_staff() or public.is_desk());
insert into public.hub_timetable(id,div,kind,name,days,start_t,end_t,place,rp_cls,sort) values
 ('mf-fd','mid','regular','A-1 월금 중등 파운데이션','{1,5}','16:30','19:30','본관','mf-fd',1),
 ('tt-fd','mid','regular','A-2 화목 중등 파운데이션','{2,4}','16:30','19:30','본관','tt-fd',2),
 ('mf-it','mid','regular','B-1 월금 중등 인터','{1,5}','19:00','22:00','본관','mf-it',3),
 ('tt-it','mid','regular','B-2 화목 중등 인터','{2,4}','16:30','19:30','본관','tt-it',4),
 ('mf-pr','mid','regular','P-1 월금 예비고1 프라임','{1,5}','19:00','22:00','2관','mf-pr',5),
 ('tt-pr','mid','regular','P-2 화목 예비고1 프라임','{2,4}','19:00','22:00','2관','tt-pr',6)
on conflict (id) do nothing;
