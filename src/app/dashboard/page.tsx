import { PilihPosko } from "@/components/pilih-posko";
import { Angka, Judul, Kosong, Progres } from "@/components/ui";
import { konteksStaf } from "@/lib/konteks";
import { angka, KHUSUS } from "@/lib/util";

export default async function Ringkasan({ searchParams }: PageProps<"/dashboard">) {
  const k = await konteksStaf(await searchParams, "/dashboard");
  const { sb, posko } = k;
  if (!posko) return <PilihPosko k={k} />;

  const [{ data: aktif }, { data: stok }, { data: kebutuhan }, { data: donasi }, { data: info }] = await Promise.all([
    sb.from("pengungsi").select("umur, kebutuhan_khusus").eq("posko_id", posko.id).is("keluar_pada", null),
    sb.from("stok_barang").select("nama, satuan, stok, stok_minimum").eq("posko_id", posko.id),
    sb.from("kebutuhan").select("jumlah_dibutuhkan, jumlah_terpenuhi").eq("posko_id", posko.id),
    sb.from("donasi").select("id, kebutuhan!inner(posko_id)").eq("status", "menunggu").eq("kebutuhan.posko_id", posko.id),
    sb.from("posko").select("kapasitas").eq("id", posko.id).single(),
  ]);

  const penghuni = aktif ?? [];
  const rentan = KHUSUS.map((n) => ({
    nama: n,
    jumlah: penghuni.filter((p) => p.kebutuhan_khusus.includes(n) || (n === "lansia" && p.umur >= 60) || (n === "balita" && p.umur < 5)).length,
  }));
  const kritis = (stok ?? []).filter((s) => (s.stok ?? 0) <= (s.stok_minimum ?? 0));
  const belumTerpenuhi = (kebutuhan ?? []).filter((x) => x.jumlah_terpenuhi < x.jumlah_dibutuhkan).length;
  const kapasitas = info?.kapasitas ?? 1;

  return (
    <>
      <Judul judul="Ringkasan posko" isi={posko.nama} />
      <PilihPosko k={k} />
      <div className="lembar grid divide-y-2 divide-secondary sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x-2">
        <Angka nilai={angka(penghuni.length)} label={`penghuni dari kapasitas ${angka(kapasitas)}`} />
        <Angka nilai={kritis.length} label="barang di bawah batas minimum" warna={kritis.length ? "text-error" : ""} />
        <Angka nilai={belumTerpenuhi} label="jenis kebutuhan belum terpenuhi" />
        <Angka nilai={donasi?.length ?? 0} label="ikrar donasi menunggu konfirmasi" />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="lembar">
          <div className="card-body gap-3">
            <h2 className="judul text-2xl">Kelompok rentan</h2>
            {rentan.map((r) => (
              <div key={r.nama}>
                <div className="flex justify-between text-sm">
                  <span className="capitalize">{r.nama}</span>
                  <span className="font-semibold">{r.jumlah}</span>
                </div>
                <Progres nilai={r.jumlah} maks={Math.max(penghuni.length, 1)} warna="progress-secondary" />
              </div>
            ))}
          </div>
        </section>
        <section className="lembar">
          <div className="card-body gap-3">
            <h2 className="judul text-2xl">Stok perlu diisi</h2>
            {kritis.length ? (
              <ul className="divide-y-2 divide-base-300">
                {kritis.map((s) => (
                  <li key={s.nama} className="flex items-center justify-between py-2 text-sm">
                    <span>{s.nama}</span>
                    <span className="tag text-warning"><i /><span className="text-base-content">sisa {angka(s.stok ?? 0)} {s.satuan}</span></span>
                  </li>
                ))}
              </ul>
            ) : (
              <Kosong judul="Semua stok aman" />
            )}
          </div>
        </section>
      </div>
    </>
  );
}
