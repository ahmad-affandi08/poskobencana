-- Data contoh (fiktif) untuk demo

insert into posko (id, nama, alamat, lat, lng, kapasitas, status, kontak) values
  ('11111111-1111-1111-1111-111111111111', 'Posko Balai Desa Gemolong', 'Jl. Raya Gemolong No. 1, Sragen', -7.3980, 110.8500, 150, 'buka', '0271-000111'),
  ('22222222-2222-2222-2222-222222222222', 'Posko GOR Sragen', 'Jl. Sukowati, Sragen Kota', -7.4300, 111.0200, 80, 'buka', '0271-000222'),
  ('33333333-3333-3333-3333-333333333333', 'Posko SD Negeri 2 Sumberlawang', 'Sumberlawang, Sragen', -7.3300, 110.9200, 40, 'penuh', '0271-000333');

insert into pengungsi (posko_id, nama, umur, jenis_kelamin, kebutuhan_khusus) values
  ('11111111-1111-1111-1111-111111111111', 'Sutarmi', 72, 'P', '{lansia}'),
  ('11111111-1111-1111-1111-111111111111', 'Wagiman', 68, 'L', '{lansia,sakit}'),
  ('11111111-1111-1111-1111-111111111111', 'Dewi Lestari', 29, 'P', '{ibu hamil}'),
  ('11111111-1111-1111-1111-111111111111', 'Rafi Pratama', 2, 'L', '{balita}'),
  ('11111111-1111-1111-1111-111111111111', 'Siti Aminah', 35, 'P', '{}'),
  ('11111111-1111-1111-1111-111111111111', 'Budi Santoso', 41, 'L', '{}'),
  ('11111111-1111-1111-1111-111111111111', 'Ahmad Fauzi', 12, 'L', '{}'),
  ('22222222-2222-2222-2222-222222222222', 'Ratna Sari', 31, 'P', '{ibu hamil}'),
  ('22222222-2222-2222-2222-222222222222', 'Nabila Putri', 1, 'P', '{balita}'),
  ('22222222-2222-2222-2222-222222222222', 'Suharto', 75, 'L', '{lansia,disabilitas}'),
  ('22222222-2222-2222-2222-222222222222', 'Joko Widodo Utomo', 45, 'L', '{}'),
  ('22222222-2222-2222-2222-222222222222', 'Endang Susilowati', 52, 'P', '{}'),
  ('33333333-3333-3333-3333-333333333333', 'Slamet Riyadi', 58, 'L', '{}'),
  ('33333333-3333-3333-3333-333333333333', 'Kartini', 66, 'P', '{lansia}');

insert into kebutuhan (posko_id, nama_barang, satuan, jumlah_dibutuhkan, jumlah_terpenuhi, urgensi) values
  ('11111111-1111-1111-1111-111111111111', 'Beras', 'kg', 500, 120, 'tinggi'),
  ('11111111-1111-1111-1111-111111111111', 'Popok bayi', 'pak', 60, 10, 'tinggi'),
  ('11111111-1111-1111-1111-111111111111', 'Selimut', 'lembar', 150, 90, 'sedang'),
  ('11111111-1111-1111-1111-111111111111', 'Paracetamol', 'strip', 40, 5, 'tinggi'),
  ('22222222-2222-2222-2222-222222222222', 'Air mineral', 'dus', 200, 80, 'tinggi'),
  ('22222222-2222-2222-2222-222222222222', 'Mie instan', 'dus', 100, 60, 'sedang'),
  ('22222222-2222-2222-2222-222222222222', 'Susu formula', 'kaleng', 30, 4, 'tinggi'),
  ('33333333-3333-3333-3333-333333333333', 'Tikar', 'lembar', 50, 45, 'rendah');

insert into barang (id, posko_id, nama, satuan, stok_minimum) values
  ('aaaaaaaa-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Beras', 'kg', 100),
  ('aaaaaaaa-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Selimut', 'lembar', 30),
  ('aaaaaaaa-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Paracetamol', 'strip', 10),
  ('aaaaaaaa-0000-0000-0000-000000000004', '22222222-2222-2222-2222-222222222222', 'Air mineral', 'dus', 40);

insert into transaksi_stok (barang_id, jenis, jumlah, catatan) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'masuk', 120, 'Donasi awal'),
  ('aaaaaaaa-0000-0000-0000-000000000001', 'keluar', 40, 'Dapur umum hari ke-1'),
  ('aaaaaaaa-0000-0000-0000-000000000002', 'masuk', 90, 'Bantuan PMI'),
  ('aaaaaaaa-0000-0000-0000-000000000002', 'keluar', 70, 'Dibagikan ke pengungsi'),
  ('aaaaaaaa-0000-0000-0000-000000000003', 'masuk', 5, 'Puskesmas'),
  ('aaaaaaaa-0000-0000-0000-000000000004', 'masuk', 80, 'Donasi warga'),
  ('aaaaaaaa-0000-0000-0000-000000000004', 'keluar', 50, 'Distribusi harian');
