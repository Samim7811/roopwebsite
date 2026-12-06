create extension if not exists pgcrypto;
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 email text not null,
 phone text,
 zip_code text,
 service text,
 roof_size integer,
 message text,
 status text not null default 'new' check (status in ('new','contacted','inspection_scheduled','quoted','won','lost')),
 created_at timestamptz not null default now()
);
create index if not exists leads_created_at_idx on public.leads(created_at desc);
alter table public.leads enable row level security;
-- Do not add public insert/select policies. The API writes with the server-only service role key.