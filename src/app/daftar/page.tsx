import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { daftar } from "@/app/actions";
import { IlustrasiDonasi } from "@/components/ilustrasi";
import { Kembali, Pesan } from "@/components/ui";
import { ambilProfil } from "@/lib/auth";
import { Tombol } from "@/components/tombol";

export const metadata: Metadata = { title: "Daftar" };

export default async function Daftar({ searchParams }: PageProps<"/daftar">) {
  if (await ambilProfil()) redirect("/");
  return (
    <div className="mx-auto grid max-w-4xl items-center gap-6 md:grid-cols-2">
      <IlustrasiDonasi className="mx-auto hidden w-full max-w-sm md:block" />
      <form action={daftar} className="lembar">
        <div className="card-body gap-4">
          <h1 className="judul text-4xl">Daftar sebagai donatur</h1>
          <p className="text-sm text-base-content/70">Akun petugas posko dibuat dan ditugaskan oleh admin.</p>
          <Pesan sp={await searchParams} />
          <Kembali href="/daftar" />
          <label>
            <span className="mb-1 block text-sm font-medium">Nama lengkap</span>
            <input name="nama" required maxLength={120} autoComplete="name" className="input w-full" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Email</span>
            <input name="email" type="email" required autoComplete="email" className="input w-full" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Kata sandi (min. 8 karakter)</span>
            <input name="sandi" type="password" required minLength={8} autoComplete="new-password" className="input w-full" />
          </label>
          <Tombol className="btn btn-primary">Daftar</Tombol>
          <p className="text-sm text-base-content/70">
            Sudah punya akun?{" "}
            <Link href="/masuk" className="link link-accent font-bold">
              Masuk
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
