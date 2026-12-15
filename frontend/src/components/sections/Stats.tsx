import CountUp from "@/components/reactbits/CountUp";
import { services } from "@/content/services";
import { osLayers } from "@/content/os";

const agentTotal = services.reduce((n, s) => n + s.agents.length, 0);

const stats = [
  { to: services.length, suffix: "", label: "Connected growth motions" },
  { to: agentTotal, suffix: "", label: "Specialized marketing agents" },
  { to: osLayers.length, suffix: "", label: "Layers in the Marketing OS" },
  { to: 1, suffix: "", label: "Shared client context" },
];

/** Real, non-fabricated counts from the content model — not invented metrics. */
export function Stats() {
  return (
    <div className="border-y border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1.5 py-8 text-center sm:py-10">
            <span className="font-display flex items-baseline text-4xl font-semibold text-white sm:text-5xl">
              <CountUp to={s.to} duration={1.6} trigger="view" className="tabular-nums" />
              {s.suffix}
            </span>
            <span className="max-w-[12ch] text-xs font-medium uppercase tracking-wide text-violet-200/70 sm:text-[13px]">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
