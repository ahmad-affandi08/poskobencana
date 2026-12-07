"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavDasbor({ menu }: { menu: { href: string; teks: string }[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Menu dasbor" className="mb-6 flex overflow-x-auto border-2 border-secondary bg-base-100">
      {menu.map((m) => {
        const aktif = path === m.href;
        return (
          <Link
            key={m.href}
            href={m.href}
            aria-current={aktif ? "page" : undefined}
            className={`whitespace-nowrap border-r-2 border-secondary px-4 py-2.5 font-bold last:border-r-0 ${aktif ? "bg-secondary text-secondary-content" : "hover:bg-base-200"}`}
          >
            {m.teks}
          </Link>
        );
      })}
    </nav>
  );
}
