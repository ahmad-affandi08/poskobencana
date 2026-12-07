// Uji hak akses (RLS) dan alur donasi terhadap database sungguhan.
// Jalankan: node --env-file=.env.local scripts/uji-rls.mjs <file-akun-demo>
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const akun = Object.fromEntries(readFileSync(process.argv[2], "utf8").trim().split("\n").map((l) => {
  const [peran, email, sandi] = l.split("\t");
  return [peran, { email, sandi }];
}));
const baru = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { auth: { persistSession: false } });
async function masuk(peran) {
  const sb = baru();
  const { error } = await sb.auth.signInWithPassword({ email: akun[peran].email, password: akun[peran].sandi });
  assert.ifError(error);
  return sb;
}
const POSKO_1 = "11111111-1111-1111-1111-111111111111";
const POSKO_2 = "22222222-2222-2222-2222-222222222222";

// Anonim: data pengungsi tertutup, tetapi ringkasan dan pencarian terbuka
const anon = baru();
assert.equal((await anon.from("pengungsi").select("id")).data?.length ?? 0, 0, "anon tidak boleh membaca pengungsi");
assert.ok((await anon.from("posko_publik").select("id")).data.length >= 3, "anon boleh melihat posko");
assert.ok((await anon.rpc("cari_pengungsi", { kata: "Sutarmi" })).data.length >= 1, "pencarian publik berfungsi");
assert.equal((await anon.rpc("cari_pengungsi", { kata: "Su" })).data.length, 0, "pencarian < 3 huruf kosong");
assert.ok((await anon.rpc("konfirmasi_donasi", { p_id: POSKO_1 })).error, "anon tidak boleh konfirmasi donasi");

// Donatur: bisa berikrar, tidak bisa naik peran / menulis data staf
const donatur = await masuk("donatur");
const { data: k } = await donatur.from("kebutuhan").select("*").eq("posko_id", POSKO_1).eq("nama_barang", "Beras").single();
const uid = (await donatur.auth.getUser()).data.user.id;
assert.ok((await donatur.from("pengungsi").insert({ posko_id: POSKO_1, nama: "X", umur: 1, jenis_kelamin: "L" })).error, "donatur tidak boleh mendata pengungsi");
await donatur.from("profil").update({ peran: "admin" }).eq("id", uid);
assert.equal((await donatur.from("profil").select("peran").eq("id", uid).single()).data.peran, "donatur", "donatur tidak boleh menaikkan peran");
assert.ok((await donatur.from("donasi").insert({ kebutuhan_id: k.id, donatur_id: uid, jumlah: 5, status: "diterima" })).error, "donatur tidak boleh menyetel status diterima");
const { data: d, error: eD } = await donatur.from("donasi").insert({ kebutuhan_id: k.id, donatur_id: uid, jumlah: 25 }).select().single();
assert.ifError(eD);

// Petugas posko 1: konfirmasi donasi menambah stok dan kebutuhan terpenuhi
const petugas = await masuk("petugas");
const stok = async () => (await petugas.from("stok_barang").select("stok").eq("posko_id", POSKO_1).eq("nama", "Beras").single()).data.stok;
const sebelum = await stok();
assert.ok((await petugas.from("pengungsi").select("id").eq("posko_id", POSKO_1)).data.length > 0, "petugas melihat pengungsi posko-nya");
assert.equal((await petugas.from("pengungsi").select("id").eq("posko_id", POSKO_2)).data.length, 0, "petugas tidak melihat posko lain");
assert.ok((await petugas.from("posko").update({ status: "tutup" }).eq("id", POSKO_1).select()).data.length === 0, "petugas tidak boleh mengubah posko");
assert.ifError((await petugas.rpc("konfirmasi_donasi", { p_id: d.id })).error);
assert.equal(await stok(), sebelum + 25, "stok bertambah sesuai donasi");
const { data: k2 } = await petugas.from("kebutuhan").select("jumlah_terpenuhi").eq("id", k.id).single();
assert.equal(k2.jumlah_terpenuhi, k.jumlah_terpenuhi + 25, "kebutuhan terpenuhi bertambah");
assert.ok((await petugas.rpc("konfirmasi_donasi", { p_id: d.id })).error, "tidak bisa konfirmasi dua kali");

// Petugas tidak boleh mengonfirmasi donasi untuk posko lain
const { data: k3 } = await donatur.from("kebutuhan").select("id").eq("posko_id", POSKO_2).limit(1).single();
const { data: d2 } = await donatur.from("donasi").insert({ kebutuhan_id: k3.id, donatur_id: uid, jumlah: 1 }).select().single();
assert.ok((await petugas.rpc("konfirmasi_donasi", { p_id: d2.id })).error, "petugas tidak boleh konfirmasi posko lain");

console.log("Semua pengujian lulus");
