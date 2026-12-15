"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Lightweight cursor-reactive tilt + glare frame for a hero product mockup.
 * Sized naturally by its content (unlike a fixed-aspect image tilt card), so it
 * never clips arbitrary UI. Respects prefers-reduced-motion.
 */
export function TiltFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 8; // rotateX
    const ry = (px - 0.5) * 10; // rotateY
    el.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-o", "1");
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--glare-o", "0");
  }

  return (
    <div
      className={cn("[perspective:1400px]", className)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        ref={ref}
        className="relative animate-float rounded-2xl transition-transform duration-300 ease-out [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]"
      >
        {children}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-[var(--glare-o,0)] transition-opacity duration-300"
          style={{
            background: "radial-gradient(260px circle at var(--glare-x,50%) var(--glare-y,50%), rgba(208,188,240,0.25), transparent 65%)",
          }}
        />
      </div>
    </div>
  );
}
