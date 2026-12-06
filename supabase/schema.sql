-- -- =====================================================
-- -- CraveLane: Complete Supabase PostgreSQL Schema
-- -- Run this script once in Supabase Dashboard > SQL Editor
-- -- =====================================================

-- -- 1. Auth Profiles & Login Tracking (matches supabase-integration.js)
-- create table if not exists public.profiles (
--   id uuid primary key references auth.users (id) on delete cascade,
--   email text,
--   full_name text,
--   phone text,
--   role text not null default 'customer' check (role in ('customer', 'owner', 'admin')),
--   last_login_at timestamptz,
--   login_count integer not null default 0,
--   created_at timestamptz not null default now()
-- );

-- create table if not exists public.login_events (
--   id bigint generated always as identity primary key,
--   user_id uuid references auth.users (id) on delete cascade,
--   email text,
--   role text,
--   user_agent text,
--   logged_in_at timestamptz not null default now()
-- );

-- create or replace view public.logged_in_profiles as
-- select id, email, full_name, phone, role, last_login_at, login_count
-- from public.profiles
-- where login_count > 0
-- order by last_login_at desc;

-- create or replace function public.handle_new_user()
-- returns trigger
-- language plpgsql
-- security definer
-- set search_path = public
-- as $$
-- declare
--   v_role text;
-- begin
--   v_role := coalesce(new.raw_user_meta_data ->> 'role', 'customer');
--   if v_role not in ('customer', 'owner', 'admin') then
--     v_role := 'customer';
--   end if;

--   insert into public.profiles (id, email, full_name, phone, role)
--   values (
--     new.id,
--     new.email,
--     coalesce(new.raw_user_meta_data ->> 'full_name', ''),
--     coalesce(new.raw_user_meta_data ->> 'phone', ''),
--     v_role
--   )
--   on conflict (id) do update
--     set email = excluded.email,
--         full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
--         phone = coalesce(nullif(excluded.phone, ''), public.profiles.phone),
--         role = coalesce(nullif(excluded.role, ''), public.profiles.role);
--   return new;
-- end;
-- $$;

-- drop trigger if exists on_auth_user_created on auth.users;
-- create trigger on_auth_user_created
--   after insert on auth.users
--   for each row execute function public.handle_new_user();

-- create or replace function public.record_login(p_user_agent text default '')
-- returns void
-- language plpgsql
-- security definer
-- set search_path = public
-- as $$
-- declare
--   v_uid uuid := auth.uid();
--   v_email text;
--   v_role text;
-- begin
--   if v_uid is null then
--     return;
--   end if;

--   select email, role into v_email, v_role
--   from public.profiles
--   where id = v_uid;

--   update public.profiles
--   set last_login_at = now(),
--       login_count = coalesce(login_count, 0) + 1
--   where id = v_uid;

--   insert into public.login_events (user_id, email, role, user_agent)
--   values (
--     v_uid,
--     v_email,
--     coalesce(v_role, 'customer'),
--     left(coalesce(p_user_agent, ''), 500)
--   );
-- end;
-- $$;

-- -- 2. Food Delivery Portal Tables
-- create table if not exists public.app_users (
--   id text primary key,
--   login_id text unique not null,
--   pw_hash text not null,
--   role text not null check (role in ('CUSTOMER', 'OWNER', 'ADMIN')),
--   name text not null,
--   email text not null,
--   phone text not null,
--   address text,
--   active boolean not null default true,
--   restaurant_id text,
--   last_login_at text,
--   login_count integer not null default 0,
--   created_at timestamptz not null default now()
-- );

-- create table if not exists public.restaurants (
--   id text primary key,
--   owner_id text not null references public.app_users (id) on delete cascade,
--   name text not null,
--   cuisine text not null,
--   city text not null default 'Bengaluru',
--   area text not null,
--   delivery_time_mins integer not null check (delivery_time_mins > 0),
--   rating numeric(2,1) not null default 4.5,
--   min_order integer not null default 149 check (min_order >= 0),
--   delivery_fee integer not null default 35 check (delivery_fee >= 0),
--   is_open boolean not null default true,
--   banner_url text,
--   description text not null,
--   created_at timestamptz not null default now()
-- );

