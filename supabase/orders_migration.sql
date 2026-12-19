-- JN STORE order numbering + Telegram handoff
-- Run this ONCE in Supabase SQL Editor. Does not change existing accounts or admin login.
create table if not exists public.store_orders (
  order_no bigint generated always as identity primary key,
  order_code text unique,
  account_id text not null,
  account_title text not null,
  game_name text not null,
  price text not null default '',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.store_orders enable row level security;
-- Do not add public INSERT/SELECT policies. Orders are created through the function below.

create or replace function public.create_jn_order(p_account_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_account public.accounts%rowtype;
  v_game_name text;
  v_order_no bigint;
  v_order_code text;
begin
  select a.* into v_account
  from public.accounts a
  join public.games g on g.id = a.game_id
  where a.id = p_account_id and a.active = true and g.active = true;

  if not found then
    raise exception 'This account is not available for purchase';
  end if;

  select g.name into v_game_name
  from public.games g
  where g.id = v_account.game_id;

  insert into public.store_orders(account_id, account_title, game_name, price)
  values (v_account.id, coalesce(nullif(v_account.title_kh,''), v_account.title_en), v_game_name, coalesce(v_account.price,''))
  returning order_no into v_order_no;

  v_order_code := 'JN-' || to_char(now() at time zone 'Asia/Phnom_Penh','YYYYMMDD') || '-' || lpad(v_order_no::text, 6, '0');
  update public.store_orders set order_code = v_order_code where order_no = v_order_no;

  return jsonb_build_object(
    'order_no', v_order_no,
    'order_code', v_order_code,
    'account_id', v_account.id,
    'account_title', coalesce(nullif(v_account.title_kh,''), v_account.title_en),
    'game_name', v_game_name,
    'price', coalesce(v_account.price,''),
    'status', 'pending'
  );
end;
$$;

revoke all on function public.create_jn_order(text) from public;
grant execute on function public.create_jn_order(text) to anon, authenticated;
