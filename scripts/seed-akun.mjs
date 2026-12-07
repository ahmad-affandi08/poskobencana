// Membuat akun demo (admin, petugas, donatur) dengan kata sandi acak.
// Jalankan: node --env-file=.env.local scripts/seed-akun.mjs <file-keluaran>
import { createClient } from "@supabase/supabase-js";
import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

const keluaran = process.argv[2];
if (!keluaran) throw new Error("Berikan path file keluaran untuk menyimpan kredensial");

const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const POSKO_1 = "11111111-1111-1111-1111-111111111111";
const akun = [
  { email: "admin@poskobencana.test", nama: "Admin Demo", peran: "admin", posko_id: null },
  { email: "petugas@poskobencana.test", nama: "Petugas Demo", peran: "petugas", posko_id: POSKO_1 },
  { email: "donatur@poskobencana.test", nama: "Donatur Demo", peran: "donatur", posko_id: null },
];

const baris = [];
for (const a of akun) {
  const sandi = randomBytes(9).toString("base64url");
  const { data, error } = await sb.auth.admin.createUser({
    email: a.email,
    password: sandi,
    email_confirm: true,
    user_metadata: { nama: a.nama },
  });
  if (error) {
    console.log(`Lewati ${a.email}: ${error.message}`);
    continue;
  }
  const { error: e2 } = await sb.from("profil").update({ peran: a.peran, posko_id: a.posko_id }).eq("id", data.user.id);
  if (e2) throw e2;
  baris.push(`${a.peran}\t${a.email}\t${sandi}`);
}
if (baris.length) writeFileSync(keluaran, baris.join("\n") + "\n", { mode: 0o600 });
console.log(`Selesai: ${baris.length} akun dibuat`);
