import { Section, SectionHeader } from "@/components/ui/Section";
import { OSStack } from "@/components/diagrams/OSStack";
import { LinkButton } from "@/components/ui/Button";
import DotGrid from "@/components/reactbits/DotGrid";

export function OSSection() {
  return (
    <Section
      tone="dark"
      id="os"
      bg={
        <div className="absolute inset-0 -z-10 opacity-60">
          <DotGrid dotSize={3} gap={28} baseColor="#2f1d57" activeColor="#9468da" proximity={140} />
        </div>
      }
    >
      <SectionHeader
        dark
        eyebrow="Claude-powered Marketing OS"
        title="The system behind the seven services."
        lead="Six layers, from shared client context at the base to measurable outcomes at the top. Hover or tap a layer to see what it does in plain language."
      />
      <OSStack />
      <div className="mt-10">
        <LinkButton href="/marketing-os" variant="light">Explore the full Marketing OS</LinkButton>
      </div>
    </Section>
  );
}
