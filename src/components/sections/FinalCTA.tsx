import Particles from "@/components/reactbits/Particles";
import { Section } from "@/components/ui/Section";
import { LinkButton, PrimaryCTA } from "@/components/ui/Button";
import FadeContent from "@/components/reactbits/FadeContent";
import GradientText from "@/components/reactbits/GradientText";

export function FinalCTA({
  title = "Build the marketing function your team doesn't have to staff.",
  sub = "Tell us about your business, your buyers and the growth motions that matter most. We'll show you what a Claude-powered marketing system could look like for you.",
  secondary = { label: "See How Our Marketing OS Works", href: "/marketing-os" },
}: {
  title?: string;
  sub?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <Section
      tone="dark"
      className="py-24 sm:py-32"
      bg={
        <div className="absolute inset-0 -z-10">
          <Particles particleCount={160} particleColors={["#b494e6", "#7340c8", "#ffffff"]} speed={0.15} particleBaseSize={70} alphaParticles moveParticlesOnHover disableRotation={false} />
        </div>
      }
    >
      <FadeContent blur duration={1000} className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300">Get started</p>
        <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.08] sm:text-6xl">
          <GradientText colors={["#ffffff", "#d0bcf0", "#9468da", "#ffffff"]} animationSpeed={7}>
            {title}
          </GradientText>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-violet-100/80">{sub}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <PrimaryCTA dark />
          <LinkButton href={secondary.href} variant="ghost" className="!text-white hover:!bg-white/10">
            {secondary.label}
          </LinkButton>
        </div>
      </FadeContent>
    </Section>
  );
}
