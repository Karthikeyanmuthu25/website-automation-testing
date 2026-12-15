"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { services } from "@/content/services";
import { crossMotionInsights, sharedAssets, motionRoles } from "@/content/os";
import { cn } from "@/lib/cn";

const CX = 50;
const CY = 50;
const R = 38;

function pos(i: number, n: number) {
  const a = (-90 + (360 / n) * i) * (Math.PI / 180);
  return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
}

/**
 * Seven motions around one shared Marketing OS hub.
 * Selecting an insight draws the flow from one motion to another.
 */
export function MotionNetwork({ className, dark = false }: { className?: string; dark?: boolean }) {
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const pts = useMemo(() => services.map((_, i) => pos(i, services.length)), []);

  useEffect(() => {
    if (manual) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % crossMotionInsights.length), 4500);
    return () => clearInterval(t);
  }, [manual]);

  const insight = crossMotionInsights[active];
  const fromIdx = services.findIndex((s) => s.slug === insight.from);
  const toIdx = services.findIndex((s) => s.slug === insight.to);
  const a = pts[fromIdx];
  const b = pts[toIdx];
  // curve the path toward the hub so it reads as flowing through shared context
  const path = `M ${a.x} ${a.y} Q ${CX} ${CY} ${b.x} ${b.y}`;

  const text = dark ? "text-white" : "text-ink";
  const mute = dark ? "text-violet-100/70" : "text-ink-soft";

  return (
    <div className={cn("grid items-center gap-10 lg:grid-cols-[1fr_1fr]", className)}>
      {/* GRAPH */}
      <div className="relative mx-auto aspect-square w-full max-w-[560px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <marker id={`arrow-${dark ? "d" : "l"}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill={dark ? "#d0bcf0" : "#45139a"} />
            </marker>
            <radialGradient id={`hub-${dark ? "d" : "l"}`}>
              <stop offset="0%" stopColor={dark ? "#7340c8" : "#45139a"} stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7340c8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={CX} cy={CY} r="30" fill={`url(#hub-${dark ? "d" : "l"})`} />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={dark ? "rgba(255,255,255,0.08)" : "rgba(69,19,154,0.12)"} strokeWidth="0.3" strokeDasharray="1 1.6" />
          {pts.map((p, i) => (
            <line key={i} x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={dark ? "rgba(255,255,255,0.12)" : "rgba(69,19,154,0.16)"} strokeWidth="0.35" />
          ))}
          <path
            key={insight.id}
            d={path}
            fill="none"
            stroke={dark ? "#d0bcf0" : "#45139a"}
            strokeWidth="0.9"
            strokeLinecap="round"
            className="dash-flow"
            markerEnd={`url(#arrow-${dark ? "d" : "l"})`}
          />
        </svg>

        {/* hub */}
        <div className="absolute left-1/2 top-1/2 grid h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-center text-white shadow-[0_0_60px_-5px_rgba(115,64,200,0.9)]">
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-violet-300/60" />
          <span className="px-1 text-[10px] font-semibold leading-tight sm:text-xs">
            Claude-powered
            <br />
            Marketing OS
          </span>
        </div>

        {/* nodes */}
        {services.map((s, i) => {
          const p = pts[i];
          const isEnd = i === fromIdx || i === toIdx;
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={cn(
                "group absolute w-[21%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-2 py-2 text-center backdrop-blur transition-all duration-500 sm:px-3",
                isEnd
                  ? dark
                    ? "scale-105 border-violet-300 bg-brand shadow-[0_0_40px_-6px_rgba(148,104,218,0.9)]"
                    : "scale-105 border-brand bg-brand text-white shadow-[0_12px_40px_-10px_rgba(69,19,154,0.7)]"
                  : dark
                    ? "border-white/15 bg-white/[0.06] hover:border-white/40"
                    : "border-line bg-white hover:border-brand",
              )}
            >
              <span className={cn("block font-mono text-[9px] sm:text-[10px]", isEnd ? "text-violet-200" : dark ? "text-violet-300" : "text-brand")}>{s.num}</span>
              <span className={cn("block text-[10px] font-semibold leading-tight sm:text-xs", isEnd ? "text-white" : text)}>{s.short}</span>
            </Link>
          );
        })}
      </div>

      {/* CONTROLS */}
      <div>
        <p className={cn("font-mono text-[11px] uppercase tracking-[0.16em]", dark ? "text-violet-300" : "text-brand")}>Insight flows between motions</p>
        <ul className="mt-4 space-y-2">
          {crossMotionInsights.map((ins, i) => (
            <li key={ins.id}>
              <button
                type="button"
                onClick={() => {
                  setManual(true);
                  setActive(i);
                }}
                aria-pressed={i === active}
                className={cn(
                  "w-full rounded-2xl border p-4 text-left transition-all duration-300",
                  i === active
                    ? dark
                      ? "border-violet-400/60 bg-white/10"
                      : "border-brand bg-violet-50"
                    : dark
                      ? "border-white/10 hover:border-white/25"
                      : "border-line hover:border-violet-300",
                )}
              >
                <span className={cn("block text-sm font-semibold", text)}>{ins.title}</span>
                <span className={cn("grid transition-all duration-300", i === active ? "mt-1.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <span className={cn("overflow-hidden text-sm leading-relaxed", mute)}>{ins.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <p className={cn("text-xs font-semibold uppercase tracking-wider", mute)}>All seven motions share</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {sharedAssets.map((s) => (
              <li
                key={s}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium",
                  dark ? "border-white/15 text-violet-100" : "border-violet-200 bg-white text-brand",
                )}
              >
                {s}
              </li>
            ))}
          </ul>
          <p className={cn("mt-4 text-xs", mute)}>
            Current flow: <span className={cn("font-semibold", text)}>{motionRoles[insight.from]}</span> → informs →{" "}
            <span className={cn("font-semibold", text)}>{motionRoles[insight.to].toLowerCase()}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
