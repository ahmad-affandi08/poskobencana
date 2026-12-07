"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { KHUSUS } from "@/lib/util";

// ---------- pembantu ----------

/** Kembali ke halaman asal (field "kembali") dengan pesan sukses/galat di query string. */
function balik(fd: FormData, pesan: { ok?: string; galat?: string }): never {
  const k = String(fd.get("kembali") ?? "/");
  const aman = k.startsWith("/") && !k.startsWith("//") ? k : "/";
  const [path, query = ""] = aman.split("?");
  const qs = new URLSearchParams(query);
  qs.delete("ok");
  qs.delete("galat");
  for (const [a, b] of Object.entries(pesan)) if (b) qs.set(a, b);
  redirect(qs.size ? `${path}?${qs}` : path);
}

function baca<T extends z.ZodType>(skema: T, fd: FormData): z.infer<T> {
  const r = skema.safeParse(Object.fromEntries(fd));
  if (!r.success) balik(fd, { galat: `Isian "${r.error.issues[0].path.join(".") || "formulir"}" tidak valid` });
  return r.data;
}

const GAGAL = "Gagal menyimpan. Periksa data dan hak akses Anda.";
const id = z.uuid();
const teks = z.string().trim().min(1).max(120);
const bil = (min = 0) => z.coerce.number().int().min(min);
const opsional = z.string().trim().max(300).optional().transform((v) => v || null);

async function penggunaId() {
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  return { sb, uid: user?.id };
}

// ---------- akun ----------

export async function masuk(fd: FormData) {
  const d = baca(z.object({ email: z.email(), sandi: z.string().min(1) }), fd);
  const sb = await supabaseServer();
  const { data, error } = await sb.auth.signInWithPassword({ email: d.email, password: d.sandi });
  if (error || !data.user) balik(fd, { galat: "Email atau kata sandi salah" });
  const { data: p } = await sb.from("profil").select("peran").eq("id", data.user.id).single();
  redirect(p?.peran === "donatur" ? "/" : "/dashboard");
}

export async function daftar(fd: FormData) {
  const d = baca(z.object({ nama: teks, email: z.email(), sandi: z.string().min(8).max(72) }), fd);
  const { error } = await supabaseAdmin().auth.admin.createUser({
    email: d.email,
    password: d.sandi,
    email_confirm: true, // shortcut: tanpa verifikasi email; aktifkan verifikasi bila dipakai produksi sungguhan
    user_metadata: { nama: d.nama },
  });
  if (error) balik(fd, { galat: /already|registered/i.test(error.message) ? "Email sudah terdaftar" : "Pendaftaran gagal, coba lagi" });
  const sb = await supabaseServer();
  await sb.auth.signInWithPassword({ email: d.email, password: d.sandi });
  redirect("/");
}

export async function keluar() {
  const sb = await supabaseServer();
  await sb.auth.signOut();
  redirect("/");
}

// ---------- pengungsi ----------

export async function tambahPengungsi(fd: FormData) {
  const d = baca(
    z.object({ posko_id: id, nama: teks, umur: bil().max(120), jenis_kelamin: z.enum(["L", "P"]) }),
    fd,
  );
  const khusus = fd.getAll("khusus").map(String).filter((k) => (KHUSUS as readonly string[]).includes(k));
  const { sb } = await penggunaId();
  const { error } = await sb.from("pengungsi").insert({ ...d, kebutuhan_khusus: khusus });
  balik(fd, error ? { galat: GAGAL } : { ok: `${d.nama} berhasil didata` });
}

export async function keluarkanPengungsi(fd: FormData) {
  const d = baca(z.object({ id }), fd);
  const { sb } = await penggunaId();
  const { error } = await sb
    .from("pengungsi")
    .update({ keluar_pada: new Date().toISOString() })
    .eq("id", d.id)
    .is("keluar_pada", null);
  balik(fd, error ? { galat: GAGAL } : { ok: "Pengungsi dicatat telah keluar dari posko" });
}

// ---------- logistik ----------

export async function tambahBarang(fd: FormData) {
  const d = baca(z.object({ posko_id: id, nama: teks, satuan: teks, stok_minimum: bil() }), fd);
  const { sb } = await penggunaId();
  const { error } = await sb.from("barang").insert(d);
  balik(fd, error ? { galat: error.code === "23505" ? "Barang itu sudah ada" : GAGAL } : { ok: "Barang ditambahkan" });
}

