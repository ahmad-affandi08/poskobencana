import Link from "next/link";
import { Kosong } from "@/components/ui";

export default function TidakDitemukan() {
  return (
    <div className="mx-auto max-w-md py-8">
      <Kosong judul="Halaman tidak ditemukan" isi="Alamatnya mungkin salah, atau halamannya sudah dipindahkan.">
        <Link href="/" className="btn btn-primary mt-3">
          Kembali ke beranda
        </Link>
      </Kosong>
    </div>
  );
}
