begin;
create table if not exists public.favorite_personalities (
 user_id uuid not null references auth.users(id) on delete cascade,
 personality_key text not null check (personality_key in ('Omar Sharif', 'Faten Hamama', 'Hiam Abbass', 'Youssef Chahine', 'Nadine Labaki', 'Haifaa al-Mansour', 'Kaouther Ben Hania', 'Nabil Ayouch', 'Dora Bouchoucha', 'Mohamed Hefzy', 'Ramses Marzouk', 'Tarek Ben Abdallah', 'Sofian El Fani')),
 primary key(user_id,personality_key)
);
alter table public.favorite_personalities enable row level security;
revoke all on public.favorite_personalities from anon, authenticated;
grant select, insert, delete on public.favorite_personalities to authenticated;
drop policy if exists favorites_read on public.favorite_personalities;
create policy favorites_read on public.favorite_personalities for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists favorites_add on public.favorite_personalities;
create policy favorites_add on public.favorite_personalities for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists favorites_remove on public.favorite_personalities;
create policy favorites_remove on public.favorite_personalities for delete to authenticated using ((select auth.uid())=user_id);
create or replace function public.personality_favorite_counts()
returns table(personality_key text, favorite_count bigint)
language sql stable security definer set search_path = ''
as $$ select f.personality_key, count(*) from public.favorite_personalities f group by f.personality_key $$;
revoke all on function public.personality_favorite_counts() from public;
grant execute on function public.personality_favorite_counts() to anon, authenticated;
commit;
