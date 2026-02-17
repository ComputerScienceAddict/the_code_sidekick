-- The Code Sidekick — Supabase (PostgreSQL) schema
-- Run in Supabase → SQL Editor: paste this file and run.
--
-- When user data is saved:
-- • schedule_preferences: when user submits "Save preferences" on /schedule (POST /api/schedule-preferences)
-- • enrollments: when user clicks "Pay & enroll" and Stripe session is created (POST /api/create-checkout-session)
--

create extension if not exists "uuid-ossp";

-- ─── Courses (optional: use if you want to manage courses in DB instead of lib/courses.ts) ───
create table if not exists public.courses (
  id bigint primary key generated always as identity,
  slug text not null unique,
  title text not null,
  description text not null,
  long_description text not null,
  who_is_it_for jsonb not null default '[]',  -- string[]
  ages text not null,
  level text not null,
  format text not null,
  image text,
  color text not null,
  learning jsonb not null default '[]',        -- string[]
  price integer not null,
  price_note text not null,
  price_tiers jsonb not null default '[]',     -- PriceTier[]
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.courses is 'Course catalog; can mirror lib/courses.ts or be the source of truth.';
comment on column public.courses.price_tiers is 'JSON array of { lessons, price, originalPrice?, label? }.';

-- ─── Schedule preferences ─────────────────────────────────────────────────
-- Written when: user submits "Save preferences" on /schedule (POST /api/schedule-preferences)
create table if not exists public.schedule_preferences (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  slots jsonb not null default '[]',            -- e.g. ["mon-9", "wed-14"]
  created_at timestamptz not null default now()
);

create index if not exists schedule_preferences_created_at on public.schedule_preferences (created_at desc);

comment on table public.schedule_preferences is 'Saved when user submits schedule preferences form (name, email, selected time slots).';

-- ─── Enrollments ───────────────────────────────────────────────────────────
-- Written when: user clicks "Pay & enroll" and Stripe checkout session is created (POST /api/create-checkout-session)
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique,
  customer_name text not null,
  customer_email text not null,
  course_slug text not null,
  course_title text not null,
  lessons integer not null,
  message text,
  preferred_slots text,                        -- comma-separated e.g. "mon-9,wed-14"
  amount_paid_cents integer,
  created_at timestamptz not null default now()
);

create index if not exists enrollments_stripe_session_id on public.enrollments (stripe_session_id);
create index if not exists enrollments_customer_email on public.enrollments (customer_email);
create index if not exists enrollments_created_at on public.enrollments (created_at desc);

comment on table public.enrollments is 'Saved when user clicks Pay & enroll (name, email, course, lesson pack, message, preferred slots).';

-- ─── Row Level Security (RLS) ─────────────────────────────────────────────
-- Drop policies first so this script can be run multiple times without errors.
drop policy if exists "Courses are viewable by everyone" on public.courses;
drop policy if exists "Enrollments insert by service role only" on public.enrollments;
drop policy if exists "Enrollments insert" on public.enrollments;
drop policy if exists "Enrollments select" on public.enrollments;
drop policy if exists "Enrollments select for service role" on public.enrollments;
drop policy if exists "Schedule preferences allow anon insert" on public.schedule_preferences;
drop policy if exists "Schedule preferences no public read" on public.schedule_preferences;

alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.schedule_preferences enable row level security;

create policy "Courses are viewable by everyone"
  on public.courses for select
  using (true);

create policy "Enrollments insert by service role only"
  on public.enrollments for insert
  with check (true);

create policy "Enrollments select"
  on public.enrollments for select
  using (false);

create policy "Schedule preferences allow anon insert"
  on public.schedule_preferences for insert
  with check (true);

create policy "Schedule preferences no public read"
  on public.schedule_preferences for select
  using (false);

-- Optional: trigger to keep courses.updated_at in sync
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists courses_updated_at on public.courses;
create trigger courses_updated_at
  before update on public.courses
  for each row execute function public.set_updated_at();
