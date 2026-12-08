import type { Metadata } from "next";
import Link from "next/link";
import { buatDonasi } from "@/app/actions";
import { IlustrasiDonasi } from "@/components/ilustrasi";
import { Kembali, Kosong, Pesan } from "@/components/ui";
import { ambilProfil } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";
import { angka, str, waktu } from "@/lib/util";
import { Tombol } from "@/components/tombol";

export const metadata: Metadata = { title: "Donasi Logistik" };

export default async function Donasi({ searchParams }: PageProps<"/donasi">) {
  const sp = await searchParams;
  const pilihan = str(sp.kebutuhan);
  const profil = await ambilProfil();
  const sb = await supabaseServer();
  const { data: semua } = await sb.from("kebutuhan").select("*, posko(nama)").order("urgensi");
  const kebutuhan = (semua ?? []).filter((k) => k.jumlah_terpenuhi < k.jumlah_dibutuhkan);
  const { data: saya } = profil
    ? await sb.from("donasi").select("*, kebutuhan(nama_barang, satuan, posko(nama))").eq("donatur_id", profil.id).order("dibuat", { ascending: false })
    : { data: [] };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="lembar grid items-center gap-4 p-6 sm:grid-cols-2">
        <div className="space-y-3">
          <h1 className="judul text-4xl md:text-5xl">Donasi logistik</h1>
          <p className="text-base-content/70">Pilih barang yang masih dibutuhkan, isi ikrar donasi, lalu antar ke posko. Petugas akan mengonfirmasi saat barang diterima.</p>
        </div>
        <IlustrasiDonasi className="mx-auto w-56" />
      </div>

      <Pesan sp={sp} />

      {!profil ? (
        <div className="lembar border-l-[10px] border-l-accent px-4 py-3">
          <span>
            Silakan{" "}
            <Link href="/masuk" className="link font-semibold">
              masuk
            </Link>{" "}
            atau{" "}
            <Link href="/daftar" className="link font-semibold">
              daftar
            </Link>{" "}
            terlebih dahulu untuk membuat ikrar donasi.
          </span>
        </div>
      ) : kebutuhan.length ? (
        <form action={buatDonasi} className="lembar">
          <div className="card-body gap-4">
            <Kembali href="/donasi" />
            <label className="form-control">
              <span className="mb-1 block text-sm font-medium">Barang yang akan didonasikan</span>
              <select name="kebutuhan_id" required defaultValue={pilihan} className="select w-full">
                <option value="" disabled>
                  Pilih kebutuhan…
                </option>
                {kebutuhan.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.nama_barang}, {k.posko?.nama} (sisa {angka(k.jumlah_dibutuhkan - k.jumlah_terpenuhi)} {k.satuan})
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-1 block text-sm font-medium">Jumlah</span>
                <input name="jumlah" type="number" min={1} required className="input w-full" />
              </label>
              <label>
                <span className="mb-1 block text-sm font-medium">Perkiraan tanggal kirim</span>
                <input name="estimasi_kirim" type="date" className="input w-full" />
              </label>
            </div>
            <Tombol className="btn btn-accent">Kirim ikrar donasi</Tombol>
          </div>
        </form>
      ) : (
        <Kosong judul="Semua kebutuhan sudah terpenuhi" isi="Terima kasih. Cek kembali nanti bila ada kebutuhan baru." />
      )}

      {profil && (
        <section className="space-y-3">
          <h2 className="judul text-3xl">Donasi saya</h2>
          {saya?.length ? (
            <div className="lembar overflow-x-auto">
              <table className="table table-tumpuk">
                <thead>
                  <tr>
                    <th>Barang</th>
                    <th>Posko</th>
                    <th>Jumlah</th>
                    <th>Dibuat</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {saya.map((d) => (
                    <tr key={d.id}>
                      <td data-label="Barang">{d.kebutuhan?.nama_barang}</td>
                      <td data-label="Posko">{d.kebutuhan?.posko?.nama}</td>
                      <td data-label="Jumlah">
                        {angka(d.jumlah)} {d.kebutuhan?.satuan}
                      </td>
                      <td data-label="Dibuat">{waktu(d.dibuat)}</td>
                      <td data-label="Status">
                        <span className={`badge ${d.status === "diterima" ? "badge-success" : "badge-warning"}`}>{d.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Kosong judul="Belum ada donasi" isi="Ikrar donasi Anda akan muncul di sini." />
          )}
        </section>
      )}
    </div>
  );
}
