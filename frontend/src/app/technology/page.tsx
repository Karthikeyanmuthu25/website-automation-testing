import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { PrimaryCTA, LinkButton } from "@/components/ui/Button";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { techStack } from "@/content/os";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology Stack — Claude, Agents, MCP & Data",
  description:
    "The technology behind e-Idea's agentic marketing: the Claude ecosystem (Claude Code, CLAUDE.md, Agent Skills, subagents), AI agents, workflow automation, MCP integrations and analytics, described plainly.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology stack"
        title="Claude at the center. A marketing agency around it."
        sub="We are a marketing agency with a different delivery model, not a software platform. This is the technology we use to deliver it, and what each part is for."
      >
        <PrimaryCTA dark />
        <LinkButton href="/marketing-os" variant="ghost" className="!text-white hover:!bg-white/10">See how it fits together</LinkButton>
      </PageHero>
      {techStack.map((t, i) => (
        <Section key={t.id} id={t.id} tone={i % 2 ? "mist" : "light"}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader className="mb-0" eyebrow={`0${i + 1} · ${t.name}`} title={t.name} lead={t.text} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.items.map((it, j) => (
                <AnimatedContent key={it.label} distance={26} delay={(j % 2) * 0.07} duration={0.7} threshold={0.1}>
                  <SpotlightCard theme="light" spotlightColor="rgba(115,64,200,0.16)" className="h-full rounded-3xl border border-line bg-white !p-6">
                    <h3 className="font-display text-lg font-semibold">{it.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.text}</p>
                  </SpotlightCard>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </Section>
      ))}
      <Section tone="dark">
        <SectionHeader dark eyebrow="A note on claims" title="We describe what the technology does, and no more."
          lead="Tools evolve quickly. We scope what is possible for each client against their stack, permissions and security requirements, and we tell you plainly where something is not yet supported." />
      </Section>
      <FinalCTA />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Technology", path: "/technology" }])} />
    </>
  );
}
