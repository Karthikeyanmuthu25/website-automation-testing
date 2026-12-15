import { cn } from "@/lib/cn";

const nodes = [
  { t: "Humans correct", s: "Instructions, examples, feedback", x: 50, y: 8, who: "human" },
  { t: "Agents analyze", s: "Execution history & recurring mistakes", x: 92, y: 50, who: "agent" },
  { t: "Specialist approves", s: "Reviews the proposed improvement", x: 50, y: 92, who: "human" },
  { t: "Versioned in", s: "Skills & workflows updated in the repo", x: 8, y: 50, who: "agent" },
];

/** Two-way learning loop. */
export function LearningLoop({ className }: { className?: string }) {
  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[460px]", className)}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r="42" fill="none" stroke="#d0bcf0" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="#45139a" strokeWidth="0.9" strokeLinecap="round" className="dash-flow" />
        <circle cx="50" cy="50" r="22" fill="#f3eefb" />
      </svg>
      <div className="absolute left-1/2 top-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="font-mono text-[10px] uppercase tracking-widest text-brand">Two-way</p>
        <p className="font-display text-sm font-semibold leading-tight text-brand-800 sm:text-base">Learning loop</p>
      </div>
      {nodes.map((n) => (
        <div
          key={n.t}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          className={cn(
            "absolute w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-3 py-2.5 text-center shadow-sm",
            n.who === "human" ? "border-brand bg-brand text-white" : "border-line bg-white text-ink",
          )}
        >
          <p className="text-xs font-semibold leading-tight sm:text-[13px]">{n.t}</p>
          <p className={cn("mt-0.5 hidden text-[11px] leading-tight sm:block", n.who === "human" ? "text-violet-100/80" : "text-ink-mute")}>{n.s}</p>
        </div>
      ))}
    </div>
  );
}
