"use client";

import { useEffect, useRef, useState } from "react";
import type { TerrariumController } from "./terrarium-scene";

/**
 * Mounts the WebGL terrarium. three.js is imported inside the effect, so it is a separate chunk
 * that loads after first paint. The jar turns slowly by itself and leans toward a nearby mouse
 * cursor (no effect on touch screens). Falls back to `fallback` if WebGL is unavailable.
 */
export default function TerrariumCanvas({ fallback, label }: { fallback: React.ReactNode; label: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    let cancelled = false;
    let ctrl: TerrariumController | null = null;
    const cleanups: (() => void)[] = [];

    (async () => {
      try {
        const { createTerrarium } = await import("./terrarium-scene");
        if (cancelled) return;
        ctrl = createTerrarium(canvas);
        const c = ctrl;

        const size = () => {
          const r = box.getBoundingClientRect();
          c.resize(r.width, r.height);
        };
        size();
        const ro = new ResizeObserver(size);
        ro.observe(box);
        cleanups.push(() => ro.disconnect());

        let onScreen = true;
        const sync = () => c.setVisible(onScreen && !document.hidden);
        const io = new IntersectionObserver(([e]) => {
          onScreen = e.isIntersecting;
          sync();
        });
        io.observe(box);
        cleanups.push(() => io.disconnect());
        document.addEventListener("visibilitychange", sync);
        cleanups.push(() => document.removeEventListener("visibilitychange", sync));

        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const motion = () => c.setReducedMotion(mq.matches);
        motion();
        mq.addEventListener("change", motion);
        cleanups.push(() => mq.removeEventListener("change", motion));
        sync();

        // Cursor nearby: the jar leans toward it. Strength fades from 1 (on it) to 0 (about 1.3 jar-widths away).
        const move = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const r = box.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          const dist = Math.hypot(dx, dy);
          const strength = Math.min(1, Math.max(0, (1.9 - dist) / 1.3));
          c.setPointer(Math.max(-1, Math.min(1, dx)), Math.max(-1, Math.min(1, dy)), strength);
        };
        const leave = () => c.setPointer(0, 0, 0);
        window.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          window.removeEventListener("pointermove", move);
          document.removeEventListener("pointerleave", leave);
        });
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      cleanups.forEach((f) => f());
      ctrl?.dispose();
    };
  }, []);

  if (failed) return <>{fallback}</>;

  return (
    <div ref={boxRef} className="relative mx-auto aspect-square w-full max-w-sm sm:max-w-md lg:aspect-[4/5] lg:max-w-none">
      {/* soft glow in the brand colour behind the jar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full opacity-60 blur-2xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--brand) 22%, transparent), transparent)" }}
      />
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}