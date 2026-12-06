create extension if not exists pgcrypto;
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  zip text,
  details text,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new','contacted','inspection_scheduled','quoted','won','lost')),
  created_at timestamptz not null default now()
);
create index if not exists leads_created_at_idx on public.leads (created_at desc);
alter table public.leads enable row level security;
-- No public table policies: inserts are performed server-side with the service role key.
-- Keep SUPABASE_SERVICE_ROLE_KEY private; never expose it as NEXT_PUBLIC_*.