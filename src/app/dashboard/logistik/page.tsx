import { catatTransaksi, tambahBarang } from "@/app/actions";
import { IlustrasiStok } from "@/components/ilustrasi";
import { PilihPosko } from "@/components/pilih-posko";
import { Judul, Kembali, Kosong, Pesan } from "@/components/ui";
import { konteksStaf } from "@/lib/konteks";
import { angka, waktu } from "@/lib/util";
import { Tombol } from "@/components/tombol";

export default async function Logistik({ searchParams }: PageProps<"/dashboard/logistik">) {
  const sp = await searchParams;
  const k = await konteksStaf(sp, "/dashboard/logistik");
  const { sb, posko } = k;
  if (!posko) return <PilihPosko k={k} />;

  const [{ data: stok }, { data: riwayat }] = await Promise.all([
    sb.from("stok_barang").select("*").eq("posko_id", posko.id).order("nama"),
    sb
      .from("transaksi_stok")
      .select("*, barang!inner(nama, satuan, posko_id)")
      .eq("barang.posko_id", posko.id)
      .order("dibuat", { ascending: false })
      .limit(15),
  ]);
  const barang = (stok ?? []).flatMap((b) => (b.id ? [{ ...b, id: b.id, nama: b.nama!, satuan: b.satuan!, stok: b.stok ?? 0, stok_minimum: b.stok_minimum ?? 0 }] : []));

  return (
    <>
      <Judul judul="Logistik posko" isi={posko.nama} />
      <PilihPosko k={k} />
      <Pesan sp={sp} />

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <form action={catatTransaksi} className="lembar lg:col-span-2">
          <div className="card-body gap-3">
            <h2 className="judul text-2xl">Catat stok masuk / keluar</h2>
            <Kembali href={k.kembali} />
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="sm:col-span-3">
                <span className="mb-1 block text-sm font-medium">Barang</span>
                <select name="barang_id" required defaultValue="" className="select w-full">
                  <option value="" disabled>
                    Pilih barang…
                  </option>
                  {barang.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.nama} (stok {angka(b.stok)} {b.satuan})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="mb-1 block text-sm font-medium">Jenis</span>
                <select name="jenis" required defaultValue="masuk" className="select w-full">
                  <option value="masuk">Masuk</option>
                  <option value="keluar">Keluar</option>
                </select>
              </label>
              <label>
                <span className="mb-1 block text-sm font-medium">Jumlah</span>
                <input name="jumlah" type="number" min={1} required className="input w-full" />
              </label>
              <label>
                <span className="mb-1 block text-sm font-medium">Catatan</span>
                <input name="catatan" maxLength={300} placeholder="mis. dapur umum" className="input w-full" />
              </label>
            </div>
            <Tombol className="btn btn-primary self-start">Simpan transaksi</Tombol>
          </div>
        </form>
        <IlustrasiStok className="hidden w-full self-center lg:block" />
      </div>

      <details className="collapse collapse-arrow lembar mb-6">
        <summary className="collapse-title font-semibold">Tambah jenis barang baru</summary>
        <form action={tambahBarang} className="collapse-content grid gap-3 sm:grid-cols-4">
          <Kembali href={k.kembali} />
          <input type="hidden" name="posko_id" value={posko.id} />
          <input name="nama" required placeholder="Nama barang" aria-label="Nama barang" className="input w-full sm:col-span-2" />
          <input name="satuan" required placeholder="Satuan (kg, dus…)" aria-label="Satuan" className="input w-full" />
          <input name="stok_minimum" type="number" min={0} defaultValue={0} aria-label="Stok minimum" title="Stok minimum" className="input w-full" />
          <Tombol className="btn btn-outline sm:col-span-4">Tambah barang</Tombol>
        </form>
      </details>

      <h2 className="judul mb-2 text-3xl">Stok saat ini</h2>
      {barang.length ? (
        <div className="mb-8 lembar overflow-x-auto">
          <table className="table table-tumpuk">
            <thead>
              <tr>
                <th>Barang</th>
                <th>Stok</th>
                <th>Minimum</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {barang.map((b) => (
                <tr key={b.id}>
                  <td data-label="Barang" className="font-medium">{b.nama}</td>
                  <td data-label="Stok">
                    {angka(b.stok)} {b.satuan}
                  </td>
                  <td data-label="Minimum">{angka(b.stok_minimum)}</td>
                  <td data-label="Status">{b.stok <= b.stok_minimum ? <span className="badge badge-warning">Menipis</span> : <span className="badge badge-success badge-soft">Aman</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Kosong judul="Belum ada barang" isi="Tambahkan jenis barang, atau konfirmasi donasi agar barang otomatis tercatat." />
      )}

      <h2 className="judul mb-2 text-3xl">Transaksi terbaru</h2>
      {riwayat?.length ? (
        <ul className="lembar divide-y-2 divide-base-300">
          {riwayat.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
              <span>
                <span className={`badge mr-2 ${t.jenis === "masuk" ? "badge-success" : "badge-error"} badge-soft`}>{t.jenis}</span>
                {angka(t.jumlah)} {t.barang?.satuan} {t.barang?.nama}
                {t.catatan && <span className="text-base-content/70">: {t.catatan}</span>}
              </span>
              <span className="text-base-content/70">{waktu(t.dibuat)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Belum ada transaksi" />
      )}
    </>
  );
}
