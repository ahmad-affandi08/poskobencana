// Ilustrasi SVG: gaya cetak lapangan dua-tinta (navy + oranye + biru terpal) dengan arsiran.
// Warna mengikuti tema daisyUI lewat kelas fill-*/stroke-*.

type P = { className?: string };

const TINTA = "stroke-secondary";

function Arsir({ id }: { id: string }) {
  return (
    <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="2.4" height="7" className="fill-secondary" />
    </pattern>
  );
}

function Siluet({ x, y, s = 1, rompi = false }: { x: number; y: number; s?: number; rompi?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="stroke-base-100" strokeWidth="2.5">
      <circle cy="-62" r="11" className="fill-secondary" />
      <path d="M-16 0 V-30 Q-16 -48 0 -48 Q16 -48 16 -30 V0Z" className={rompi ? "fill-primary" : "fill-secondary"} />
      {rompi && <path d="M-16 -24 H16" className="stroke-base-100" strokeWidth="4" />}
    </g>
  );
}

function Peti({ x, y, w, h, teks, warna }: { x: number; y: number; w: number; h: number; teks?: string; warna: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className={`${warna} ${TINTA}`} strokeWidth="4" />
      <path d={`M${x} ${y + h * 0.28} H${x + w}`} className={TINTA} strokeWidth="2.5" />
      {teks && (
        <text x={x + w / 2} y={y + h * 0.78} textAnchor="middle" className={`${warna.includes("accent") ? "fill-base-100" : "fill-secondary"} font-display`} fontSize={Math.min(20, w / 3.2)} fontWeight="800">
          {teks}
        </text>
      )}
    </g>
  );
}

export function IlustrasiHero({ className }: P) {
  return (
    <svg viewBox="0 0 640 440" role="img" aria-label="Ilustrasi posko: tenda terpal oranye, tenda biru, peti logistik, dan relawan berompi" className={className}>
      <defs>
        <Arsir id="arsir-hero" />
      </defs>
      <rect width="640" height="440" className="fill-base-100" />
      <path d="M0 300 L90 226 L170 282 L262 196 L352 272 L452 214 L560 284 L640 236 V360 H0Z" fill="url(#arsir-hero)" opacity="0.2" />
      <circle cx="548" cy="86" r="34" className={`fill-warning ${TINTA}`} strokeWidth="5" />
      {/* tenda terpal oranye */}
      <path d="M50 352 V252 L190 152 L330 252 V352Z" className={`fill-primary ${TINTA}`} strokeWidth="6" strokeLinejoin="round" />
      <path d="M100 280 V352 M280 280 V352" className={TINTA} strokeWidth="3" opacity="0.5" />
      <path d="M158 352 V268 Q190 244 222 268 V352Z" className="fill-secondary" />
      <rect x="128" y="196" width="124" height="38" className={`fill-base-100 ${TINTA}`} strokeWidth="4" />
      <text x="190" y="225" textAnchor="middle" className="fill-secondary font-display" fontSize="30" fontWeight="900" letterSpacing="2">
        POSKO
      </text>
      <path d="M190 152 V84" className={TINTA} strokeWidth="4" />
      <path d="M190 84 h50 l-11 15 l11 15 h-50Z" className={`fill-accent ${TINTA}`} strokeWidth="3" strokeLinejoin="round" />
      <path d="M330 252 L376 352 M50 252 L6 352" className={TINTA} strokeWidth="2.5" strokeDasharray="6 5" />
      {/* tenda biru */}
      <path d="M376 352 V304 L452 264 L528 304 V352Z" className={`fill-accent ${TINTA}`} strokeWidth="6" strokeLinejoin="round" />
      <path d="M452 264 V352" className="stroke-base-100" strokeWidth="3" opacity="0.6" />
      {/* peti logistik */}
      <Peti x={548} y={312} w={78} h={40} teks="BERAS" warna="fill-base-100" />
      <Peti x={562} y={268} w={58} h={44} teks="OBAT" warna="fill-primary" />
      {/* karung pasir */}
      {[34, 74, 114].map((cx) => (
        <ellipse key={cx} cx={cx} cy={344} rx="22" ry="10" className={`fill-base-100 ${TINTA}`} strokeWidth="3" />
      ))}
      <Siluet x={262} y={352} s={1.05} rompi />
      <Siluet x={300} y={352} s={0.9} />
      <Siluet x={346} y={352} s={0.6} />
      <rect y="352" width="640" height="88" className="fill-secondary" />
      {[["PENGUNGSI", 24], ["LOGISTIK", 258], ["DONASI", 470]].map(([t, x]) => (
        <text key={t} x={x} y="412" className="fill-base-100 font-display" fontSize="30" fontWeight="800" letterSpacing="3">
          {t}
        </text>
      ))}
    </svg>
  );
}

