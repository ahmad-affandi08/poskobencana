import Link from "next/link";
import { Kosong } from "@/components/ui";

type K = { profil: { peran: string }; daftar: { id: string; nama: string }[]; posko: { id: string; nama: string } | null; basis: string };

/** Pemilih posko untuk admin; petugas melihat nama posko-nya. Tampilkan pesan kosong bila belum ada posko. */
export function PilihPosko({ k }: { k: K }) {
  if (!k.posko)
    return (
      <Kosong
        judul={k.profil.peran === "petugas" ? "Anda belum ditugaskan ke posko" : "Belum ada posko"}
        isi={k.profil.peran === "petugas" ? "Minta admin menugaskan Anda ke sebuah posko." : "Tambahkan posko lebih dulu di menu Posko."}
      />
    );
  if (k.profil.peran === "petugas") return null;
  return (
    <div role="group" aria-label="Pilih posko" className="mb-5 flex flex-wrap gap-2">
      {k.daftar.map((p) => {
        const aktif = p.id === k.posko!.id;
        return (
          <Link
            key={p.id}
            href={`${k.basis}?posko=${p.id}`}
            aria-current={aktif ? "true" : undefined}
            className={`btn btn-sm ${aktif ? "btn-secondary" : "btn-outline"}`}
          >
            {p.nama}
          </Link>
        );
      })}
    </div>
  );
}
