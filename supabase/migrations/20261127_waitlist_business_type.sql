-- Adds what each waitlist sign-up sells, so the founding 100 can be chosen
-- evenly across business types. Safe to run more than once.
alter table public.waitlist
  add column if not exists business_type text
  check (business_type is null or business_type in ('shop','food','digital','provisions','services','stays','other'));
