import type { ReactNode } from "react";
import { IlustrasiKosong } from "@/components/ilustrasi";
import { str, type SP } from "@/lib/util";

/** Pesan dari query string ?ok= / ?galat= (diisi Server Action). */
export function Pesan({ sp }: { sp: SP }) {
  const ok = str(sp.ok);
  const galat = str(sp.galat);
  if (!ok && !galat) return null;
  return (
    <div
      role={galat ? "alert" : "status"}
      className={`mb-4 border-2 border-secondary border-l-[10px] bg-base-100 px-4 py-3 font-medium ${galat ? "border-l-error" : "border-l-success"}`}
    >
      {galat || ok}
    </div>
  );
}

export function Kosong({ judul, isi, children }: { judul: string; isi?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1 border-2 border-dashed border-secondary/50 bg-base-100 px-6 py-8 text-center">
      <IlustrasiKosong className="w-32" />
      <p className="judul text-2xl">{judul}</p>
      {isi && <p className="max-w-sm text-base-content/75">{isi}</p>}
      {children}
    </div>
  );
}

// Label ala label triase: kotak warna + kata
const URGENSI = { tinggi: ["text-error", "mendesak"], sedang: ["text-warning", "sedang"], rendah: ["text-success", "cukup"] } as const;
const STATUS = { buka: ["text-success", "buka"], penuh: ["text-warning", "penuh"], tutup: ["text-base-content/50", "tutup"] } as const;

function Label({ warna, teks }: { warna: string; teks: string }) {
  return (
    <span className={`tag ${warna}`}>
      <i />
      <span className="text-base-content">{teks}</span>
    </span>
  );
}

export function BadgeUrgensi({ nilai }: { nilai: string }) {
  const [w, t] = URGENSI[nilai as keyof typeof URGENSI] ?? ["", nilai];
  return <Label warna={w} teks={t} />;
}

export function BadgeStatus({ nilai }: { nilai: string }) {
  const [w, t] = STATUS[nilai as keyof typeof STATUS] ?? ["", nilai];
  return <Label warna={w} teks={t} />;
}

/** Meter 20 petak seperti tumpukan peti. `warna` memakai kelas lama (progress-accent, dst.). */
export function Progres({ nilai, maks, warna = "" }: { nilai: number; maks: number; warna?: string }) {
  const bg = warna.includes("success") ? "bg-success" : warna.includes("warning") ? "bg-warning" : warna.includes("error") ? "bg-error" : warna.includes("secondary") ? "bg-secondary" : warna.includes("primary") ? "bg-primary" : "bg-accent";
  const isi = maks > 0 ? Math.round((Math.min(nilai, maks) / maks) * 20) : 0;
  return (
    <div role="meter" aria-valuemin={0} aria-valuemax={maks} aria-valuenow={nilai} aria-label={`${nilai} dari ${maks}`} className="flex w-full gap-0.5">
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className={`h-3.5 flex-1 border border-secondary/60 ${i < isi ? bg : "bg-base-100"}`} />
      ))}
    </div>
  );
}

/** Angka besar bergaya stensil dengan keterangan. */
export function Angka({ nilai, label, warna = "" }: { nilai: ReactNode; label: string; warna?: string }) {
  return (
    <div className="px-5 py-4">
      <p className={`judul text-5xl md:text-6xl ${warna}`}>{nilai}</p>
      <p className="mt-1 text-sm font-medium text-base-content/75">{label}</p>
    </div>
  );
}

export function Judul({ judul, isi, children }: { judul: string; isi?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="judul text-4xl md:text-5xl">{judul}</h1>
        {isi && <p className="mt-2 text-base-content/75">{isi}</p>}
      </div>
      {children}
    </div>
  );
}

export const Kembali = ({ href }: { href: string }) => <input type="hidden" name="kembali" value={href} />;
