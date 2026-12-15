import { Section, SectionHeader } from "@/components/ui/Section";
import AnimatedContent from "@/components/reactbits/AnimatedContent";

const parts = [
  { k: "Human marketing expertise", t: "Specialists set strategy, make decisions and own quality and relationships." },
  { k: "Claude intelligence", t: "Claude is the central reasoning layer that understands context and coordinates the work." },
  { k: "Specialized agents", t: "Dedicated agents with defined roles, skills and tools perform each marketing function." },
  { k: "Persistent client context", t: "An isolated repository holds everything agents need to know about your business." },
  { k: "Connected workflows", t: "Seven marketing motions share context so insight moves between them." },
];

export function HowItWorks() {
  return (
    <Section id="model">
      <SectionHeader
        eyebrow="How the model works"
        title="Not marketing with AI tools. A marketing system built around agents."
        lead="Five things combine to make the model work. Remove any one and you are back to an agency that simply uses AI."
      />
      <div className="relative">
        <div className="grid gap-4 lg:grid-cols-5">
          {parts.map((p, i) => (
            <AnimatedContent key={p.k} distance={30} delay={i * 0.08} duration={0.8} threshold={0.2}>
              <div className="relative h-full rounded-2xl border border-line bg-white p-5">
                <span className="font-mono text-[11px] text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-3 text-base font-semibold leading-snug">{p.k}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.t}</p>
                {i < parts.length - 1 && (
                  <span aria-hidden className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-brand text-sm font-bold text-white lg:grid">+</span>
                )}
              </div>
            </AnimatedContent>
          ))}
        </div>

        <AnimatedContent distance={30} delay={0.5} duration={0.9} threshold={0.2}>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-violet-50 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">The result</p>
              <p className="font-display mt-1.5 text-xl font-semibold text-brand-800">Marketing that executes, learns and improves, under human control.</p>
            </div>
            <p className="max-w-sm text-sm text-ink-soft">
              Every correction, result and approved improvement is versioned and carried into future work.
            </p>
          </div>
        </AnimatedContent>
      </div>
    </Section>
  );
}
