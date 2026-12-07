import { ubahPengguna } from "@/app/actions";
import { Judul, Kembali, Pesan } from "@/components/ui";
import { wajibPeran } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";

export default async function Pengguna({ searchParams }: PageProps<"/dashboard/pengguna">) {
  const saya = await wajibPeran("admin");
  const sp = await searchParams;
  const sb = await supabaseServer();
  const [{ data: profil }, { data: posko }] = await Promise.all([
    sb.from("profil").select("*").order("dibuat", { ascending: false }),
    sb.from("posko").select("id, nama").order("nama"),
  ]);

  return (
    <>
      <Judul judul="Pengguna" isi="Tugaskan petugas ke posko atau ubah peran. Pendaftar baru otomatis menjadi donatur." />
      <Pesan sp={sp} />
      <div className="lembar overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Pengguna</th>
              <th>Peran dan posko</th>
            </tr>
          </thead>
          <tbody>
            {profil?.map((p) => (
              <tr key={p.id}>
                <td>
                  <p className="font-medium">{p.nama}</p>
                  <p className="text-xs text-base-content/70">{p.email}</p>
                </td>
                <td>
                  {p.id === saya.id ? (
                    <span className="badge badge-primary">{p.peran} (Anda)</span>
                  ) : (
                    <form action={ubahPengguna} className="flex flex-wrap gap-2">
                      <Kembali href="/dashboard/pengguna" />
                      <input type="hidden" name="id" value={p.id} />
                      <select name="peran" defaultValue={p.peran} aria-label={`Peran ${p.nama}`} className="select select-sm w-auto">
                        <option value="donatur">Donatur</option>
                        <option value="petugas">Petugas</option>
                        <option value="admin">Admin</option>
                      </select>
                      <select name="posko_id" defaultValue={p.posko_id ?? ""} aria-label={`Posko ${p.nama}`} className="select select-sm w-auto">
                        <option value="">(tanpa posko)</option>
                        {posko?.map((x) => (
                          <option key={x.id} value={x.id}>
                            {x.nama}
                          </option>
                        ))}
                      </select>
                      <button className="btn btn-sm">Simpan</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
