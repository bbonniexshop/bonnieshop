-- BONNIE SHOP: run this entire script in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.games (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 slug text unique not null,
 description text default '',
 icon text default '🎮',
 active boolean not null default true,
 sort_order int not null default 0,
 created_at timestamptz not null default now()
);

create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 game_id uuid not null references public.games(id),
 name text not null,
 price numeric(10,2) not null check (price >= 0),
 details text default '',
 active boolean not null default true,
 created_at timestamptz not null default now()
);

create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 order_no text unique not null,
 game_id uuid not null references public.games(id),
 product_id uuid not null references public.products(id),
 product_name text not null,
 amount numeric(10,2) not null check (amount >= 0),
 player_uid text not null,
 player_server text,
 contact text not null,
 customer_note text,
 status text not null default 'pending' check (status in ('pending','paid','processing','completed','cancelled')),
 created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);

alter table public.games enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.admin_users enable row level security;

drop policy if exists "Public can read active games" on public.games;
create policy "Public can read active games" on public.games for select using (active = true or exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins manage games" on public.games;
create policy "Admins manage games" on public.games for all using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products for select using (active = true or exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Guest can create orders" on public.orders;
create policy "Guest can create orders" on public.orders for insert with check (
 status = 'pending' and exists (
  select 1 from public.products p join public.games g on g.id=p.game_id
  where p.id=product_id and p.game_id=orders.game_id and p.active=true and g.active=true
  and p.price=amount and p.name=product_name
 )
);
drop policy if exists "Admins read orders" on public.orders;
create policy "Admins read orders" on public.orders for select using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders" on public.orders for update using (exists (select 1 from public.admin_users a where a.user_id = auth.uid())) with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins read admin list" on public.admin_users;
create policy "Admins read admin list" on public.admin_users for select using (user_id = auth.uid());

insert into public.games(name,slug,description,icon,sort_order) values
 ('Free Fire','free-fire','เพชร Free Fire','🔥',1),
 ('ROV','rov','คูปอง ROV','⚔️',2),
 ('PUBG Mobile','pubg-mobile','UC PUBG Mobile','🎯',3),
 ('Mobile Legends','mobile-legends','เพชร MLBB','🛡️',4)
on conflict (slug) do nothing;

-- Add your own products in Table Editor > products after running this script.
-- Create an admin user in Authentication > Users, then run:
-- insert into public.admin_users(user_id) values ('PASTE_AUTH_USER_UUID_HERE');


-- Secure guest order tracking: requires BOTH order number and contact value.
-- It returns only the fields needed by the tracking page.
create or replace function public.lookup_order(p_order_no text, p_contact text)
returns table (
 order_no text,
 product_name text,
 amount numeric,
 status text,
 created_at timestamptz,
 game_id uuid
)
language sql
security definer
set search_path = public
as $$
 select o.order_no, o.product_name, o.amount, o.status, o.created_at, o.game_id
 from public.orders o
 where o.order_no = p_order_no and o.contact = p_contact
 limit 1;
$$;

revoke all on function public.lookup_order(text,text) from public;
grant execute on function public.lookup_order(text,text) to anon, authenticated;