export async function catatTransaksi(fd: FormData) {
  const d = baca(z.object({ barang_id: id, jenis: z.enum(["masuk", "keluar"]), jumlah: bil(1), catatan: opsional }), fd);
  const { sb, uid } = await penggunaId();
  if (d.jenis === "keluar") {
    const { data } = await sb.from("stok_barang").select("stok").eq("id", d.barang_id).single();
    // shortcut: cek lalu tulis tidak atomik; cukup untuk satu-dua petugas per posko
    if (!data || (data.stok ?? 0) < d.jumlah) balik(fd, { galat: "Stok tidak cukup untuk dikeluarkan" });
  }
  const { error } = await sb.from("transaksi_stok").insert({ ...d, oleh: uid });
  balik(fd, error ? { galat: GAGAL } : { ok: `Stok ${d.jenis} tercatat` });
}

// ---------- kebutuhan & donasi ----------

export async function tambahKebutuhan(fd: FormData) {
  const d = baca(
    z.object({
      posko_id: id,
      nama_barang: teks,
      satuan: teks,
      jumlah_dibutuhkan: bil(1),
      urgensi: z.enum(["rendah", "sedang", "tinggi"]),
    }),
    fd,
  );
  const { sb } = await penggunaId();
  const { error } = await sb.from("kebutuhan").insert(d);
  balik(fd, error ? { galat: GAGAL } : { ok: "Kebutuhan ditambahkan ke papan" });
}

export async function hapusKebutuhan(fd: FormData) {
  const d = baca(z.object({ id }), fd);
  const { sb } = await penggunaId();
  const { error } = await sb.from("kebutuhan").delete().eq("id", d.id);
  balik(fd, error ? { galat: GAGAL } : { ok: "Kebutuhan dihapus" });
}

export async function buatDonasi(fd: FormData) {
  const d = baca(
    z.object({
      kebutuhan_id: id,
      jumlah: bil(1),
      estimasi_kirim: z.string().optional().transform((v) => v || null),
    }),
    fd,
  );
  const { sb, uid } = await penggunaId();
  if (!uid) redirect("/masuk");
  const { data: k } = await sb.from("kebutuhan").select("jumlah_dibutuhkan, jumlah_terpenuhi").eq("id", d.kebutuhan_id).single();
  if (!k) balik(fd, { galat: "Kebutuhan tidak ditemukan" });
  const sisa = k.jumlah_dibutuhkan - k.jumlah_terpenuhi;
  if (d.jumlah > sisa) balik(fd, { galat: `Jumlah melebihi sisa kebutuhan (${sisa})` });
  const { error } = await sb.from("donasi").insert({ ...d, donatur_id: uid });
  balik(fd, error ? { galat: GAGAL } : { ok: "Terima kasih! Ikrar donasi Anda tercatat dan menunggu konfirmasi petugas." });
}

export async function konfirmasiDonasi(fd: FormData) {
  const d = baca(z.object({ id }), fd);
  const { sb } = await penggunaId();
  const { error } = await sb.rpc("konfirmasi_donasi", { p_id: d.id });
  balik(fd, error ? { galat: error.message } : { ok: "Donasi dikonfirmasi: stok bertambah dan kebutuhan terpenuhi" });
}

// ---------- admin ----------

export async function tambahPosko(fd: FormData) {
  const d = baca(
    z.object({
      nama: teks,
      alamat: teks,
      lat: z.coerce.number().min(-90).max(90),
      lng: z.coerce.number().min(-180).max(180),
      kapasitas: bil(1),
      kontak: opsional,
    }),
    fd,
  );
  const { sb } = await penggunaId();
  const { error } = await sb.from("posko").insert(d);
  balik(fd, error ? { galat: GAGAL } : { ok: "Posko ditambahkan" });
}

export async function ubahStatusPosko(fd: FormData) {
  const d = baca(z.object({ id, status: z.enum(["buka", "penuh", "tutup"]) }), fd);
  const { sb } = await penggunaId();
  const { error } = await sb.from("posko").update({ status: d.status }).eq("id", d.id);
  balik(fd, error ? { galat: GAGAL } : { ok: "Status posko diperbarui" });
}

export async function ubahPengguna(fd: FormData) {
  const d = baca(
    z.object({
      id,
      peran: z.enum(["admin", "petugas", "donatur"]),
      posko_id: z.string().optional().transform((v) => v || null),
    }),
    fd,
  );
  const { sb, uid } = await penggunaId();
  if (d.id === uid) balik(fd, { galat: "Anda tidak dapat mengubah peran akun sendiri" });
  const { error } = await sb.from("profil").update({ peran: d.peran, posko_id: d.peran === "petugas" ? d.posko_id : null }).eq("id", d.id);
  balik(fd, error ? { galat: GAGAL } : { ok: "Pengguna diperbarui" });
}
