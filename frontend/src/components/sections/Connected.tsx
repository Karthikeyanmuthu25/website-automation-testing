import { Section, SectionHeader } from "@/components/ui/Section";
import { MotionNetwork } from "@/components/diagrams/MotionNetwork";

export function Connected({ tone = "light" }: { tone?: "light" | "mist" }) {
  return (
    <Section tone={tone} id="connected">
      <SectionHeader
        eyebrow="How the seven work together"
        title="Insight from one motion improves the others."
        lead="The seven services are not separate departments. They share client context, ICP intelligence, positioning, strategy, campaign knowledge, performance data and approved learning. Select an example to see how."
      />
      <MotionNetwork />
    </Section>
  );
}
