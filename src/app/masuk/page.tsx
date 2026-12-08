import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { masuk } from "@/app/actions";
import { IlustrasiKeluarga } from "@/components/ilustrasi";
import { Kembali, Pesan } from "@/components/ui";
import { ambilProfil } from "@/lib/auth";
import { Tombol } from "@/components/tombol";

export const metadata: Metadata = { title: "Masuk" };

export default async function Masuk({ searchParams }: PageProps<"/masuk">) {
  if (await ambilProfil()) redirect("/");
  return (
    <div className="mx-auto grid max-w-4xl items-center gap-6 md:grid-cols-2">
      <IlustrasiKeluarga className="mx-auto hidden w-full max-w-sm md:block" />
      <form action={masuk} className="lembar">
        <div className="card-body gap-4">
          <h1 className="judul text-4xl">Masuk</h1>
          <Pesan sp={await searchParams} />
          <Kembali href="/masuk" />
          <label>
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input name="email" type="email" required autoComplete="email" className="input w-full" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Kata sandi</span>
            <input name="sandi" type="password" required autoComplete="current-password" className="input w-full" />
          </label>
          <Tombol className="btn btn-primary">Masuk</Tombol>
          <p className="text-sm text-base-content/70">
            Belum punya akun?{" "}
            <Link href="/daftar" className="link link-accent font-bold">
              Daftar sebagai donatur
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
