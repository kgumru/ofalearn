-- Made by scripts/build-backend.mjs from src/content. Safe to run again: it never changes "published".
insert into public.grades (id, name, open) values
  (1, '1-ci sinif', false),
  (2, '2-ci sinif', false),
  (3, '3-cü sinif', true),
  (4, '4-cü sinif', false)
on conflict (id) do update set name = excluded.name, open = excluded.open;

insert into public.subjects (id, name, position) values
  ('azdili', 'Azərbaycan dili', 1),
  ('riyaziyyat', 'Riyaziyyat', 2),
  ('ingilis', 'İngilis dili', 3),
  ('heyat', 'Həyat bilgisi', 4),
  ('tebiet', 'Təbiət', 5),
  ('informatika', 'İnformatika', 6),
  ('mentiq', 'Məntiq', 7)
on conflict (id) do update set name = excluded.name, position = excluded.position;

insert into public.topics (id, grade_id, subject_id, title, position) values
  ('azdili-3-1', 3, 'azdili', 'Nitq hissələri', 1),
  ('riyaziyyat-3-1', 3, 'riyaziyyat', 'Vurma və bölmə', 1),
  ('riyaziyyat-3-2', 3, 'riyaziyyat', 'Həndəsə', 2),
  ('ingilis-3-1', 3, 'ingilis', 'Cümlə qururuq', 1),
  ('ingilis-3-2', 3, 'ingilis', 'Yeni sözlər', 2),
  ('heyat-3-1', 3, 'heyat', 'Sağlamlıq', 1),
  ('heyat-3-2', 3, 'heyat', 'Təhlükəsizlik', 2),
  ('heyat-3-3', 3, 'heyat', 'Cəmiyyət', 3),
  ('tebiet-3-1', 3, 'tebiet', 'Canlılar', 1),
  ('tebiet-3-2', 3, 'tebiet', 'Hava və kosmos', 2),
  ('informatika-3-1', 3, 'informatika', 'Kompüterlə tanışlıq', 1),
  ('informatika-3-2', 3, 'informatika', 'İnternet', 2),
  ('mentiq-3-1', 3, 'mentiq', 'Düşünürük və tapırıq', 1),
  ('mentiq-3-2', 3, 'mentiq', 'Mühakimə', 2)
on conflict (id) do update set title = excluded.title, position = excluded.position;

insert into public.lessons (id, topic_id, title, position) values
  ('az-3-isim', 'azdili-3-1', 'İsim', 1),
  ('az-3-sifet', 'azdili-3-1', 'Sifət', 2),
  ('az-3-feil', 'azdili-3-1', 'Feil', 3),
  ('riy-3-cedvel', 'riyaziyyat-3-1', 'Vurma cədvəli', 1),
  ('riy-3-bolme', 'riyaziyyat-3-1', 'Bölmə', 2),
  ('riy-3-perimetr', 'riyaziyyat-3-2', 'Perimetr', 1),
  ('ing-3-tobe', 'ingilis-3-1', 'am, is, are', 1),
  ('ing-3-yer', 'ingilis-3-1', 'in, on, under', 2),
  ('ing-3-geyim', 'ingilis-3-2', 'Bədən və geyim', 1),
  ('hey-3-beden', 'heyat-3-1', 'Bədənimiz', 1),
  ('hey-3-komek', 'heyat-3-2', 'Təcili yardım nömrələri', 1),
  ('hey-3-veten', 'heyat-3-3', 'Vətənim Azərbaycan', 1),
  ('teb-3-bitki', 'tebiet-3-1', 'Bitki necə yaşayır?', 1),
  ('teb-3-qida', 'tebiet-3-1', 'Qida zənciri', 2),
  ('teb-3-dovran', 'tebiet-3-2', 'Suyun dövranı', 1),
  ('teb-3-gunes', 'tebiet-3-2', 'Günəş, Yer və Ay', 2),
  ('inf-3-hisseler', 'informatika-3-1', 'Kompüterin hissələri', 1),
  ('inf-3-alqoritm', 'informatika-3-1', 'Alqoritm', 2),
  ('inf-3-tehlukesiz', 'informatika-3-2', 'İnternetdə təhlükəsizlik', 1),
  ('men-3-qanun', 'mentiq-3-1', 'Qanunauyğunluq', 1),
  ('men-3-artiq', 'mentiq-3-1', 'Artıq olanı tap', 2),
  ('men-3-dogru', 'mentiq-3-2', 'Doğru, yoxsa yalan?', 1)
on conflict (id) do update set topic_id = excluded.topic_id, title = excluded.title, position = excluded.position;
