"use client";

import { useEffect, useState } from "react";
import { osLayers } from "@/content/os";
import { cn } from "@/lib/cn";

/**
 * Six-layer Claude-powered Marketing OS visualization.
 * Foundation (Client Context) sits at the bottom; outcomes at the top.
 * Auto-cycles until the visitor interacts, then follows their selection.
 */
export function OSStack({ className, compact }: { className?: string; compact?: boolean }) {
  const [active, setActive] = useState(2); // index into osLayers
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % osLayers.length), 4200);
    return () => clearInterval(t);
  }, [manual]);

  const layer = osLayers[active];
  const stack = [...osLayers].reverse(); // outcomes on top, context at the bottom

  return (
    <div className={cn("grid items-stretch gap-6 lg:grid-cols-[1.05fr_1fr]", className)}>
      {/* STACK */}
      <div className="relative">
        {/* flowing knowledge rail */}
        <svg className="pointer-events-none absolute -left-3 top-3 hidden h-[calc(100%-1.5rem)] w-3 sm:block" aria-hidden>
          <line x1="6" y1="100%" x2="6" y2="0" className="dash-flow" stroke="#9468da" strokeWidth="1.5" />
        </svg>
        <ol className="flex flex-col gap-2.5">
          {stack.map((l) => {
            const idx = osLayers.findIndex((x) => x.id === l.id);
            const isActive = idx === active;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => {
                    setManual(true);
                    setActive(idx);
                  }}
                  onMouseEnter={() => {
                    setManual(true);
                    setActive(idx);
                  }}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-500 sm:px-5",
                    isActive
                      ? "border-violet-400/60 bg-brand shadow-[0_20px_60px_-20px_rgba(115,64,200,0.8)]"
                      : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]",
                  )}
                  style={{ marginLeft: `${(idx % 2 === 0 ? 0 : 0)}px` }}
                >
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-xl font-mono text-xs font-semibold transition-colors",
                      isActive ? "bg-white text-brand" : "bg-white/10 text-violet-200",
                    )}
                  >
                    L{l.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[15px] font-semibold leading-tight text-white sm:text-base">{l.name}</span>
                    <span className={cn("mt-0.5 block text-xs", isActive ? "text-violet-100" : "text-violet-200/60")}>{l.tag}</span>
                  </span>
                  {isActive && (
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-violet-200" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-violet-300/70">
          ↑ Context flows up · Learning flows back down
        </p>
      </div>

      {/* DETAIL */}
      <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
        <div key={layer.id} className="animate-[fadeUp_0.5s_ease-out]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300">Layer {layer.n} of 6</p>
          <h3 className="font-display mt-2 text-2xl font-semibold text-white sm:text-[28px]">{layer.name}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-violet-100/80">{layer.plain}</p>
          <ul className={cn("mt-6 flex flex-wrap gap-2", compact && "max-h-40 overflow-hidden")}>
            {layer.items.map((it) => (
              <li key={it} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-violet-50">
                {it}
              </li>
            ))}
          </ul>
          {layer.note && <p className="mt-5 border-l-2 border-violet-400/60 pl-3 text-xs leading-relaxed text-violet-200/60">{layer.note}</p>}
        </div>
        <div className="mt-8 flex gap-1.5" aria-hidden>
          {osLayers.map((l, i) => (
            <span key={l.id} className={cn("h-1 flex-1 rounded-full transition-all duration-500", i === active ? "bg-violet-300" : "bg-white/10")} />
          ))}
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
