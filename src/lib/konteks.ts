import { wajibPeran } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";
import { str, type SP } from "@/lib/util";

/** Konteks halaman dasbor: petugas terkunci ke posko-nya, admin memilih lewat ?posko= */
export async function konteksStaf(sp: SP, basis: string) {
  const profil = await wajibPeran("admin", "petugas");
  const sb = await supabaseServer();
  const { data } = await sb.from("posko").select("id, nama").order("nama");
  const daftar = data ?? [];
  const pilih = str(sp.posko);
  const poskoId =
    profil.peran === "petugas" ? profil.posko_id : daftar.find((p) => p.id === pilih)?.id ?? daftar[0]?.id ?? null;
  const posko = daftar.find((p) => p.id === poskoId) ?? null;
  const kembali = `${basis}${profil.peran === "admin" && poskoId ? `?posko=${poskoId}` : ""}`;
  return { sb, profil, daftar, posko, poskoId, kembali, basis };
}
