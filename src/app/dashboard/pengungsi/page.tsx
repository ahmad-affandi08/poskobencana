import { keluarkanPengungsi, tambahPengungsi } from "@/app/actions";
import { PilihPosko } from "@/components/pilih-posko";
import { Judul, Kembali, Kosong, Pesan } from "@/components/ui";
import { konteksStaf } from "@/lib/konteks";
import { KHUSUS, str, waktu } from "@/lib/util";
import { Tombol } from "@/components/tombol";

export default async function Pengungsi({ searchParams }: PageProps<"/dashboard/pengungsi">) {
  const sp = await searchParams;
  const k = await konteksStaf(sp, "/dashboard/pengungsi");
  const { sb, posko } = k;
  if (!posko) return <PilihPosko k={k} />;
  const q = str(sp.q).trim();

  let kueri = sb.from("pengungsi").select("*").eq("posko_id", posko.id).order("masuk_pada", { ascending: false });
  if (q) kueri = kueri.ilike("nama", `%${q.replace(/[%_]/g, "")}%`);
  const { data } = await kueri;
  const aktif = (data ?? []).filter((p) => !p.keluar_pada);
  const riwayat = (data ?? []).filter((p) => p.keluar_pada).slice(0, 10);

  return (
    <>
      <Judul judul="Data pengungsi" isi={`${posko.nama}: ${aktif.length} penghuni`} />
      <PilihPosko k={k} />
      <Pesan sp={sp} />

      <details className="collapse collapse-arrow lembar mb-6" open>
        <summary className="collapse-title font-semibold">Catat pengungsi baru</summary>
        <form action={tambahPengungsi} className="collapse-content grid gap-4 sm:grid-cols-2">
          <Kembali href={k.kembali} />
          <input type="hidden" name="posko_id" value={posko.id} />
          <label className="sm:col-span-2">
            <span className="mb-1 block text-sm font-medium">Nama lengkap</span>
            <input name="nama" required maxLength={120} className="input w-full" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Umur (tahun)</span>
            <input name="umur" type="number" min={0} max={120} required className="input w-full" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Jenis kelamin</span>
            <select name="jenis_kelamin" required defaultValue="" className="select w-full">
              <option value="" disabled>
                Pilih…
              </option>
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </label>
          <fieldset className="sm:col-span-2">
            <legend className="mb-1 text-sm font-medium">Kondisi khusus</legend>
            <div className="flex flex-wrap gap-4">
              {KHUSUS.map((n) => (
                <label key={n} className="flex cursor-pointer items-center gap-2 capitalize">
                  <input type="checkbox" name="khusus" value={n} className="checkbox checkbox-sm checkbox-primary" /> {n}
                </label>
              ))}
            </div>
          </fieldset>
          <Tombol className="btn btn-primary sm:col-span-2">Simpan</Tombol>
        </form>
      </details>

      <form className="join mb-4 w-full max-w-md" role="search">
        {k.profil.peran === "admin" && <input type="hidden" name="posko" value={posko.id} />}
        <input name="q" defaultValue={q} placeholder="Cari nama pengungsi…" aria-label="Cari nama pengungsi" className="input join-item w-full" />
        <Tombol className="btn join-item">Cari</Tombol>
      </form>

      {aktif.length ? (
        <div className="lembar overflow-x-auto">
          <table className="table table-tumpuk">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Umur</th>
                <th>JK</th>
                <th>Kondisi khusus</th>
                <th>Masuk</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {aktif.map((p) => (
                <tr key={p.id}>
                  <td data-label="Nama" className="font-medium">
                    {p.nama}
                    <span className="block text-sm font-normal text-base-content/70 sm:hidden">
                      {p.umur} tahun, {p.jenis_kelamin === "L" ? "laki-laki" : "perempuan"}
                    </span>
                  </td>
                  <td data-label="Umur" className="max-sm:hidden">{p.umur}</td>
                  <td data-label="JK" className="max-sm:hidden">{p.jenis_kelamin}</td>
                  <td data-label="Kondisi khusus" className="space-x-1">
                    {p.kebutuhan_khusus.length ? p.kebutuhan_khusus.map((n) => (
                      <span key={n} className="badge badge-secondary badge-soft">
                        {n}
                      </span>
                    )) : "-"}
                  </td>
                  <td data-label="Masuk" className="whitespace-nowrap max-sm:hidden">{waktu(p.masuk_pada)}</td>
                  <td>
                    <form action={keluarkanPengungsi}>
                      <Kembali href={k.kembali} />
                      <input type="hidden" name="id" value={p.id} />
                      <Tombol className="btn btn-ghost btn-xs" konfirmasi="Catat pengungsi ini sudah keluar dari posko?">Catat keluar</Tombol>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Kosong judul={q ? "Tidak ada pengungsi dengan nama itu" : "Belum ada pengungsi tercatat"} isi="Gunakan formulir di atas untuk mencatat pengungsi yang tiba." />
      )}

      {riwayat.length > 0 && (
        <section className="mt-8">
          <h2 className="judul mb-2 text-3xl">Riwayat keluar terbaru</h2>
          <ul className="lembar divide-y-2 divide-base-300">
            {riwayat.map((p) => (
              <li key={p.id} className="flex justify-between gap-2 px-4 py-2 text-sm">
                <span>{p.nama}</span>
                <span className="text-base-content/70">keluar {waktu(p.keluar_pada!)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
