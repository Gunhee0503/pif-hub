-- 일일리포트 학생관리 (/report/) 저장소 · 2026-12-21
create table if not exists public.rp_docs (
  path text primary key,
  col text generated always as (split_part(path,'/',1)) stored,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text default (auth.jwt()->>'email')
);
create index if not exists rp_docs_col on public.rp_docs(col);
alter table public.rp_docs enable row level security;
create policy rp_docs_staff_all on public.rp_docs for all to authenticated using (public.is_staff()) with check (public.is_staff());
alter table public.rp_docs replica identity full;
alter publication supabase_realtime add table public.rp_docs;

insert into storage.buckets (id, name, public) values ('report-files','report-files', false) on conflict (id) do nothing;
create policy rp_files_staff_select on storage.objects for select to authenticated using (bucket_id='report-files' and public.is_staff());
create policy rp_files_staff_insert on storage.objects for insert to authenticated with check (bucket_id='report-files' and public.is_staff());
create policy rp_files_staff_update on storage.objects for update to authenticated using (bucket_id='report-files' and public.is_staff());
create policy rp_files_staff_delete on storage.objects for delete to authenticated using (bucket_id='report-files' and public.is_staff());
