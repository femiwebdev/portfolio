-- Run once in the Supabase SQL editor.
--
-- Security model: the table has Row Level Security ON with NO policies, and the
-- anon/authenticated roles have no grants. The only thing that can read or write
-- it is the server-side service-role key used by app/api/views/route.ts.
-- (The previous version left RLS off, so anyone holding the public anon key could
-- update or delete the counter straight through the REST API.)

create table if not exists public.site_counters (
  key text primary key check (char_length(key) <= 64),
  value bigint not null default 0,
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.site_counters enable row level security;
revoke all on table public.site_counters from anon, authenticated;

create or replace function public.increment_site_counter(counter_key text)
returns bigint
language sql
security definer
set search_path = public
as $$
  insert into public.site_counters(key, value)
  values (counter_key, 1)
  on conflict (key)
  do update set
    value = public.site_counters.value + 1,
    updated_at = timezone('utc', now())
  returning value;
$$;

-- Functions are executable by PUBLIC by default; lock it to the server key only.
revoke execute on function public.increment_site_counter(text) from public, anon, authenticated;
grant execute on function public.increment_site_counter(text) to service_role;
