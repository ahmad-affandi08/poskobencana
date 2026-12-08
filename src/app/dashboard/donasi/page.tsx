import { konfirmasiDonasi } from "@/app/actions";
import { PilihPosko } from "@/components/pilih-posko";
import { Judul, Kembali, Kosong, Pesan } from "@/components/ui";
import { konteksStaf } from "@/lib/konteks";
import { angka, waktu } from "@/lib/util";
import { Tombol } from "@/components/tombol";

export default async function DonasiStaf({ searchParams }: PageProps<"/dashboard/donasi">) {
  const sp = await searchParams;
  const k = await konteksStaf(sp, "/dashboard/donasi");
  const { sb, posko } = k;
  if (!posko) return <PilihPosko k={k} />;

  const { data } = await sb
    .from("donasi")
    .select("*, kebutuhan!inner(nama_barang, satuan, posko_id), profil(nama)")
    .eq("kebutuhan.posko_id", posko.id)
    .order("dibuat", { ascending: false })
    .limit(50);
  const menunggu = (data ?? []).filter((d) => d.status === "menunggu");
  const selesai = (data ?? []).filter((d) => d.status === "diterima");

  return (
    <>
      <Judul judul="Ikrar donasi" isi={`${posko.nama}: konfirmasi saat barang tiba`} />
      <PilihPosko k={k} />
      <Pesan sp={sp} />

      <h2 className="judul mb-2 text-3xl">Menunggu konfirmasi ({menunggu.length})</h2>
      {menunggu.length ? (
        <div className="mb-8 lembar overflow-x-auto">
          <table className="table table-tumpuk">
            <thead>
              <tr>
                <th>Donatur</th>
                <th>Barang</th>
                <th>Perkiraan kirim</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {menunggu.map((d) => (
                <tr key={d.id}>
                  <td data-label="Donatur">{d.profil?.nama ?? "-"}</td>
                  <td data-label="Barang">
                    {angka(d.jumlah)} {d.kebutuhan?.satuan} {d.kebutuhan?.nama_barang}
                  </td>
                  <td data-label="Perkiraan kirim">{d.estimasi_kirim ?? "-"}</td>
                  <td>
                    <form action={konfirmasiDonasi}>
                      <Kembali href={k.kembali} />
                      <input type="hidden" name="id" value={d.id} />
                      <Tombol className="btn btn-success btn-sm">Barang diterima</Tombol>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mb-8">
          <Kosong judul="Tidak ada ikrar yang menunggu" />
        </div>
      )}

      <h2 className="judul mb-2 text-3xl">Sudah diterima</h2>
      {selesai.length ? (
        <ul className="lembar divide-y-2 divide-base-300">
          {selesai.map((d) => (
            <li key={d.id} className="flex flex-wrap justify-between gap-2 px-4 py-2 text-sm">
              <span>
                {d.profil?.nama ?? "-"}: {angka(d.jumlah)} {d.kebutuhan?.satuan} {d.kebutuhan?.nama_barang}
              </span>
              <span className="text-base-content/70">{waktu(d.dibuat)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <Kosong judul="Belum ada donasi diterima" />
      )}
    </>
  );
}
