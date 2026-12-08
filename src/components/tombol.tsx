"use client";

import { useFormStatus } from "react-dom";

/** Tombol kirim form: nonaktif + spinner saat diproses (mencegah klik ganda); `konfirmasi` meminta persetujuan dulu. */
export function Tombol({ konfirmasi, children, ...props }: React.ComponentProps<"button"> & { konfirmasi?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      {...props}
      disabled={pending || props.disabled}
      aria-busy={pending}
      onClick={(e) => {
        if (konfirmasi && !window.confirm(konfirmasi)) e.preventDefault();
      }}
    >
      {pending && <span className="loading loading-spinner loading-xs" aria-hidden="true" />}
      {children}
    </button>
  );
}
