-- Footer newsletter signup. Insert-only for anon, same privacy model as
-- inquiries: submissions aren't readable through the anon key.

create table subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

alter table subscribers enable row level security;

create policy "Public insert access" on subscribers for insert with check (true);
