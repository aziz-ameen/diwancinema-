-- 1930s catalogue batch. Basic identity only; no invented ratings, links or rights claims.
begin;
insert into public.films(slug,title_en,title_ar,release_year,original_language,film_type,is_published)
select slug,title_en,title_ar,release_year,'Arabic','Feature',true from (values
('sons-of-the-aristocracy','Sons of the Aristocracy','أولاد الذوات',1932),
('song-of-the-heart','The Song of the Heart','أنشودة الفؤاد',1932),
('white-rose','The White Rose','الوردة البيضاء',1933),
('the-marriage-1933','The Marriage','الزواج',1933),
('atone-for-your-sin','Atone for Your Sin','كفري عن خطيئتك',1933),
('enchanting-eyes','Enchanting Eyes','عيون ساحرة',1933),
('the-accusation-1933','The Accusation','الاتهام',1933),
('widad','Widad','وداد',1936),
('salama-is-fine','Salama Is Fine','سلامة في خير',1937),
('lasheen','Lasheen','لاشين',1938),
('the-will','The Will','العزيمة',1939)
) as v(slug,title_en,title_ar,release_year)
on conflict (slug) do nothing;
insert into public.film_countries(film_id,country_id)
select f.id,c.id from public.films f cross join public.countries c
where c.name_en='Egypt' and f.slug in ('sons-of-the-aristocracy','song-of-the-heart','white-rose','the-marriage-1933','atone-for-your-sin','enchanting-eyes','the-accusation-1933','widad','salama-is-fine','lasheen','the-will')
on conflict do nothing;
commit;