-- create table if not exists public.menu_items (
--   id text primary key,
--   restaurant_id text not null references public.restaurants (id) on delete cascade,
--   name text not null,
--   category text not null,
--   description text not null,
--   price integer not null check (price > 0),
--   is_veg boolean not null default true,
--   is_available boolean not null default true,
--   prep_time_mins integer not null default 15 check (prep_time_mins > 0),
--   spice_level text not null default 'Mild' check (spice_level in ('Mild', 'Medium', 'Hot', 'None')),
--   image_url text,
--   created_at timestamptz not null default now()
-- );

-- create table if not exists public.orders (
--   id text primary key,
--   customer_id text not null references public.app_users (id) on delete cascade,
--   customer_name text not null,
--   customer_phone text not null,
--   delivery_address text not null,
--   restaurant_id text not null references public.restaurants (id) on delete cascade,
--   restaurant_name text not null,
--   items jsonb not null default '[]'::jsonb,
--   subtotal integer not null check (subtotal >= 0),
--   delivery_fee integer not null check (delivery_fee >= 0),
--   tax integer not null check (tax >= 0),
--   total integer not null check (total >= 0),
--   payment_method text not null check (payment_method in ('UPI', 'Card', 'Cash on Delivery')),
--   status text not null check (status in ('Placed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled')),
--   notes text,
--   placed_at text not null,
--   created_at timestamptz not null default now()
-- );

-- create table if not exists public.audit_logs (
--   id text primary key,
--   ts text not null,
--   role text not null,
--   who text not null,
--   act text not null,
--   det text not null,
--   created_at timestamptz not null default now()
-- );

-- -- 3. Row-Level Security
-- alter table public.profiles enable row level security;
-- alter table public.login_events enable row level security;
-- alter table public.app_users enable row level security;
-- alter table public.restaurants enable row level security;
-- alter table public.menu_items enable row level security;
-- alter table public.orders enable row level security;
-- alter table public.audit_logs enable row level security;

-- -- Auth profiles policies
-- drop policy if exists "profiles_select_own_or_admin" on public.profiles;
-- create policy "profiles_select_own_or_admin" on public.profiles
--   for select using (
--     auth.uid() = id
--     or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
--   );

-- drop policy if exists "login_events_select_admin" on public.login_events;
-- create policy "login_events_select_admin" on public.login_events
--   for select using (
--     exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
--   );

-- -- Food delivery portal policies (usable across customer, owner & admin portals)
-- drop policy if exists "app_users_portal_all" on public.app_users;
-- create policy "app_users_portal_all" on public.app_users
--   for all to anon, authenticated using (true) with check (true);

-- drop policy if exists "restaurants_portal_all" on public.restaurants;
-- create policy "restaurants_portal_all" on public.restaurants
--   for all to anon, authenticated using (true) with check (true);

-- drop policy if exists "menu_items_portal_all" on public.menu_items;
-- create policy "menu_items_portal_all" on public.menu_items
--   for all to anon, authenticated using (true) with check (true);

-- drop policy if exists "orders_portal_all" on public.orders;
-- create policy "orders_portal_all" on public.orders
--   for all to anon, authenticated using (true) with check (true);


-- =====================================================
-- CraveLane: Complete Supabase PostgreSQL Schema
-- Run this script once in Supabase Dashboard > SQL Editor
-- =====================================================

-- 1. Auth Profiles & Login Tracking (matches supabase-integration.js)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'owner', 'admin')),
  last_login_at timestamptz,
  login_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.login_events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete cascade,
  email text,
  role text,
  user_agent text,
  logged_in_at timestamptz not null default now()
);

