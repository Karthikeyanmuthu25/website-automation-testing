import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ServiceCard } from "@/components/ui/ServiceCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { services } from "@/content/services";
import { Arrow } from "@/components/ui/Button";

export function ServicePillars({ detailed = false, heading = true }: { detailed?: boolean; heading?: boolean }) {
  return (
    <Section id="services">
      {heading && (
        <SectionHeader
          eyebrow="Seven service pillars"
          title="Seven growth motions. One connected ecosystem."
          lead="Each motion has its own specialized agents and workflows, and all seven run on the same client context, so what one learns, the others can use."
        />
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <AnimatedContent key={s.slug} distance={36} delay={(i % 4) * 0.07} duration={0.8} threshold={0.1}>
            <ServiceCard service={s} detailed={detailed} />
          </AnimatedContent>
        ))}
        <AnimatedContent distance={36} delay={0.2} duration={0.8} threshold={0.1}>
          <Link
            href="/marketing-os"
            className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl bg-brand p-6 text-white sm:p-7"
          >
            <div>
              <span className="font-mono text-xs text-violet-200">All seven</span>
              <h3 className="font-display mt-6 text-xl font-semibold leading-snug">Run on one Claude-powered Marketing OS</h3>
              <p className="mt-3 text-sm leading-relaxed text-violet-100/85">Shared context, ICP intelligence, positioning, strategy, campaign knowledge, performance data and approved learning.</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
              See how it works <Arrow />
            </span>
          </Link>
        </AnimatedContent>
      </div>
    </Section>
  );
}
