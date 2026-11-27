create table if not exists public.films (id bigint generated always as identity primary key, title text not null, arabic_title text, release_year integer, country text, director text, genre text, synopsis text, letterboxd numeric check(letterboxd between 0 and 5), imdb numeric check(imdb between 0 and 10), rt_critics numeric check(rt_critics between 0 and 100));
alter table public.films enable row level security;
create policy "Public film reads" on public.films for select to anon, authenticated using (true);
create table if not exists public.watchlists (user_id uuid references auth.users(id) on delete cascade, film_id bigint references public.films(id) on delete cascade, personal_rank integer check(personal_rank > 0), primary key(user_id,film_id));
alter table public.watchlists enable row level security;
create policy "Own watchlist" on public.watchlists for all to authenticated using (auth.uid()=user_id) with check(auth.uid()=user_id);
