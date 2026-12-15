"use client";

import { useEffect, useState } from "react";
import ShinyText from "@/components/reactbits/ShinyText";
import { cn } from "@/lib/cn";

type Actor = "agent" | "human" | "system";
const steps: { actor: Actor; who: string; text: string }[] = [
  { actor: "system", who: "Client repository", text: "Loaded positioning, ICP, voice guide and last 12 weeks of feedback" },
  { actor: "agent", who: "LinkedIn Content Strategy Agent", text: "Proposed 3 angles based on ICP questions and recent engagement" },
  { actor: "human", who: "Marketing specialist", text: "Selected angle 2, asked for a sharper opening" },
  { actor: "agent", who: "Content Writing Agent", text: "Drafted post in approved founder voice" },
  { actor: "agent", who: "Quality check (Skill)", text: "Checked claims, tone and formatting against standards" },
  { actor: "human", who: "Founder", text: "Approved with one correction on terminology" },
  { actor: "system", who: "Learning log", text: "Correction versioned: use approved term in future drafts" },
];

const actorStyle: Record<Actor, string> = {
  agent: "bg-violet-500/20 text-violet-200 border-violet-400/30",
  human: "bg-white text-brand border-white",
  system: "bg-white/5 text-violet-200/80 border-white/15",
};
const actorLabel: Record<Actor, string> = { agent: "Agent", human: "Human", system: "System" };

/** Illustrative product-style UI. Not real client data. */
function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function AgentConsole({ className }: { className?: string }) {
  const [n, setN] = useState(() => (prefersReducedMotion() ? steps.length : 1));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setN((v) => (v >= steps.length + 2 ? 1 : v + 1)), 1500);
    return () => clearInterval(t);
  }, []);

  const shown = Math.min(n, steps.length);
  const done = n > steps.length;

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-white/10 bg-[#120b26] shadow-[0_40px_100px_-30px_rgba(69,19,154,0.8)]", className)}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 truncate font-mono text-[11px] text-violet-200/70">client-repo / linkedin-gtm / weekly-post.workflow</span>
        <span className="ml-auto rounded-full border border-violet-400/40 px-2 py-0.5 font-mono text-[10px] text-violet-200">illustrative</span>
      </div>
      <ol className="space-y-1 p-4 sm:p-5">
        {steps.map((s, i) => {
          const visible = i < shown;
          const current = i === shown - 1 && !done;
          return (
            <li
              key={i}
              className={cn(
                "flex items-start gap-3 rounded-xl px-3 py-2.5 transition-all duration-500",
                visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                current && "bg-white/[0.06]",
              )}
            >
              <span className={cn("mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-medium", actorStyle[s.actor])}>
                {actorLabel[s.actor]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-white">
                  {current ? <ShinyText text={s.who} color="#ffffff" shineColor="#b494e6" speed={2.2} /> : s.who}
                </span>
                <span className="block text-[13px] leading-snug text-violet-100/70">{s.text}</span>
              </span>
              <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", current ? "animate-pulse bg-violet-300" : visible ? "bg-emerald-300/80" : "bg-white/10")} />
            </li>
          );
        })}
      </ol>
      <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-5 py-3 text-xs text-violet-200/70">
        <span>{done ? "Approved improvement added to future workflows" : "Human approval required before anything is published"}</span>
        <span className="font-mono">v{done ? "2.4" : "2.3"}</span>
      </div>
    </div>
  );
}
