-- /ask 회사 정보 설문 (v71ex §7). 추가 전용. 서버(service_role)만 접근 — RLS 켜고 정책 0개.
create table if not exists public.ask_company_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_email text not null unique,
  auth_user_id uuid,
  company_name text not null,
  answers jsonb not null,
  survey_version text not null default 'v1',
  consent_version text not null,
  consented_at timestamptz not null,
  age_confirmed boolean not null,
  required_done_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.ask_company_profiles enable row level security;
revoke all on public.ask_company_profiles from anon, authenticated;
