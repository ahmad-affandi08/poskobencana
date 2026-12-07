-- PoskoBencana: skema awal, RLS, dan fungsi

create type peran as enum ('admin', 'petugas', 'donatur');

create table profil (
  id uuid primary key references auth.users on delete cascade,
  nama text not null,
  peran peran not null default 'donatur',
  posko_id uuid,
  dibuat timestamptz not null default now()
);

create table posko (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  alamat text not null,
  lat double precision not null,
  lng double precision not null,
  kapasitas int not null check (kapasitas > 0),
  status text not null default 'buka' check (status in ('buka', 'penuh', 'tutup')),
  kontak text,
  dibuat timestamptz not null default now()
);
alter table profil add foreign key (posko_id) references posko on delete set null;

create table pengungsi (
  id uuid primary key default gen_random_uuid(),
  posko_id uuid not null references posko on delete cascade,
  nama text not null,
  umur int not null check (umur between 0 and 120),
  jenis_kelamin text not null check (jenis_kelamin in ('L', 'P')),
  kebutuhan_khusus text[] not null default '{}',
  masuk_pada timestamptz not null default now(),
  keluar_pada timestamptz
);
create index on pengungsi (posko_id) where keluar_pada is null;
create index on pengungsi (lower(nama));

create table barang (
  id uuid primary key default gen_random_uuid(),
  posko_id uuid not null references posko on delete cascade,
  nama text not null,
  satuan text not null,
  stok_minimum int not null default 0 check (stok_minimum >= 0)
);
create unique index on barang (posko_id, lower(nama));

create table transaksi_stok (
  id uuid primary key default gen_random_uuid(),
  barang_id uuid not null references barang on delete cascade,
  jenis text not null check (jenis in ('masuk', 'keluar')),
  jumlah int not null check (jumlah > 0),
  catatan text,
  oleh uuid references profil on delete set null,
  dibuat timestamptz not null default now()
);
create index on transaksi_stok (barang_id);

create table kebutuhan (
  id uuid primary key default gen_random_uuid(),
  posko_id uuid not null references posko on delete cascade,
  nama_barang text not null,
  satuan text not null,
  jumlah_dibutuhkan int not null check (jumlah_dibutuhkan > 0),
  jumlah_terpenuhi int not null default 0 check (jumlah_terpenuhi >= 0),
  urgensi text not null default 'sedang' check (urgensi in ('rendah', 'sedang', 'tinggi'))
);
create index on kebutuhan (posko_id);

create table donasi (
  id uuid primary key default gen_random_uuid(),
  kebutuhan_id uuid not null references kebutuhan on delete cascade,
  donatur_id uuid not null references profil on delete cascade,
  jumlah int not null check (jumlah > 0),
  estimasi_kirim date,
  status text not null default 'menunggu' check (status in ('menunggu', 'diterima')),
  dibuat timestamptz not null default now()
);
create index on donasi (donatur_id);
create index on donasi (kebutuhan_id);

-- Profil otomatis saat pengguna mendaftar (peran selalu donatur)
create function buat_profil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profil (id, nama)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nama', split_part(new.email, '@', 1)));
  return new;
end $$;
create trigger setelah_daftar after insert on auth.users
  for each row execute function buat_profil();

-- Pembantu RLS (security definer agar tidak rekursif pada tabel profil)
create function peran_saya() returns peran
language sql stable security definer set search_path = public as $$
  select peran from profil where id = auth.uid()
$$;

create function bisa_kelola(p uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from profil
    where id = auth.uid() and (peran = 'admin' or (peran = 'petugas' and posko_id = p))
  )
$$;

-- RLS
alter table profil enable row level security;
alter table posko enable row level security;
alter table pengungsi enable row level security;
alter table barang enable row level security;
alter table transaksi_stok enable row level security;
alter table kebutuhan enable row level security;
alter table donasi enable row level security;

create policy profil_baca on profil for select using (id = auth.uid() or peran_saya() = 'admin');
create policy profil_ubah_admin on profil for update using (peran_saya() = 'admin');

create policy posko_baca on posko for select using (true);
create policy posko_tulis on posko for all using (peran_saya() = 'admin') with check (peran_saya() = 'admin');

