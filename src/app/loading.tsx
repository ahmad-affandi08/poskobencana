// Kerangka sementara saat halaman dinamis dimuat, agar klik terasa langsung direspons
export default function Memuat() {
  return (
    <div role="status" aria-live="polite" className="space-y-5">
      <span className="sr-only">Memuat halaman</span>
      <div className="skeleton h-14 w-2/3 max-w-md" />
      <div className="skeleton h-4 w-1/2 max-w-sm" />
      <div className="skeleton h-72 w-full" />
    </div>
  );
}
