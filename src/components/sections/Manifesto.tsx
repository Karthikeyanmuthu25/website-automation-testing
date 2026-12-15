import { Section } from "@/components/ui/Section";
import ScrollReveal from "@/components/reactbits/ScrollReveal";

export function Manifesto({
  text = "We are not a traditional marketing agency that simply uses AI tools. We are building an entirely different way of operating marketing.",
}: {
  text?: string;
}) {
  return (
    <Section tone="dark" className="py-24 sm:py-32">
      <ScrollReveal
        baseOpacity={0.12}
        enableBlur
        blurStrength={6}
        baseRotation={2}
        textClassName="font-display !text-3xl sm:!text-5xl !leading-[1.15] !text-white"
      >
        {text}
      </ScrollReveal>
    </Section>
  );
}
