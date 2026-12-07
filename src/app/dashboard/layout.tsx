import type { Metadata } from "next";
import NavDasbor from "@/components/nav-dasbor";
import { wajibPeran } from "@/lib/auth";

export const metadata: Metadata = { title: "Dasbor" };

export default async function LayoutDasbor({ children }: LayoutProps<"/dashboard">) {
  const profil = await wajibPeran("admin", "petugas");
  const menu = [
    { href: "/dashboard", teks: "Ringkasan" },
    { href: "/dashboard/pengungsi", teks: "Pengungsi" },
    { href: "/dashboard/logistik", teks: "Logistik" },
    { href: "/dashboard/kebutuhan", teks: "Kebutuhan" },
    { href: "/dashboard/donasi", teks: "Donasi" },
    ...(profil.peran === "admin"
      ? [
          { href: "/dashboard/posko", teks: "Posko" },
          { href: "/dashboard/pengguna", teks: "Pengguna" },
        ]
      : []),
  ];
  return (
    <>
      <NavDasbor menu={menu} />
      {children}
    </>
  );
}
