create table public.regional_sea_publications (
  product_id uuid primary key references public.products(id) on delete cascade,
  sku text not null unique check (sku ~ '^[A-Z0-9][A-Z0-9-]{0,39}$'),
  revision text not null check (revision ~ '^[0-9a-f]{64}$'),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  published_by uuid not null
);

alter table public.regional_sea_publications enable row level security;
revoke all on table public.regional_sea_publications from anon, authenticated, public, service_role;
grant select, insert, update on table public.regional_sea_publications to service_role;
