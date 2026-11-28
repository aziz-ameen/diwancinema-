-- Run after the previously installed database schema. No ratings or images included.
begin;
insert into public.films (slug,title_en,title_ar,release_year,synopsis,is_published) values
('wadjda','Wadjda','وجدة',2012,'A young girl dreams of owning a bicycle.',true),
('theeb','Theeb','ذيب',2014,'A young Bedouin boy faces a changing world.',true),
('the-night-of-counting-the-years','The Night of Counting the Years','المومياء',1969,'A family confronts the fate of ancient treasures.',true),
('the-man-who-sold-his-skin','The Man Who Sold His Skin','الرجل الذي باع ظهره',2020,'A refugee encounters the international art world.',true)
on conflict (slug) do nothing;
insert into public.film_countries (film_id,country_id) select f.id,c.id from (values ('wadjda','SA'),('theeb','JO'),('the-night-of-counting-the-years','EG'),('the-man-who-sold-his-skin','TN')) v(slug,code) join public.films f on f.slug=v.slug join public.countries c on c.code=v.code on conflict do nothing;
insert into public.people (slug,name_en) values ('haifaa-al-mansour','Haifaa al-Mansour'),('naji-abu-nowar','Naji Abu Nowar'),('shadi-abdel-salam','Shadi Abdel Salam'),('kaouther-ben-hania','Kaouther Ben Hania') on conflict (slug) do nothing;
insert into public.film_credits (film_id,person_id,role) select f.id,p.id,'Director' from (values ('wadjda','haifaa-al-mansour'),('theeb','naji-abu-nowar'),('the-night-of-counting-the-years','shadi-abdel-salam'),('the-man-who-sold-his-skin','kaouther-ben-hania')) v(film,person) join public.films f on f.slug=v.film join public.people p on p.slug=v.person on conflict do nothing;
insert into public.film_genres (film_id,genre_id) select f.id,g.id from (values ('wadjda','Drama'),('theeb','Adventure'),('the-night-of-counting-the-years','Drama'),('the-man-who-sold-his-skin','Drama')) v(slug,genre) join public.films f on f.slug=v.slug join public.genres g on g.name_en=v.genre on conflict do nothing;
commit;
