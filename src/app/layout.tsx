import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Big_Shoulders_Stencil } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";

// Atkinson dirancang untuk keterbacaan maksimal (dipakai di layar kecil, dalam keadaan tergesa).
const isi = Atkinson_Hyperlegible_Next({ variable: "--font-isi", subsets: ["latin"] });
// Stensil seperti tulisan di peti logistik; hanya untuk judul dan angka.
const judul = Big_Shoulders_Stencil({ variable: "--font-judul", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "PoskoBencana: posko digital logistik dan pos pengungsian", template: "%s | PoskoBencana" },
  description:
    "Platform manajemen pos pengungsian saat bencana: data pengungsi, stok logistik, papan kebutuhan bantuan, dan pencarian anggota keluarga.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-theme="posko" className={`${isi.variable} ${judul.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-base-200 text-base-content">
        <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] focus:bg-primary focus:px-3 focus:py-2 focus:font-bold focus:text-primary-content">
          Lewati ke konten
        </a>
        <Navbar />
        <main id="isi" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:py-10">{children}</main>
        <footer className="border-t-2 border-secondary bg-base-100">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm">
            <span className="judul text-xl">PoskoBencana</span>
            <span className="text-base-content/70">Data pengungsi dilindungi: publik hanya melihat nama dan posko.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
