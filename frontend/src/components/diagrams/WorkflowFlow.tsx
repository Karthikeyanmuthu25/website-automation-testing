import { cn } from "@/lib/cn";

/** Horizontal (desktop) / vertical (mobile) workflow with connectors. Server component. */
export function WorkflowFlow({ steps, humanAt = [] }: { steps: string[]; humanAt?: number[] }) {
  return (
    <ol
      className="grid gap-3 sm:grid-cols-3 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
      style={{ ["--n" as string]: steps.length }}
    >
      {steps.map((s, i) => {
        const human = humanAt.includes(i);
        return (
          <li key={s} className="relative">
            <div
              className={cn(
                "h-full rounded-2xl border p-4 transition-colors",
                human ? "border-brand bg-violet-50" : "border-line bg-white",
              )}
            >
              <span className="font-mono text-[11px] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">{s}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-mute">{human ? "Human checkpoint" : "Agent + context"}</p>
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-brand lg:grid">
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none"><path d="M3 6h6m0 0L6.5 3.5M9 6 6.5 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
