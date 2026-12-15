import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/ServiceCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

// Bento spans on a 6-column grid (homepage only): two featured motions run wide,
// the rest sit two-up, so the grid reads as a showcase rather than a flat list.
const bento = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-2"];
const featuredIdx = new Set([0, 5]);

export function ServicePillars({ detailed = false, heading = true }: { detailed?: boolean; heading?: boolean }) {
  const bentoMode = !detailed;
  return (
    <Section id="services">
      {heading && (
        <SectionHeader
          eyebrow="Seven service pillars"
          title="Seven growth motions. One connected ecosystem."
          lead="Each motion has its own specialized agents and workflows, and all seven run on the same client context, so what one learns, the others can use."
        />
      )}
      <div className={cn("grid gap-5", bentoMode ? "sm:grid-cols-2 lg:grid-cols-6" : "sm:grid-cols-2 lg:grid-cols-4")}>
        {services.map((s, i) => (
          <AnimatedContent
            key={s.slug}
            className={bentoMode ? bento[i] : undefined}
            distance={36}
            delay={(i % 4) * 0.07}
            duration={0.8}
            threshold={0.1}
          >
            <ServiceCard service={s} detailed={detailed} featured={bentoMode && featuredIdx.has(i)} />
          </AnimatedContent>
        ))}
        <AnimatedContent className={bentoMode ? "lg:col-span-6" : undefined} distance={36} delay={0.2} duration={0.8} threshold={0.1}>
          <Link
            href="/marketing-os"
            className="group relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-3xl bg-brand p-7 text-white sm:flex-row sm:items-center sm:p-9"
          >
            <div>
              <span className="font-mono text-xs text-violet-200">All seven</span>
              <h3 className="font-display mt-3 text-xl font-semibold leading-snug sm:text-2xl">Run on one Claude-powered Marketing OS</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-violet-100/85 sm:text-[15px]">
                Shared context, ICP intelligence, positioning, strategy, campaign knowledge, performance data and approved learning.
              </p>
            </div>
            <span className="mt-6 inline-flex shrink-0 items-center gap-2 text-sm font-semibold sm:mt-0">
              See how it works <Arrow />
            </span>
          </Link>
        </AnimatedContent>
      </div>
    </Section>
  );
}
