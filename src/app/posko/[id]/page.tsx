import Link from "next/link";
import { notFound } from "next/navigation";
import Peta from "@/components/peta";
import { Ikon } from "@/components/ikon";
import { Piktogram } from "@/components/piktogram";
import { BadgeStatus, BadgeUrgensi, Kosong, Progres } from "@/components/ui";
import { supabaseServer } from "@/lib/supabase/server";
import { angka } from "@/lib/util";

export default async function DetailPosko({ params }: PageProps<"/posko/[id]">) {
  const { id } = await params;
  const sb = await supabaseServer();
  const [{ data: p }, { data: kebutuhan }] = await Promise.all([
    sb.from("posko_publik").select("*").eq("id", id).maybeSingle(),
    sb.from("kebutuhan").select("*").eq("posko_id", id).order("urgensi"),
  ]);
  if (!p || !p.id) notFound();
  const terisi = p.terisi ?? 0;
  const kapasitas = p.kapasitas ?? 1;
  const urut = { tinggi: 0, sedang: 1, rendah: 2 } as const;
  const daftar = (kebutuhan ?? []).toSorted((a, b) => urut[a.urgensi as keyof typeof urut] - urut[b.urgensi as keyof typeof urut]);

  return (
    <div className="space-y-6">
      <Link href="/" className="link text-sm">
        &larr; Semua posko
      </Link>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="lembar">
            <div className="card-body gap-3">
              <div className="flex items-start justify-between gap-2">
                <h1 className="judul text-4xl">{p.nama}</h1>
                <BadgeStatus nilai={p.status!} />
              </div>
              <p className="flex gap-2 text-sm text-base-content/70">
                <Ikon nama="lokasi" className="mt-0.5 size-4 shrink-0" /> {p.alamat}
              </p>
              {p.kontak && (
                <p className="flex gap-2 text-sm text-base-content/70">
                  <Ikon nama="telepon" className="mt-0.5 size-4 shrink-0" /> {p.kontak}
                </p>
              )}
              <div className="space-y-2 pt-2">
                <p>
                  <span className="judul text-6xl">{terisi}</span> <span className="text-base-content/75">dari {kapasitas} tempat terisi</span>
                </p>
                <Progres nilai={terisi} maks={kapasitas} warna={terisi >= kapasitas ? "progress-warning" : "progress-accent"} />
              </div>
              <Link href="/cari" className="btn btn-outline btn-sm mt-2">
                <Ikon nama="cari" className="size-4" /> Cari anggota keluarga
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <Peta titik={[{ id: p.id, nama: p.nama!, lat: p.lat!, lng: p.lng!, status: p.status!, terisi, kapasitas }]} className="h-72 lg:h-full lg:min-h-80" />
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="judul text-3xl">Papan kebutuhan bantuan</h2>
        {daftar.length ? (
          <div className="lembar overflow-x-auto">
            <table className="table table-tumpuk">
              <thead>
                <tr>
                  <th>Barang</th>
                  <th>Urgensi</th>
                  <th className="min-w-48">Terpenuhi</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {daftar.map((k) => {
                  const sisa = k.jumlah_dibutuhkan - k.jumlah_terpenuhi;
                  return (
                    <tr key={k.id}>
                      <td data-label="Barang">
                        <div className="flex items-center gap-3">
                          <Piktogram nama={k.nama_barang} className="size-11" />
                          <span className="font-bold">{k.nama_barang}</span>
                        </div>
                      </td>
                      <td data-label="Urgensi">
                        <BadgeUrgensi nilai={k.urgensi} />
                      </td>
                      <td data-label="Terpenuhi">
                        <Progres nilai={k.jumlah_terpenuhi} maks={k.jumlah_dibutuhkan} warna={sisa === 0 ? "progress-success" : "progress-accent"} />
                        <span className="text-xs text-base-content/70">
                          {angka(k.jumlah_terpenuhi)} / {angka(k.jumlah_dibutuhkan)} {k.satuan}
                        </span>
                      </td>
                      <td className="text-right">
                        {sisa > 0 ? (
                          <Link href={`/donasi?kebutuhan=${k.id}`} className="btn btn-accent btn-sm">
                            Bantu
                          </Link>
                        ) : (
                          <span className="tag text-success"><i /><span className="text-base-content">terpenuhi</span></span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <Kosong judul="Belum ada kebutuhan tercatat" isi="Petugas posko belum menambahkan daftar kebutuhan." />
        )}
      </section>
    </div>
  );
}
