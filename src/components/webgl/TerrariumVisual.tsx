"use client";

import dynamic from "next/dynamic";

const TerrariumCanvas = dynamic(() => import("./TerrariumCanvas"), { ssr: false });

/** Client wrapper so the server HeroVisual can load the WebGL terrarium lazily. */
export function TerrariumVisual({ fallback, label }: { fallback: React.ReactNode; label: string }) {
  return <TerrariumCanvas fallback={fallback} label={label} />;
}