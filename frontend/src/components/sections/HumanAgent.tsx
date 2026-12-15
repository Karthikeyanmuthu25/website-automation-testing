import { Section, SectionHeader } from "@/components/ui/Section";
import { LearningLoop } from "@/components/diagrams/LearningLoop";
import AnimatedContent from "@/components/reactbits/AnimatedContent";

const agents = ["Research accounts, audiences and topics", "Draft content, outreach and campaign plans", "Analyze performance and execution history", "Run repeatable workflows to defined standards", "Flag recurring mistakes and propose improvements"];
const humans = ["Set strategy and priorities", "Assign work and review outputs", "Approve important actions before they happen", "Own client relationships and judgement calls", "Evaluate agent performance and improve workflows"];

function Col({ title, tag, items, dark }: { title: string; tag: string; items: string[]; dark?: boolean }) {
  return (
    <div className={dark ? "rounded-3xl bg-brand p-7 text-white" : "rounded-3xl border border-line bg-white p-7"}>
      <p className={dark ? "font-mono text-[11px] uppercase tracking-[0.16em] text-violet-200" : "font-mono text-[11px] uppercase tracking-[0.16em] text-brand"}>{tag}</p>
      <h3 className="font-display mt-2 text-xl font-semibold">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-snug">
            <span className={dark ? "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-200" : "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"} />
            <span className={dark ? "text-violet-50" : "text-ink-soft"}>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HumanAgent() {
  return (
    <Section id="collaboration">
      <SectionHeader
        eyebrow="Human and agent collaboration"
        title="Agents do the repeatable work. People keep the judgement."
        lead="Our marketing specialists manage the agent workforce rather than manually executing every repetitive activity. Nothing consequential happens without human approval."
      />
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
        <AnimatedContent distance={40} direction="horizontal" reverse duration={0.9} threshold={0.15}>
          <Col tag="Agents" title="What agents handle" items={agents} />
        </AnimatedContent>
        <AnimatedContent scale={0.92} duration={1} threshold={0.15}>
          <LearningLoop className="w-[320px] sm:w-[400px]" />
        </AnimatedContent>
        <AnimatedContent distance={40} direction="horizontal" duration={0.9} threshold={0.15}>
          <Col tag="Humans" title="What our specialists own" items={humans} dark />
        </AnimatedContent>
      </div>
    </Section>
  );
}
