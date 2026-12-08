import { hapusKebutuhan, tambahKebutuhan } from "@/app/actions";
import { PilihPosko } from "@/components/pilih-posko";
import { BadgeUrgensi, Judul, Kembali, Kosong, Pesan, Progres } from "@/components/ui";
import { konteksStaf } from "@/lib/konteks";
import { angka } from "@/lib/util";
import { Tombol } from "@/components/tombol";

export default async function Kebutuhan({ searchParams }: PageProps<"/dashboard/kebutuhan">) {
  const sp = await searchParams;
  const k = await konteksStaf(sp, "/dashboard/kebutuhan");
  const { sb, posko } = k;
  if (!posko) return <PilihPosko k={k} />;
  const { data } = await sb.from("kebutuhan").select("*").eq("posko_id", posko.id).order("nama_barang");

  return (
    <>
      <Judul judul="Papan kebutuhan" isi={`${posko.nama}: tampil di halaman publik`} />
      <PilihPosko k={k} />
      <Pesan sp={sp} />

      <form action={tambahKebutuhan} className="lembar mb-6">
        <div className="card-body gap-3">
          <h2 className="judul text-2xl">Tambah kebutuhan</h2>
          <Kembali href={k.kembali} />
          <input type="hidden" name="posko_id" value={posko.id} />
          <div className="grid gap-3 sm:grid-cols-5">
            <input name="nama_barang" required placeholder="Nama barang" aria-label="Nama barang" className="input w-full sm:col-span-2" />
            <input name="satuan" required placeholder="Satuan" aria-label="Satuan" className="input w-full" />
            <input name="jumlah_dibutuhkan" type="number" min={1} required placeholder="Jumlah" aria-label="Jumlah dibutuhkan" className="input w-full" />
            <select name="urgensi" defaultValue="sedang" aria-label="Urgensi" className="select w-full">
              <option value="tinggi">Tinggi</option>
              <option value="sedang">Sedang</option>
              <option value="rendah">Rendah</option>
            </select>
          </div>
          <Tombol className="btn btn-primary self-start">Tambah</Tombol>
        </div>
      </form>

      {data?.length ? (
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
              {data.map((x) => (
                <tr key={x.id}>
                  <td data-label="Barang" className="font-medium">{x.nama_barang}</td>
                  <td data-label="Urgensi">
                    <BadgeUrgensi nilai={x.urgensi} />
                  </td>
                  <td data-label="Terpenuhi">
                    <Progres nilai={x.jumlah_terpenuhi} maks={x.jumlah_dibutuhkan} warna="progress-accent" />
                    <span className="text-xs text-base-content/70">
                      {angka(x.jumlah_terpenuhi)} / {angka(x.jumlah_dibutuhkan)} {x.satuan}
                    </span>
                  </td>
                  <td>
                    <form action={hapusKebutuhan}>
                      <Kembali href={k.kembali} />
                      <input type="hidden" name="id" value={x.id} />
                      <Tombol className="btn btn-ghost btn-xs text-error" konfirmasi="Hapus kebutuhan ini dari papan?">Hapus</Tombol>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Kosong judul="Belum ada kebutuhan" isi="Tambahkan barang yang dibutuhkan agar donatur dapat membantu." />
      )}
    </>
  );
}
