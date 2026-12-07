import { cache } from "react";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import type { Database } from "@/lib/database.types";

export type Peran = Database["public"]["Enums"]["peran"];

export const ambilProfil = cache(async () => {
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;
  const { data } = await sb.from("profil").select("*").eq("id", user.id).single();
  return data;
});

/** Wajib login; jika `peran` diisi, hanya peran itu yang boleh masuk. */
export async function wajibPeran(...peran: Peran[]) {
  const p = await ambilProfil();
  if (!p) redirect("/masuk");
  if (peran.length && !peran.includes(p.peran)) redirect("/");
  return p;
}
