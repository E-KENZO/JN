-- JN STORE starter schema for Supabase
-- Run this in Supabase SQL Editor.
create table if not exists public.games (
  id text primary key,
  name text not null,
  image text not null default '',
  active boolean not null default true,
  overlay text not null default 'មិនទាន់មានគណនី'
);
create table if not exists public.accounts (
  id text primary key,
  game_id text references public.games(id) on delete cascade,
  title_kh text not null default '',
  title_en text not null default '',
  desc_kh text not null default '',
  desc_en text not null default '',
  price text not null default '',
  image_url text not null default '',
  active boolean not null default true
);
create table if not exists public.site_images (
  key text primary key,
  url text not null
);

alter table public.games enable row level security;
alter table public.accounts enable row level security;
alter table public.site_images enable row level security;

-- Public visitors can read visible catalog and images.
create policy "Public can read games" on public.games for select using (true);
create policy "Public can read active accounts" on public.accounts for select using (active = true);
create policy "Public can read site images" on public.site_images for select using (true);

-- Admin users must be added to this table after creating their Auth account.
create table if not exists public.store_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.store_admins enable row level security;
create policy "Admins can read own admin row" on public.store_admins
for select using (auth.uid() = user_id);

-- Admin-only write policies. Authenticated user must exist in store_admins.
create policy "Admins manage games" on public.games for all
using (exists(select 1 from public.store_admins a where a.user_id = auth.uid()))
with check (exists(select 1 from public.store_admins a where a.user_id = auth.uid()));
create policy "Admins manage accounts" on public.accounts for all
using (exists(select 1 from public.store_admins a where a.user_id = auth.uid()))
with check (exists(select 1 from public.store_admins a where a.user_id = auth.uid()));
create policy "Admins manage site images" on public.site_images for all
using (exists(select 1 from public.store_admins a where a.user_id = auth.uid()))
with check (exists(select 1 from public.store_admins a where a.user_id = auth.uid()));

-- Create a Storage bucket named jn-store-images and set it to PUBLIC.
-- Add storage policies allowing authenticated admins (store_admins) to upload/update/delete.
