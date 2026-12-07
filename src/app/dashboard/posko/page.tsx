import { tambahPosko, ubahStatusPosko } from "@/app/actions";
import { Judul, Kembali, Pesan } from "@/components/ui";
import { wajibPeran } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";

export default async function KelolaPosko({ searchParams }: PageProps<"/dashboard/posko">) {
  await wajibPeran("admin");
  const sp = await searchParams;
  const sb = await supabaseServer();
  const { data } = await sb.from("posko").select("*").order("nama");

  return (
    <>
      <Judul judul="Kelola posko" isi="Hanya admin yang dapat menambah posko dan mengubah statusnya." />
      <Pesan sp={sp} />

      <form action={tambahPosko} className="lembar mb-6">
        <div className="card-body gap-3">
          <h2 className="judul text-2xl">Tambah posko</h2>
          <Kembali href="/dashboard/posko" />
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="nama" required placeholder="Nama posko" aria-label="Nama posko" className="input w-full" />
            <input name="alamat" required placeholder="Alamat" aria-label="Alamat" className="input w-full" />
            <input name="lat" type="number" step="any" required placeholder="Lintang (mis. -7.43)" aria-label="Lintang" className="input w-full" />
            <input name="lng" type="number" step="any" required placeholder="Bujur (mis. 111.02)" aria-label="Bujur" className="input w-full" />
            <input name="kapasitas" type="number" min={1} required placeholder="Kapasitas (jiwa)" aria-label="Kapasitas" className="input w-full" />
            <input name="kontak" placeholder="Kontak (opsional)" aria-label="Kontak" className="input w-full" />
          </div>
          <button className="btn btn-primary self-start">Tambah posko</button>
        </div>
      </form>

      <div className="lembar overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Posko</th>
              <th>Kapasitas</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((p) => (
              <tr key={p.id}>
                <td>
                  <p className="font-medium">{p.nama}</p>
                  <p className="text-xs text-base-content/70">{p.alamat}</p>
                </td>
                <td>{p.kapasitas}</td>
                <td>
                  <form action={ubahStatusPosko} className="join">
                    <Kembali href="/dashboard/posko" />
                    <input type="hidden" name="id" value={p.id} />
                    <select name="status" defaultValue={p.status} aria-label={`Status ${p.nama}`} className="select select-sm join-item">
                      <option value="buka">Buka</option>
                      <option value="penuh">Penuh</option>
                      <option value="tutup">Tutup</option>
                    </select>
                    <button className="btn btn-sm join-item">Simpan</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
