revoke all on public.profiles, public.quote_requests, public.orders from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (name, phone, company) on public.profiles to authenticated;

grant insert (user_id, company, name, phone, product, quantity, note) on public.quote_requests to anon, authenticated;
grant select on public.quote_requests to authenticated;

grant select on public.orders to authenticated;
