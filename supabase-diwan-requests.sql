begin;
create table if not exists public.diwan_requestable_films (film_key text primary key);
alter table public.diwan_requestable_films enable row level security;
revoke all on public.diwan_requestable_films from anon, authenticated;
create table if not exists public.diwan_film_requests (user_id uuid not null references auth.users(id) on delete cascade, film_key text not null references public.diwan_requestable_films(film_key) on delete cascade, primary key(user_id,film_key));
alter table public.diwan_film_requests enable row level security;
revoke all on public.diwan_film_requests from anon, authenticated;
grant select,insert,delete on public.diwan_film_requests to authenticated;
drop policy if exists requests_read on public.diwan_film_requests;
create policy requests_read on public.diwan_film_requests for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists requests_add on public.diwan_film_requests;
create policy requests_add on public.diwan_film_requests for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists requests_remove on public.diwan_film_requests;
create policy requests_remove on public.diwan_film_requests for delete to authenticated using ((select auth.uid())=user_id);
create or replace function public.diwan_request_counts() returns table(film_key text,request_count bigint) language sql stable security definer set search_path='' as $$ select r.film_key,count(*) from public.diwan_film_requests r group by r.film_key $$;
revoke all on function public.diwan_request_counts() from public;
grant execute on function public.diwan_request_counts() to anon,authenticated;
commit;
-- Insert approved film keys matching approvedDiwanFilms IDs before enabling requests.
