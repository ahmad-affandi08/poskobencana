import type { Metadata } from "next";
import Link from "next/link";
import { IlustrasiCari } from "@/components/ilustrasi";
import { Kosong } from "@/components/ui";
import { supabaseServer } from "@/lib/supabase/server";
import { str } from "@/lib/util";
import { Tombol } from "@/components/tombol";

export const metadata: Metadata = { title: "Cari Anggota Keluarga" };

export default async function Cari({ searchParams }: PageProps<"/cari">) {
  const q = str((await searchParams).q).trim();
  const sb = await supabaseServer();
  const hasil = q.length >= 3 ? ((await sb.rpc("cari_pengungsi", { kata: q })).data ?? []) : null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="lembar grid items-center gap-4 p-6 sm:grid-cols-2">
        <div className="space-y-3">
          <h1 className="judul text-4xl md:text-5xl">Cari anggota keluarga</h1>
          <p className="text-base-content/70">Ketik nama untuk mengetahui di posko mana seseorang berada. Demi privasi, hanya nama dan posko yang ditampilkan.</p>
        </div>
        <IlustrasiCari className="mx-auto w-56" />
      </div>

      <form className="join w-full" role="search">
        <input name="q" defaultValue={q} minLength={3} required placeholder="Minimal 3 huruf, contoh: Sutarmi" aria-label="Nama yang dicari" className="input join-item w-full" />
        <Tombol className="btn btn-primary join-item">Cari</Tombol>
      </form>

      {hasil === null ? (
        q ? <p className="text-sm text-error">Masukkan minimal 3 huruf.</p> : null
      ) : hasil.length ? (
        <ul className="space-y-3">
          {hasil.map((h, i) => (
            <li key={i} className="lembar">
              <div className="card-body flex-row items-center justify-between gap-3 p-4">
                <div>
                  <p className="judul text-3xl">{h.nama}</p>
                  <Link href={`/posko/${h.posko_id}`} className="link text-sm">
                    {h.posko_nama}
                  </Link>
                </div>
                <span className={`tag ${h.aktif ? "text-success" : "text-base-content/50"}`}>{h.aktif ? "Berada di posko" : "Sudah keluar dari posko"}</span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul={`Tidak ada hasil untuk "${q}"`} isi="Coba ejaan lain atau nama panggilan. Data mungkin belum dimasukkan petugas." />
      )}
    </div>
  );
}
