import { cn } from "@/lib/cn";

const tree: { d: number; n: string; c?: string }[] = [
  { d: 0, n: "client-repo/", c: "isolated per client" },
  { d: 1, n: "CLAUDE.md", c: "standing instructions for Claude" },
  { d: 1, n: "business/", c: "company, products & services" },
  { d: 1, n: "icp/", c: "ICP & buyer personas" },
  { d: 1, n: "positioning/", c: "messaging & brand voice" },
  { d: 1, n: "competitors/", c: "competitor intelligence" },
  { d: 1, n: "strategy/", c: "goals & marketing plan" },
  { d: 1, n: "campaigns/", c: "campaign history" },
  { d: 1, n: "performance/", c: "results & reports" },
  { d: 1, n: "decisions/", c: "client decisions & feedback" },
];

/** Illustrative file-tree for a client repository. */
export function RepoTree({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-white/10 bg-[#120b26] font-mono text-[13px]", className)}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] text-violet-200/70">
        <span>Persistent client intelligence</span>
        <span className="rounded-full border border-violet-400/40 px-2 py-0.5 text-[10px] text-violet-200">illustrative structure</span>
      </div>
      <ul className="space-y-1.5 p-4">
        {tree.map((t) => (
          <li key={t.n} className="flex items-baseline gap-3" style={{ paddingLeft: `${t.d * 22}px` }}>
            <span className="text-violet-300">{t.d ? "├─" : "▾"}</span>
            <span className={t.n.endsWith("/") ? "text-white" : "text-violet-200"}>{t.n}</span>
            <span className="hidden truncate text-[11px] text-violet-200/50 sm:inline"># {t.c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
