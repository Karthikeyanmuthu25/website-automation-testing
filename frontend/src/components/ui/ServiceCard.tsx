import Link from "next/link";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import type { Service } from "@/content/services";
import { cn } from "@/lib/cn";
import { Arrow } from "./Button";

export function ServiceCard({
  service,
  detailed = false,
  featured = false,
}: {
  service: Service;
  detailed?: boolean;
  featured?: boolean;
}) {
  const showCapabilities = detailed || featured;
  return (
    <SpotlightCard
      theme="light"
      spotlightColor={featured ? "rgba(115, 64, 200, 0.26)" : "rgba(115, 64, 200, 0.18)"}
      className={cn(
        "h-full rounded-3xl border bg-white !p-0 transition-shadow duration-300 hover:shadow-[0_30px_80px_-30px_rgba(69,19,154,0.35)]",
        featured ? "border-violet-200" : "border-line",
      )}
    >
      <Link
        href={`/services/${service.slug}`}
        className={cn("flex h-full flex-col", featured ? "p-7 sm:p-9" : "p-6 sm:p-7")}
        aria-label={`${service.name} — view service`}
      >
        <div className="flex items-center justify-between">
          <span className={cn("font-mono font-medium text-brand", featured ? "text-sm" : "text-xs")}>{service.num}</span>
          <span className="rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">
            {service.agents.length} agents
          </span>
        </div>
        <h3 className={cn("font-display mt-6 font-semibold leading-snug text-ink", featured ? "text-2xl sm:text-3xl" : "text-xl")}>
          {service.name}
        </h3>
        <p className={cn("mt-2 font-medium leading-snug text-brand", featured ? "text-base sm:text-lg" : "text-[15px]")}>{service.value}</p>
        <p className={cn("mt-3 leading-relaxed text-ink-soft", featured ? "max-w-md text-[15px]" : "text-sm")}>{service.summary}</p>
        {showCapabilities && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {service.capabilities.slice(0, featured ? 8 : 6).map((c) => (
              <li key={c} className="rounded-full border border-line bg-mist px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                {c}
              </li>
            ))}
            {service.capabilities.length > (featured ? 8 : 6) && (
              <li className="rounded-full px-2 py-1 text-[11px] font-medium text-brand">+{service.capabilities.length - (featured ? 8 : 6)} more</li>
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
