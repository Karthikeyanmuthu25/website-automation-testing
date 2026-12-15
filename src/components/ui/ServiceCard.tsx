import Link from "next/link";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import type { Service } from "@/content/services";
import { Arrow } from "./Button";

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  return (
    <SpotlightCard
      theme="light"
      spotlightColor="rgba(115, 64, 200, 0.18)"
      className="h-full rounded-3xl border border-line bg-white !p-0 transition-shadow duration-300 hover:shadow-[0_30px_80px_-30px_rgba(69,19,154,0.35)]"
    >
      <Link href={`/services/${service.slug}`} className="flex h-full flex-col p-6 sm:p-7" aria-label={`${service.name} — view service`}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-medium text-brand">{service.num}</span>
          <span className="rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">
            {service.agents.length} agents
          </span>
        </div>
        <h3 className="font-display mt-6 text-xl font-semibold leading-snug text-ink">{service.name}</h3>
        <p className="mt-2 text-[15px] font-medium leading-snug text-brand">{service.value}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{service.summary}</p>
        {detailed && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {service.capabilities.slice(0, 6).map((c) => (
              <li key={c} className="rounded-full border border-line bg-mist px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                {c}
              </li>
            ))}
            {service.capabilities.length > 6 && (
              <li className="rounded-full px-2 py-1 text-[11px] font-medium text-brand">+{service.capabilities.length - 6} more</li>
            )}
          </ul>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand">
          Explore {service.short === "ABM" ? "ABM" : "service"}
          <Arrow />
        </span>
      </Link>
    </SpotlightCard>
  );
}
