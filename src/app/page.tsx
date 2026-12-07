import Link from "next/link";
import Peta from "@/components/peta";
import { IlustrasiHero } from "@/components/ilustrasi";
import { Piktogram } from "@/components/piktogram";
import { Angka, BadgeStatus, Kosong, Progres } from "@/components/ui";
import { supabaseServer } from "@/lib/supabase/server";
import { angka } from "@/lib/util";

export default async function Beranda() {
  const sb = await supabaseServer();
  const [{ data: posko }, { data: kebutuhan }] = await Promise.all([
    sb.from("posko_publik").select("*").order("nama"),
    sb.from("kebutuhan").select("*, posko(nama)").eq("urgensi", "tinggi"),
  ]);
  const daftar = (posko ?? []).flatMap((p) =>
    p.id ? [{ ...p, id: p.id, nama: p.nama!, alamat: p.alamat!, lat: p.lat!, lng: p.lng!, status: p.status!, kapasitas: p.kapasitas!, terisi: p.terisi ?? 0 }] : [],
  );
  const mendesak = (kebutuhan ?? [])
    .filter((k) => k.jumlah_terpenuhi < k.jumlah_dibutuhkan)
    .sort((a, b) => b.jumlah_dibutuhkan - b.jumlah_terpenuhi - (a.jumlah_dibutuhkan - a.jumlah_terpenuhi))
    .slice(0, 6);
  const totalPengungsi = daftar.reduce((n, p) => n + p.terisi, 0);

  return (
    <div className="space-y-12 md:space-y-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="judul text-5xl sm:text-6xl xl:text-7xl">Siapa ada di posko mana. Apa yang masih kurang.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Petugas mencatat pengungsi dan stok barang. Warga mencari keluarga yang terpisah. Donatur melihat barang yang memang dibutuhkan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cari" className="btn btn-primary btn-lg">
              Cari anggota keluarga
            </Link>
            <Link href="/donasi" className="btn btn-outline btn-lg">
              Donasi barang
            </Link>
          </div>
        </div>
        <div className="lembar">
          <IlustrasiHero className="w-full" />
        </div>
      </section>

      <section aria-label="Kondisi saat ini" className="lembar grid divide-y-2 divide-secondary sm:grid-cols-3 sm:divide-x-2 sm:divide-y-0">
        <Angka nilai={angka(totalPengungsi)} label="jiwa tercatat di posko" />
        <Angka nilai={daftar.filter((p) => p.status !== "tutup").length} label={`posko aktif dari ${daftar.length} posko`} />
        <Angka nilai={mendesak.length} label="jenis barang mendesak belum terpenuhi" warna="text-error" />
      </section>

      <section aria-labelledby="papan" className="grid gap-6 lg:grid-cols-5">
        <div className="lembar self-start lg:col-span-2">
          <h2 id="papan" className="lembar-kepala">
            Papan posko
          </h2>
          {daftar.length ? (
            <ul className="divide-y-2 divide-base-300">
              {daftar.map((p) => (
                <li key={p.id}>
                  <Link href={`/posko/${p.id}`} className="block space-y-2 px-4 py-3 transition-colors hover:bg-base-200">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold">{p.nama}</p>
                        <p className="text-sm text-base-content/70">{p.alamat}</p>
                      </div>
                      <BadgeStatus nilai={p.status} />
                    </div>
                    <Progres nilai={p.terisi} maks={p.kapasitas} warna={p.terisi >= p.kapasitas ? "progress-warning" : "progress-accent"} />
                    <p className="text-sm">
                      <b>{p.terisi}</b> dari {p.kapasitas} tempat terisi
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Kosong judul="Belum ada posko" />
          )}
        </div>
        <div className="lg:col-span-3">
          <Peta titik={daftar} className="h-80 lg:h-full lg:min-h-[28rem]" />
        </div>
      </section>

      <section aria-labelledby="mendesak" className="lembar">
        <h2 id="mendesak" className="lembar-kepala">
          Paling dibutuhkan sekarang
        </h2>
        {mendesak.length ? (
          <ul className="divide-y-2 divide-base-300">
            {mendesak.map((k) => (
              <li key={k.id} className="grid items-center gap-x-4 gap-y-2 px-4 py-3 sm:grid-cols-[auto_1fr_minmax(10rem,16rem)_auto]">
                <Piktogram nama={k.nama_barang} />
                <div>
                  <p className="font-bold">{k.nama_barang}</p>
                  <p className="text-sm text-base-content/70">{k.posko?.nama}</p>
                </div>
                <div className="space-y-1">
                  <Progres nilai={k.jumlah_terpenuhi} maks={k.jumlah_dibutuhkan} warna="progress-error" />
                  <p className="text-sm">
                    <b>{angka(k.jumlah_terpenuhi)}</b> dari {angka(k.jumlah_dibutuhkan)} {k.satuan}
                  </p>
                </div>
                <Link href={`/donasi?kebutuhan=${k.id}`} className="btn btn-primary btn-sm">
                  Bantu penuhi
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Kosong judul="Semua kebutuhan mendesak terpenuhi" isi="Terima kasih atas bantuan semua pihak." />
        )}
      </section>

      <section aria-label="Siapa memakai PoskoBencana" className="grid gap-8 md:grid-cols-3">
        {[
          ["Petugas posko", "Catat pengungsi yang tiba, pantau stok masuk dan keluar, dan tulis kebutuhan yang belum terpenuhi.", "/masuk", "Masuk ke dasbor"],
          ["Warga", "Cari nama anggota keluarga untuk tahu ia berada di posko mana. Hanya nama dan posko yang tampil.", "/cari", "Cari nama"],
          ["Donatur", "Pilih barang yang masih kurang, isi jumlahnya, lalu antar ke posko. Petugas mengonfirmasi saat barang tiba.", "/donasi", "Buat ikrar donasi"],
        ].map(([judul, isi, href, aksi]) => (
          <div key={judul} className="border-t-4 border-secondary pt-3">
            <h2 className="judul text-4xl">{judul}</h2>
            <p className="mt-2 max-w-sm leading-relaxed">{isi}</p>
            <Link href={href} className="link link-accent mt-3 inline-block font-bold">
              {aksi}
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
