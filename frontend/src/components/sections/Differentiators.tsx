import { Section, SectionHeader } from "@/components/ui/Section";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { differentiators, clientRepo } from "@/content/os";
import { cn } from "@/lib/cn";

export function Differentiators() {
  return (
    <Section tone="mist" id="differentiators">
      <SectionHeader
        eyebrow="Five differentiators"
        title="What makes the model different, in five parts."
      />
      <div className="grid gap-4 lg:grid-cols-6">
        {differentiators.map((d, i) => {
          const span = i < 2 ? "lg:col-span-3" : "lg:col-span-2";
          return (
            <AnimatedContent key={d.n} className={cn(span)} distance={34} delay={i * 0.07} duration={0.8} threshold={0.15}>
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(115, 64, 200, 0.16)"
                className="h-full rounded-3xl border border-line bg-white !p-7"
              >
                <span className="font-mono text-xs font-medium text-brand">{d.n}</span>
                <h3 className="font-display mt-4 text-xl font-semibold leading-snug">{d.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{d.text}</p>
                {(d.n === "03" ? clientRepo : d.tags).length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {(d.n === "03" ? clientRepo : d.tags).map((c) => (
                      <li key={c} className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-medium text-brand">{c}</li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            </AnimatedContent>
          );
        })}
      </div>
    </Section>
  );
}
