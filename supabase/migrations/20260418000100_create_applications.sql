create extension if not exists pgcrypto;

do $$
begin
  if not exists (
    select 1
    from pg_type
    where typname = 'application_status'
  ) then
    create type public.application_status as enum (
      'todo',
      'applied',
      'written_test',
      'interviewing',
      'closed'
    );
  end if;
end
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  job_title text not null,
  deadline date not null,
  status public.application_status not null default 'todo',
  note text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint applications_company_name_not_blank
    check (char_length(btrim(company_name)) > 0),
  constraint applications_job_title_not_blank
    check (char_length(btrim(job_title)) > 0)
);

create index if not exists idx_applications_deadline
  on public.applications (deadline);

create index if not exists idx_applications_status
  on public.applications (status);

create index if not exists idx_applications_created_at
  on public.applications (created_at desc);

drop trigger if exists applications_set_updated_at on public.applications;

create trigger applications_set_updated_at
before update on public.applications
for each row
execute function public.set_updated_at();
