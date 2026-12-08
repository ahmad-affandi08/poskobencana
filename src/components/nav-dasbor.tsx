"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Garis tinta antar tab dibuat dari celah grid, jadi tab membungkus rapi di layar kecil tanpa terpotong
export default function NavDasbor({ menu }: { menu: { href: string; teks: string }[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Menu dasbor" className="mb-6 flex flex-wrap gap-0.5 border-2 border-secondary bg-secondary">
      {menu.map((m) => {
        const aktif = path === m.href;
        return (
          <Link
            key={m.href}
            href={m.href}
            aria-current={aktif ? "page" : undefined}
            className={`flex-1 basis-28 px-4 py-2.5 text-center font-bold sm:flex-none sm:basis-auto sm:text-left ${aktif ? "bg-primary text-primary-content" : "bg-base-100 hover:bg-base-200"}`}
          >
            {m.teks}
          </Link>
        );
      })}
    </nav>
  );
}
