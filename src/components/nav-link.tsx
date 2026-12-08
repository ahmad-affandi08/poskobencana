"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Tautan navbar yang menandai halaman aktif. */
export function NavLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  const path = usePathname();
  const aktif = href === "/" ? path === "/" : path.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={aktif ? "page" : undefined}
      className={`${className} ${aktif ? "bg-white/15 underline decoration-primary decoration-4 underline-offset-8" : ""}`}
    >
      {children}
    </Link>
  );
}
