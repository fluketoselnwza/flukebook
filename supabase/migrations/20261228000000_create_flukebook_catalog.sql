begin;

create table public.flukebook_books (
  id text primary key,
  title text not null,
  author text not null,
  category text not null,
  price integer not null check (price >= 0),
  rating text not null,
  color text not null,
  accent text not null,
  cover text not null,
  subtitle text not null,
  display_order integer not null default 0,
  published boolean not null default false
);

alter table public.flukebook_books enable row level security;

revoke all on table public.flukebook_books from public, anon, authenticated;
grant select on table public.flukebook_books to anon, authenticated;

create policy "Published books are readable"
  on public.flukebook_books
  for select
  to anon, authenticated
  using (published);

insert into public.flukebook_books
  (id, title, author, category, price, rating, color, accent, cover, subtitle, display_order, published)
values
  ('the-art-of-slow-living', 'The Art of Slow Living', 'Helena Woods', 'พัฒนาตนเอง', 249, '4.9', '#d4c9b1', '#30463b', 'slow', 'ศิลปะแห่งการใช้ชีวิตให้ช้าลง', 1, true),
  ('midnight-library', 'The Midnight Library', 'Matt Haig', 'วรรณกรรม', 329, '4.8', '#182f46', '#ead1a1', 'night', 'ห้องสมุดเที่ยงคืน', 2, true),
  ('little-things', 'The Little Things', 'Hiroko Nakamura', 'ไลฟ์สไตล์', 199, '4.9', '#e9b59d', '#763f35', 'flower', 'ความสุขเล็ก ๆ ระหว่างทาง', 3, true),
  ('forest-of-stories', 'A Forest of Stories', 'Oliver James', 'วรรณกรรม', 289, '4.7', '#4b5d45', '#e1d3ab', 'forest', 'ในป่าที่เรื่องราวเติบโต', 4, true),
  ('creative-mind', 'The Creative Mind', 'David Miller', 'ธุรกิจ', 259, '4.8', '#dcb84e', '#253c36', 'abstract', 'ปลุกความคิดสร้างสรรค์ในตัวคุณ', 5, true),
  ('beyond-the-horizon', 'Beyond the Horizon', 'Sarah Mitchell', 'ท่องเที่ยว', 299, '4.9', '#b8c8cc', '#23423c', 'sea', 'ออกเดินทางเพื่อพบตัวเอง', 6, true);

commit;
