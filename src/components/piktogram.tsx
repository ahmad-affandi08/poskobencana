// Piktogram barang logistik: satu ubin per jenis barang, dipilih dari kata kunci nama barang.
const G = "stroke-secondary";
const S = { strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

const GLIF: { cocok: RegExp; gambar: React.ReactNode }[] = [
  {
    cocok: /beras|nasi|gula|tepung|sembako/i,
    gambar: (
      <>
        <path d="M13 17 H35 L39 40 Q24 45 9 40Z" className={`fill-primary ${G}`} {...S} />
        <path d="M17 17 Q24 7 31 17" className={`fill-none ${G}`} {...S} />
        <path d="M15 24 H33" className={G} {...S} />
      </>
    ),
  },
  {
    cocok: /air|minum/i,
    gambar: (
      <>
        <path d="M20 8 h8 v5 l4 6 v22 a3 3 0 0 1-3 3 H19 a3 3 0 0 1-3-3 V19 l4-6Z" className={`fill-accent ${G}`} {...S} />
        <path d="M16 27 H32" className="stroke-white" strokeWidth="3" />
      </>
    ),
  },
  {
    cocok: /selimut|kain|baju|pakaian|sarung/i,
    gambar: (
      <>
        <rect x="8" y="28" width="32" height="10" rx="2" className={`fill-primary ${G}`} {...S} />
        <rect x="11" y="18" width="26" height="10" rx="2" className={`fill-base-100 ${G}`} {...S} />
        <path d="M14 33 H34" className={G} strokeWidth="2" strokeDasharray="3 3" />
      </>
    ),
  },
  {
    cocok: /obat|paracetamol|medis|p3k|vitamin|masker/i,
    gambar: <path d="M19 9 h10 v10 h10 v10 H29 v10 H19 V29 H9 V19 h10Z" className={`fill-error ${G}`} {...S} />,
  },
  {
    cocok: /popok|pampers|diaper|pembalut/i,
    gambar: (
      <>
        <path d="M8 14 H40 V24 Q36 37 24 41 Q12 37 8 24Z" className={`fill-base-100 ${G}`} {...S} />
        <path d="M8 20 H16 M40 20 H32" className={G} {...S} />
        <path d="M18 22 Q24 28 30 22" className={`fill-none ${G}`} {...S} />
      </>
    ),
  },
  {
    cocok: /susu|formula|bayi|dot/i,
    gambar: (
      <>
        <path d="M21 6 h6 l1 6 h-8Z" className={`fill-primary ${G}`} {...S} />
        <rect x="16" y="12" width="16" height="30" rx="4" className={`fill-base-100 ${G}`} {...S} />
        <path d="M16 24 H32 M16 30 H32" className={G} strokeWidth="2.5" />
      </>
    ),
  },
  {
    cocok: /mie|makan|pangan|roti|biskuit|konsumsi|lauk/i,
    gambar: (
      <>
        <path d="M7 24 H41 Q41 39 24 39 Q7 39 7 24Z" className={`fill-warning ${G}`} {...S} />
        <path d="M17 18 q-3-4 0-8 M24 18 q-3-4 0-8 M31 18 q-3-4 0-8" className={`fill-none ${G}`} {...S} />
      </>
    ),
  },
  {
    cocok: /tikar|alas|terpal|matras|tenda/i,
    gambar: (
      <>
        <path d="M10 14 H36 A6 6 0 0 1 36 34 H10Z" className={`fill-accent ${G}`} {...S} />
        <ellipse cx="10" cy="24" rx="4" ry="10" className={`fill-base-100 ${G}`} {...S} />
        <path d="M18 20 H34 M18 28 H34" className="stroke-white" strokeWidth="2.5" />
      </>
    ),
  },
];

const PETI = (
  <>
    <path d="M8 18 L24 10 L40 18 V34 L24 42 L8 34Z" className={`fill-primary ${G}`} {...S} />
    <path d="M8 18 L24 26 L40 18 M24 26 V42" className={`fill-none ${G}`} {...S} />
  </>
);

export function Piktogram({ nama, className = "size-14" }: { nama: string; className?: string }) {
  const g = GLIF.find((x) => x.cocok.test(nama))?.gambar ?? PETI;
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 border-2 border-secondary bg-base-100 ${className}`} aria-hidden="true">
      {g}
    </svg>
  );
}
