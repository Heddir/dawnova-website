-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Adds what each waitlist sign-up sells (to pick the founding 100 evenly across
-- business types) and when they signed up. Safe to run more than once.
alter table public.waitlist
  add column if not exists business_type text
  check (business_type is null or business_type in ('shop','food','digital','provisions','services','stays','other'));
alter table public.waitlist
  add column if not exists created_at timestamptz not null default now();
