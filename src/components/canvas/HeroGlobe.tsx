"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useSyncExternalStore } from "react";
import { HeroEarthScene } from "./HeroEarthScene";

function watch(query: string) {
  return (cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}

const watchMotion = watch("(prefers-reduced-motion: reduce)");
const readMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function watchTheme(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const readDark = () => document.documentElement.dataset.theme === "dark";

export default function HeroGlobe() {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const dark = useSyncExternalStore(watchTheme, readDark, () => false);

  return (
    <Canvas
      aria-hidden
      camera={{ position: [2.5, 1.05, 3.4], fov: 40, near: 0.1, far: 50 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      dpr={[1, 2]}
      frameloop={reduced ? "demand" : "always"}
    >
      <Suspense fallback={null}>
        <HeroEarthScene reducedMotion={reduced} dark={dark} />
      </Suspense>
    </Canvas>
  );
}
