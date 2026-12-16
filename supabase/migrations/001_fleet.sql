-- 001_fleet.sql
-- Fleet tables, RLS policies, updated_at trigger, and public storage bucket.
-- Edit rows and upload images from the Supabase dashboard (no public writes).

create extension if not exists pgcrypto;

-- 1. Cars table
create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  make text not null,
  model text not null,
  name text generated always as (make || ' ' || model) stored,
  category text not null check (category in ('hatchback', 'sedan', 'suv', '4x4', 'mpv')),
  daily_rate integer not null default 0, -- INR. 0 means "Rate on WhatsApp"
  seats smallint,                        -- optional, shown only if set
  summary text not null,                 -- one line for lists
  description text,                      -- optional
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_cars_active_sort
  on public.cars (is_active, sort_order, name);

create index if not exists idx_cars_category_active
  on public.cars (category, is_active, sort_order);

-- 2. Car images table
create table if not exists public.car_images (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars (id) on delete cascade,
  path text not null,
  alt text not null,
  sort_order integer not null default 0
);

create index if not exists idx_car_images_car_sort
  on public.car_images (car_id, sort_order);

-- 3. updated_at trigger on cars
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_cars_updated_at on public.cars;
create trigger set_cars_updated_at
  before update on public.cars
  for each row
  execute function public.set_updated_at();

-- 4. Table privileges & Row Level Security (public SELECT on active fleet only; no public writes)
grant usage on schema public to anon, authenticated;

revoke all on table public.cars from anon, authenticated;
revoke all on table public.car_images from anon, authenticated;

grant select on table public.cars to anon, authenticated;
grant select on table public.car_images to anon, authenticated;

alter table public.cars enable row level security;
alter table public.car_images enable row level security;

drop policy if exists "Public read active cars" on public.cars;
create policy "Public read active cars"
  on public.cars
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public read images for active cars" on public.car_images;
create policy "Public read images for active cars"
  on public.car_images
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.cars
      where public.cars.id = public.car_images.car_id
        and public.cars.is_active = true
    )
  );

-- 5. Storage bucket "cars" (public read, dashboard/service-role writes only)
insert into storage.buckets (id, name, public)
values ('cars', 'cars', true)
on conflict (id) do update
  set public = excluded.public;

drop policy if exists "Public read car images bucket" on storage.objects;
create policy "Public read car images bucket"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'cars');
