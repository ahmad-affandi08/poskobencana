"use client";

import { Kosong } from "@/components/ui";

export default function Galat({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md py-8">
      <Kosong judul="Terjadi kesalahan" isi="Halaman ini gagal dimuat. Coba lagi; jika tetap gagal, kembali ke beranda.">
        <div className="mt-3 flex gap-2">
          <button onClick={reset} className="btn btn-primary">
            Coba lagi
          </button>
          <a href="/" className="btn btn-outline">
            Ke beranda
          </a>
        </div>
      </Kosong>
    </div>
  );
}