export function IlustrasiCari({ className }: P) {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="Papan daftar nama dengan kaca pembesar" className={className}>
      <rect x="30" y="24" width="210" height="160" className={`fill-base-100 ${TINTA}`} strokeWidth="5" />
      <rect x="30" y="24" width="210" height="32" className="fill-secondary" />
      <text x="46" y="48" className="fill-base-100 font-display" fontSize="22" fontWeight="800" letterSpacing="2">
        NAMA
      </text>
      {[84, 112, 140, 168].map((y, i) => (
        <g key={y}>
          {i === 1 && <rect x="36" y={y - 17} width="198" height="26" className="fill-primary" opacity="0.9" />}
          <rect x="48" y={y - 10} width="12" height="12" className={`fill-base-100 ${TINTA}`} strokeWidth="2.5" />
          <path d={`M70 ${y - 4} H${150 + ((i * 37) % 60)}`} className={TINTA} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="226" cy="150" r="42" className={`fill-base-100 ${TINTA}`} strokeWidth="9" opacity="0.96" />
      <path d="M256 182 L296 222" className={TINTA} strokeWidth="16" strokeLinecap="round" />
      <path d="M208 150 a18 18 0 0 1 18-18" className="stroke-accent" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function IlustrasiKosong({ className }: P) {
  return (
    <svg viewBox="0 0 200 140" role="img" aria-label="Belum ada data" className={className}>
      <path d="M28 52 L100 26 L172 52 V104 L100 128 L28 104Z" className={`fill-base-100 ${TINTA}`} strokeWidth="4" strokeDasharray="9 7" strokeLinejoin="round" />
      <path d="M28 52 L100 78 L172 52 M100 78 V128" className={TINTA} strokeWidth="4" strokeDasharray="9 7" fill="none" strokeLinejoin="round" />
      <circle cx="156" cy="28" r="9" className={`fill-primary ${TINTA}`} strokeWidth="3" />
    </svg>
  );
}

export function IlustrasiStok({ className }: P) {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Tumpukan peti logistik dengan panah masuk dan keluar" className={className}>
      <rect x="20" y="186" width="280" height="14" className="fill-secondary" />
      <Peti x={30} y={130} w={100} h={56} teks="BERAS" warna="fill-base-100" />
      <Peti x={134} y={130} w={100} h={56} teks="AIR" warna="fill-accent" />
      <Peti x={82} y={76} w={100} h={54} teks="OBAT" warna="fill-primary" />
      <path d="M264 40 V116 M244 96 L264 118 L284 96" className="stroke-success" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M214 90 V30 M196 48 L214 28 L232 48" className="stroke-error" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function IlustrasiDonasi({ className }: P) {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="Peti donasi dengan label dan pita perekat" className={className}>
      <rect x="40" y="206" width="240" height="14" className="fill-secondary" />
      <rect x="70" y="104" width="180" height="102" className={`fill-base-100 ${TINTA}`} strokeWidth="5" />
      <rect x="60" y="80" width="200" height="30" className={`fill-primary ${TINTA}`} strokeWidth="5" />
      <rect x="140" y="80" width="40" height="126" className="fill-warning" opacity="0.9" />
      <path d="M140 80 V206 M180 80 V206" className={TINTA} strokeWidth="3" />
      <g transform="rotate(-8 224 150)">
        <rect x="190" y="128" width="64" height="44" className={`fill-accent ${TINTA}`} strokeWidth="3" />
        <text x="222" y="158" textAnchor="middle" className="fill-base-100 font-display" fontSize="19" fontWeight="800">
          DONASI
        </text>
      </g>
      <path d="M160 24 v34 M143 41 h34" className={TINTA} strokeWidth="12" strokeLinecap="round" />
      <path d="M160 24 v34 M143 41 h34" className="stroke-error" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function IlustrasiKeluarga({ className }: P) {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="Keluarga berteduh di tenda posko" className={className}>
      <circle cx="262" cy="52" r="26" className={`fill-warning ${TINTA}`} strokeWidth="5" />
      <path d="M30 206 V130 L130 58 L230 130 V206Z" className={`fill-primary ${TINTA}`} strokeWidth="6" strokeLinejoin="round" />
      <path d="M96 206 V142 Q130 120 164 142 V206Z" className="fill-base-100" />
      <Siluet x={116} y={206} s={0.95} />
      <Siluet x={146} y={206} s={0.82} rompi />
      <Siluet x={130} y={206} s={0.5} />
      <rect x="20" y="206" width="280" height="14" className="fill-secondary" />
    </svg>
  );
}
