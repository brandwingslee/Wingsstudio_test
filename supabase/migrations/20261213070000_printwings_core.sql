-- Profiles: one row per signed-up user
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  phone text,
  company text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "profiles: read own" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles: update own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', ''));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Quote requests: anyone may send one; signed-in users see their own
create table public.quote_requests (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete set null default auth.uid(),
  company text check (char_length(company) <= 100),
  name text not null check (char_length(name) between 1 and 50),
  phone text not null check (phone ~ '^0\d{1,2}-?\d{3,4}-?\d{4}$'),
  product text not null check (char_length(product) between 1 and 50),
  quantity integer not null check (quantity between 1 and 10000000),
  note text check (char_length(note) <= 2000),
  status text not null default 'received' check (status in ('received', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);
create index quote_requests_user_id_idx on public.quote_requests (user_id);
alter table public.quote_requests enable row level security;
create policy "quotes: anyone can send" on public.quote_requests for insert to anon, authenticated
  with check (status = 'received' and (user_id is null or user_id = (select auth.uid())));
create policy "quotes: read own" on public.quote_requests for select to authenticated using (user_id = (select auth.uid()));

-- Orders: created only through place_card_order so the price is set by the server
create table public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  product text not null,
  stock text not null,
  finish text not null,
  quantity integer not null,
  amount integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'printing', 'shipped', 'cancelled')),
  created_at timestamptz not null default now()
);
create index orders_user_id_idx on public.orders (user_id);
alter table public.orders enable row level security;
create policy "orders: read own" on public.orders for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.place_card_order(p_stock text, p_finish text, p_quantity integer)
returns public.orders language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_stock_add integer;
  v_finish_add integer;
  v_per100 numeric;
  v_extra numeric;
  v_amount integer;
  v_row public.orders;
begin
  if v_uid is null then raise exception '로그인이 필요해요' using errcode = '28000'; end if;
  v_stock_add := case p_stock when 'snow' then 0 when 'vanuvo' then 3200 when 'kraft' then 2400 end;
  v_finish_add := case p_finish when 'none' then 0 when 'foil' then 9000 when 'emboss' then 7000 end;
  if v_stock_add is null or v_finish_add is null or p_quantity not in (100, 200, 500, 1000) then
    raise exception '주문할 수 없는 사양이에요' using errcode = '22023';
  end if;
  v_per100 := 4900 + v_stock_add;
  v_extra := greatest(0, p_quantity / 100.0 - 1);
  v_amount := round((v_per100 + v_per100 * 0.45 * v_extra
              + case when v_finish_add > 0 then v_finish_add + v_finish_add * 0.2 * v_extra else 0 end) / 100) * 100;
  insert into public.orders (user_id, product, stock, finish, quantity, amount)
  values (v_uid, '명함', p_stock, p_finish, p_quantity, v_amount)
  returning * into v_row;
  return v_row;
end $$;
revoke execute on function public.place_card_order(text, text, integer) from public, anon;
grant execute on function public.place_card_order(text, text, integer) to authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