create or replace view public.logged_in_profiles as
select id, email, full_name, phone, role, last_login_at, login_count
from public.profiles
where login_count > 0
order by last_login_at desc;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text;
begin
  v_role := coalesce(new.raw_user_meta_data ->> 'role', 'customer');
  if v_role not in ('customer', 'owner', 'admin') then
    v_role := 'customer';
  end if;

  insert into public.profiles (id, email, full_name, phone, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    v_role
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        phone = coalesce(nullif(excluded.phone, ''), public.profiles.phone),
        role = coalesce(nullif(excluded.role, ''), public.profiles.role);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.record_login(p_user_agent text default '')
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
  v_role text;
begin
  if v_uid is null then
    return;
  end if;

  select email, role into v_email, v_role
  from public.profiles
  where id = v_uid;

  update public.profiles
  set last_login_at = now(),
      login_count = coalesce(login_count, 0) + 1
  where id = v_uid;

  insert into public.login_events (user_id, email, role, user_agent)
  values (
    v_uid,
    v_email,
    coalesce(v_role, 'customer'),
    left(coalesce(p_user_agent, ''), 500)
  );
end;
$$;

-- 2. Food Delivery Portal Tables
create table if not exists public.app_users (
  id text primary key,
  login_id text unique not null,
  pw_hash text not null,
  role text not null check (role in ('CUSTOMER', 'OWNER', 'ADMIN')),
  name text not null,
  email text not null,
  phone text not null,
  address text,
  active boolean not null default true,
  restaurant_id text,
  health_profile jsonb default '{"allergies":[],"dietaryPreferences":[],"healthRestrictions":[],"healthNotes":""}'::jsonb,
  last_login_at text,
  login_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.app_users add column if not exists health_profile jsonb default '{"allergies":[],"dietaryPreferences":[],"healthRestrictions":[],"healthNotes":""}'::jsonb;

create table if not exists public.restaurants (
  id text primary key,
  owner_id text not null references public.app_users (id) on delete cascade,
  name text not null,
  cuisine text not null,
  city text not null default 'Bengaluru',
  area text not null,
  delivery_time_mins integer not null check (delivery_time_mins > 0),
  rating numeric(2,1) not null default 4.5,
  min_order integer not null default 149 check (min_order >= 0),
  delivery_fee integer not null default 35 check (delivery_fee >= 0),
  is_open boolean not null default true,
  banner_url text,
  description text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id text primary key,
  restaurant_id text not null references public.restaurants (id) on delete cascade,
  name text not null,
  category text not null,
  description text not null,
  price integer not null check (price > 0),
  is_veg boolean not null default true,
  is_available boolean not null default true,
  prep_time_mins integer not null default 15 check (prep_time_mins > 0),
  spice_level text not null default 'Mild' check (spice_level in ('Mild', 'Medium', 'Hot', 'None')),
  image_url text,
  allergens jsonb not null default '[]'::jsonb,
  dietary_tags jsonb not null default '[]'::jsonb,
  health_tags jsonb not null default '[]'::jsonb,
  calories integer,
  created_at timestamptz not null default now()
);

alter table public.menu_items add column if not exists allergens jsonb not null default '[]'::jsonb;
alter table public.menu_items add column if not exists dietary_tags jsonb not null default '[]'::jsonb;
alter table public.menu_items add column if not exists health_tags jsonb not null default '[]'::jsonb;
alter table public.menu_items add column if not exists calories integer;

create table if not exists public.orders (
  id text primary key,
  customer_id text not null references public.app_users (id) on delete cascade,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  restaurant_id text not null references public.restaurants (id) on delete cascade,
  restaurant_name text not null,
  items jsonb not null default '[]'::jsonb,
  subtotal integer not null check (subtotal >= 0),
  delivery_fee integer not null check (delivery_fee >= 0),
  tax integer not null check (tax >= 0),
  total integer not null check (total >= 0),
  payment_method text not null check (payment_method in ('UPI', 'Card', 'Cash on Delivery')),
  status text not null check (status in ('Placed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled')),
  notes text,
  placed_at text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id text primary key,
  ts text not null,
  role text not null,
  who text not null,
  act text not null,
  det text not null,
  created_at timestamptz not null default now()
);

-- 3. Row-Level Security
alter table public.profiles enable row level security;
alter table public.login_events enable row level security;
alter table public.app_users enable row level security;
alter table public.restaurants enable row level security;
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.audit_logs enable row level security;

-- Auth profiles policies
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (
    auth.uid() = id
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "login_events_select_admin" on public.login_events;
create policy "login_events_select_admin" on public.login_events
  for select using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Food delivery portal policies (usable across customer, owner & admin portals)
drop policy if exists "app_users_portal_all" on public.app_users;
create policy "app_users_portal_all" on public.app_users
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "restaurants_portal_all" on public.restaurants;
create policy "restaurants_portal_all" on public.restaurants
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "menu_items_portal_all" on public.menu_items;
create policy "menu_items_portal_all" on public.menu_items
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "orders_portal_all" on public.orders;
create policy "orders_portal_all" on public.orders
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "audit_logs_portal_all" on public.audit_logs;
create policy "audit_logs_portal_all" on public.audit_logs
  for all to anon, authenticated using (true) with check (true);


-- drop policy if exists "audit_logs_portal_all" on public.audit_logs;
-- create policy "audit_logs_portal_all" on public.audit_logs
--   for all to anon, authenticated using (true) with check (true);