create policy pengungsi_kelola on pengungsi for all
  using (bisa_kelola(posko_id)) with check (bisa_kelola(posko_id));

create policy barang_kelola on barang for all
  using (bisa_kelola(posko_id)) with check (bisa_kelola(posko_id));

create policy transaksi_baca on transaksi_stok for select
  using (exists (select 1 from barang b where b.id = barang_id and bisa_kelola(b.posko_id)));
create policy transaksi_tambah on transaksi_stok for insert
  with check (oleh = auth.uid() and exists (select 1 from barang b where b.id = barang_id and bisa_kelola(b.posko_id)));

create policy kebutuhan_baca on kebutuhan for select using (true);
create policy kebutuhan_kelola on kebutuhan for all
  using (bisa_kelola(posko_id)) with check (bisa_kelola(posko_id));

create policy donasi_baca on donasi for select
  using (donatur_id = auth.uid() or exists (select 1 from kebutuhan k where k.id = kebutuhan_id and bisa_kelola(k.posko_id)));
create policy donasi_tambah on donasi for insert
  with check (donatur_id = auth.uid() and status = 'menunggu');

-- Tampilan publik: ringkasan posko + jumlah penghuni (hanya angka, tanpa data pribadi)
create view posko_publik as
  select p.*, (select count(*) from pengungsi x where x.posko_id = p.id and x.keluar_pada is null)::int as terisi
  from posko p;

-- Stok dihitung dari transaksi, mengikuti RLS pemanggil
create view stok_barang with (security_invoker = true) as
  select b.*, coalesce(sum(case t.jenis when 'masuk' then t.jumlah else -t.jumlah end), 0)::int as stok
  from barang b left join transaksi_stok t on t.barang_id = b.id
  group by b.id;

-- Pencarian keluarga (publik): hanya nama, posko, dan status
create function cari_pengungsi(kata text)
returns table (nama text, posko_id uuid, posko_nama text, aktif boolean)
language sql stable security definer set search_path = public as $$
  select g.nama, g.posko_id, p.nama, g.keluar_pada is null
  from pengungsi g join posko p on p.id = g.posko_id
  where length(trim(kata)) >= 3 and g.nama ilike '%' || trim(kata) || '%'
  order by g.nama limit 20
$$;

-- Petugas mengonfirmasi donasi: stok masuk + kebutuhan terpenuhi, atomik
create function konfirmasi_donasi(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare
  d donasi; k kebutuhan; b uuid;
begin
  select * into d from donasi where id = p_id and status = 'menunggu' for update;
  if not found then raise exception 'Donasi tidak ditemukan atau sudah dikonfirmasi'; end if;
  select * into k from kebutuhan where id = d.kebutuhan_id;
  if not bisa_kelola(k.posko_id) then raise exception 'Tidak berwenang'; end if;

  insert into barang (posko_id, nama, satuan) values (k.posko_id, k.nama_barang, k.satuan)
  on conflict (posko_id, lower(nama)) do nothing;
  select id into b from barang where posko_id = k.posko_id and lower(nama) = lower(k.nama_barang);

  insert into transaksi_stok (barang_id, jenis, jumlah, catatan, oleh)
  values (b, 'masuk', d.jumlah, 'Donasi dikonfirmasi', auth.uid());
  update kebutuhan set jumlah_terpenuhi = jumlah_terpenuhi + d.jumlah where id = k.id;
  update donasi set status = 'diterima' where id = d.id;
end $$;

-- Hak akses: tabel hanya untuk pengguna login (RLS tetap berlaku); publik hanya view/fungsi aman
revoke all on all tables in schema public from anon, authenticated;
grant select on posko, kebutuhan, posko_publik to anon, authenticated;
grant select, insert, update, delete on pengungsi, barang, posko, kebutuhan to authenticated;
grant select, insert on transaksi_stok, donasi to authenticated;
grant select, update on profil to authenticated;
grant select on stok_barang to authenticated;
revoke execute on all functions in schema public from public, anon;
grant execute on function cari_pengungsi(text) to anon, authenticated;
grant execute on function peran_saya(), bisa_kelola(uuid), konfirmasi_donasi(uuid) to authenticated;
