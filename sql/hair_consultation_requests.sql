-- Provision only before releasing the consultation feature to production.
create table if not exists public.hair_consultation_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (phone ~ '^\+?[0-9]{9,15}$'),
  preferred_time text not null check (preferred_time in ('any','10-13','13-16','16-19')),
  status text not null default 'pending' check (status in ('pending','contacted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.hair_consultation_requests enable row level security;
revoke all on public.hair_consultation_requests from public, anon, authenticated;
grant select, insert, update on public.hair_consultation_requests to service_role;
create unique index if not exists hair_consultation_one_pending_phone on public.hair_consultation_requests(phone) where status = 'pending';
create index if not exists hair_consultation_created_at on public.hair_consultation_requests(created_at desc);
