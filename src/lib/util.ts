export type SP = Record<string, string | string[] | undefined>;

export const str = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

export const angka = (n: number) => new Intl.NumberFormat("id-ID").format(n);

export const waktu = (iso: string) =>
  new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" });

export const KHUSUS = ["lansia", "balita", "ibu hamil", "disabilitas", "sakit"] as const;
