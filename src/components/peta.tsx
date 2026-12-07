"use client";

import dynamic from "next/dynamic";
import type { Titik } from "./peta-inner";

const Inner = dynamic(() => import("./peta-inner"), {
  ssr: false,
  loading: () => <div className="skeleton h-full w-full" />,
});

export default function Peta({ titik, className = "h-80 md:h-[26rem]" }: { titik: Titik[]; className?: string }) {
  return (
    <div className={`relative isolate z-0 w-full overflow-hidden border-2 border-secondary ${className}`}>
      <Inner titik={titik} />
    </div>
  );
}
