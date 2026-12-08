import Link from "next/link";
import { keluar } from "@/app/actions";
import { ambilProfil } from "@/lib/auth";
import { NavLink } from "@/components/nav-link";

const MENU = [
  { href: "/", teks: "Beranda" },
  { href: "/cari", teks: "Cari keluarga" },
  { href: "/donasi", teks: "Donasi" },
];

export default async function Navbar() {
  const profil = await ambilProfil();
  const staf = profil && profil.peran !== "donatur";
  return (
    <header className="sticky top-0 z-50 border-b-4 border-primary bg-secondary text-secondary-content">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4">
        <div className="dropdown lg:hidden">
          <button type="button" tabIndex={0} className="btn btn-square btn-ghost text-secondary-content hover:bg-white/15" aria-label="Buka menu">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-56 border-2 border-secondary bg-base-100 p-2 text-base-content">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href}>{m.teks}</Link>
              </li>
            ))}
          </ul>
        </div>

        <Link href="/" className="judul text-xl tracking-wide sm:text-3xl" aria-label="PoskoBencana, ke beranda">
          POSKO<span className="text-primary">BENCANA</span>
        </Link>

        <nav className="ml-6 hidden gap-1 lg:flex" aria-label="Menu utama">
          {MENU.map((m) => (
            <NavLink key={m.href} href={m.href} className="btn btn-ghost btn-sm text-base font-medium text-secondary-content hover:bg-white/15">
              {m.teks}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {profil ? (
            <>
              {staf && (
                <Link href="/dashboard" className="btn btn-primary btn-sm">
                  Dasbor
                </Link>
              )}
              <form action={keluar}>
                <button className="btn btn-ghost btn-sm text-secondary-content hover:bg-white/15" title={`Masuk sebagai ${profil.nama}`}>
                  Keluar
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/masuk" className="btn btn-ghost btn-sm text-secondary-content hover:bg-white/15">
                Masuk
              </Link>
              <Link href="/daftar" className="btn btn-primary btn-sm">
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
