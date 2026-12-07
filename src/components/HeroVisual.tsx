"use client";

import dynamic from "next/dynamic";

const HeroGlobe = dynamic(() => import("@/components/canvas/HeroGlobe"), { ssr: false });

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[420px] lg:max-w-none">
      <HeroGlobe />
    </div>
  );
}
