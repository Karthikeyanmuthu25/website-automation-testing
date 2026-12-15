import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { PrimaryCTA, LinkButton } from "@/components/ui/Button";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About e-Idea — From Digital Agency to Agentic Marketing Agency",
  description:
    "e-Idea Consultancy Services is transforming from a traditional digital marketing agency into an AI-native agentic marketing agency: human-led, Claude-powered and agent-driven.",
  path: "/about",
});

const principles = [
  { t: "Human-led", d: "Strategy, judgement, quality and relationships stay with people. Agents extend our specialists; they don't replace their accountability." },
  { t: "Claude-powered", d: "Claude is our central reasoning layer. We build on its capabilities deliberately and describe them honestly." },
  { t: "Agent-driven execution", d: "Specialized agents handle repeatable work to documented standards, so specialists spend time where it matters." },
  { t: "Context before output", d: "Nothing is produced before we understand the client. Persistent context is the foundation of everything we do." },
  { t: "Learning that's governed", d: "Improvements are reviewed, approved and versioned. We don't let a system change itself unsupervised." },
  { t: "Honest about proof", d: "We publish only what is verified. Until case studies are ready, we say so." },
];

const team = [
  { role: "Founder & strategy lead", focus: "Positioning, client strategy and the Marketing OS direction" },
  { role: "Head of agent management", focus: "Agent design, skills, workflow quality and improvement" },
  { role: "Marketing specialists", focus: "Motion leads for LinkedIn, outbound, search, paid, partners, ABM and events" },
  { role: "Client success", focus: "Onboarding, reporting and relationship management" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About e-Idea"
        title="We're rebuilding the marketing agency around agents."
        sub="e-Idea Consultancy Services is transforming from a traditional digital marketing agency into an AI-native, agentic one. This is why, and what it means for clients."
      >
        <PrimaryCTA dark />
        <LinkButton href="/marketing-os" variant="ghost" className="!text-white hover:!bg-white/10">See our Marketing OS</LinkButton>
      </PageHero>

      <Section id="story">
        <SectionHeader eyebrow="Our story" title="From using AI tools to operating an AI-native system." />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>Marketing agencies have started to adopt AI tools, but the operating model underneath hasn&apos;t changed. Context is rebuilt for every task, channels run in silos, and what the team learns stays in people&apos;s heads.</p>
            <p>We decided the model itself needed to change. Instead of adding AI to a traditional agency, we are building an agency around a structured system: persistent client intelligence, Claude as the reasoning layer, specialized agents for each marketing motion, and specialists who manage the agent workforce.</p>
          </div>
          <div className="rounded-3xl bg-violet-50 p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">The shift</p>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              {[
                ["From", "A traditional digital marketing agency"],
                ["To", "An Agentic Marketing Agency"],
                ["Core offer", "Managed Agentic Marketing"],
                ["Focus", "B2B SaaS, technology and growth-stage B2B"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">{k}</dt>
                  <dd className="font-display mt-1 text-base font-semibold text-brand-800">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="dark" className="py-24 sm:py-32">
        <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={6} baseRotation={2} textClassName="font-display !text-3xl sm:!text-5xl !leading-[1.15] !text-white">
          We are not a traditional marketing agency that simply uses AI tools. We are building an entirely different way of operating marketing.
        </ScrollReveal>
      </Section>

      <Section id="approach">
        <SectionHeader eyebrow="Our approach" title="Six principles we run on." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <AnimatedContent key={p.t} distance={28} delay={(i % 3) * 0.07} duration={0.8} threshold={0.1}>
              <div className="h-full rounded-3xl border border-line bg-white p-7">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="font-display mt-3 text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.d}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </Section>

      <Section tone="mist" id="team">
        <SectionHeader eyebrow="Our team" title="Specialists who manage agents."
          lead="Real profiles, photographs and credentials will be added here once confirmed. The roles below describe how the team is organized." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t) => (
            <div key={t.role} className="rounded-3xl border-2 border-dashed border-violet-200 bg-white p-6">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-50 font-mono text-xs text-brand">TBA</div>
              <h3 className="font-display mt-5 text-lg font-semibold leading-snug">{t.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.focus}</p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-ink-mute">Profile placeholder</p>
            </div>
          ))}
        </div>
      </Section>

      <FinalCTA />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
