-- Email di profil (agar admin bisa mengenali pengguna) + petugas boleh melihat nama donatur di posko-nya

alter table profil add column email text;

create or replace function buat_profil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profil (id, nama, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'nama', split_part(new.email, '@', 1)), new.email);
  return new;
end $$;

create policy profil_baca_donatur on profil for select using (
  exists (
    select 1 from donasi d join kebutuhan k on k.id = d.kebutuhan_id
    where d.donatur_id = profil.id and bisa_kelola(k.posko_id)
  )
);
