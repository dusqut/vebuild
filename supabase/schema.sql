-- VeBuild Lead Management Schema (Supabase / PostgreSQL)
-- Run this once in your Supabase SQL Editor when enabling persistent cloud storage.

create table if not exists public.leads (
  id uuid primary key,
  reference_code text not null unique,
  full_name text not null,
  business_name text not null,
  email text not null,
  phone text not null,
  country text not null,
  service_division text not null,
  specific_package text,
  budget_range text not null,
  project_description text not null,
  preferred_contact_method text not null,
  source_page text not null default '/get-a-quote',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'New' check (
    status in ('New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost')
  ),
  internal_notes text not null default '',
  follow_up_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_service_division_idx on public.leads (service_division);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Protect table with Row Level Security: only server-side service role key can read/write.
alter table public.leads enable row level security;
