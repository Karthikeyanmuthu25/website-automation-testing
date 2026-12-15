import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { OSStack } from "@/components/diagrams/OSStack";
import { RepoTree } from "@/components/diagrams/RepoTree";
import { Connected } from "@/components/sections/Connected";
import { HumanAgent } from "@/components/sections/HumanAgent";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { LinkButton, PrimaryCTA } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { techStack } from "@/content/os";
import { services } from "@/content/services";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Marketing OS — The Claude-Powered Operating Model",
  description:
    "How e-Idea's Claude-powered Marketing OS works: client context, Claude orchestration, specialized agents, human management, knowledge and learning, and measurable outcomes, shared by all seven marketing services.",
  path: "/marketing-os",
});

const agentTotal = services.reduce((n, s) => n + s.agents.length, 0);
const agentAnatomy = ["Responsibilities", "Instructions", "Skills", "Context access", "Tools", "Inputs", "Outputs", "Quality standards"];
const repos = [
  { n: "Agency repository", t: "Our shared standards: reusable skills, agent templates, quality checklists and lessons that apply to every client.", tag: "Shared across clients" },
  { n: "Marketing motion repository", t: "Workflows, instructions and agents specific to each of the seven motions, versioned as they improve.", tag: "Per motion" },
  { n: "Client repository", t: "Your isolated business context, strategy, campaign history, performance and decisions. Never mixed with another client's.", tag: "Per client, isolated" },
];

export default function MarketingOSPage() {
  const claude = techStack.find((t) => t.id === "claude")!;
  return (
    <>
      <PageHero
        eyebrow="Our Marketing OS"
        title="The Claude-powered system behind everything we run."
        sub="Seven marketing services, one operating model. Here is how client context, Claude, specialized agents and human specialists work together, in plain language."
      >
        <PrimaryCTA dark />
        <LinkButton href="/workflows" variant="ghost" className="!text-white hover:!bg-white/10">See the workflows</LinkButton>
      </PageHero>

      <Section tone="dark" className="pt-4 sm:pt-4">
        <SectionHeader dark eyebrow="Architecture" title="Six layers. One connected system."
          lead="Select a layer to see what it does. Context flows up through the system; learning flows back down." />
        <OSStack />
      </Section>

      {/* Layer 1 deep dive */}
      <Section id="client-context">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader className="mb-8" eyebrow="Layer 1 · Client Context" title="Every agent starts by knowing your business."
              lead="Each client has an isolated repository of structured knowledge. It's the difference between an agent that guesses and an agent that understands your buyers, positioning and history." />
            <ul className="grid gap-2 sm:grid-cols-2">
              {["Business and products", "ICP and buyer personas", "Positioning and brand voice", "Competitors", "Marketing goals", "Campaign history and performance"].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl bg-violet-50 px-4 py-3 text-sm font-medium text-brand-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <AnimatedContent distance={40} direction="horizontal" duration={0.9} threshold={0.15}>
            <RepoTree />
          </AnimatedContent>
        </div>
      </Section>

      {/* Layer 2 */}
      <Section tone="mist" id="claude">
        <SectionHeader eyebrow="Layer 2 · Claude intelligence and orchestration" title="Claude is the reasoning layer. These are the building blocks."
          lead="We use Claude's own capabilities to turn marketing into structured, reviewable workflows, and we describe them plainly, without overstating what they do." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...claude.items,
            { label: "MCP integrations", text: "The Model Context Protocol connects Claude to external tools and data, where connectors are available and permitted." },
            { label: "Hooks & workflow automation", text: "Automatic checks and actions triggered at defined points so approved work moves between steps." },
            { label: "GitHub version control", text: "Instructions, skills and workflows live in repositories, so every improvement is tracked and reversible." },
          ].map((it, i) => (
            <AnimatedContent key={it.label} distance={26} delay={(i % 3) * 0.06} duration={0.7} threshold={0.1}>
              <SpotlightCard theme="light" spotlightColor="rgba(115,64,200,0.16)" className="h-full rounded-3xl border border-line bg-white !p-6">
                <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-3 text-lg font-semibold">{it.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.text}</p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-ink-mute">
          Capabilities are described at a high level. What is available for a given client depends on their tools, permissions and the connectors we set up together.
        </p>
      </Section>

      {/* Layer 3 */}
      <Section tone="dark" id="agents">
        <SectionHeader dark eyebrow="Layer 3 · Marketing agents" title="Every agent is defined, not improvised."
          lead={`Each of the ${agentTotal} specialized agents across the seven motions is specified along the same eight dimensions, so its work can be reviewed, measured and improved.`} />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {agentAnatomy.map((a, i) => (
            <li key={a} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-mono text-xs font-semibold text-white">{i + 1}</span>
              <span className="font-display text-base font-semibold text-white">{a}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <LinkButton href="/services" variant="light">Meet the agents by service</LinkButton>
        </div>
      </Section>

      <HumanAgent />

      {/* Layer 5 */}
      <Section tone="mist" id="knowledge">
        <SectionHeader eyebrow="Layer 5 · Knowledge and learning" title="Three repositories. One improving system."
          lead="Learning is kept at the right level: what applies to every client, what applies to a marketing motion, and what applies to one client only." />
        <div className="grid gap-4 md:grid-cols-3">
          {repos.map((r, i) => (
            <AnimatedContent key={r.n} distance={30} delay={i * 0.08} duration={0.8} threshold={0.15}>
              <div className="h-full rounded-3xl border border-line bg-white p-7">
                <span className="rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">{r.tag}</span>
                <h3 className="font-display mt-4 text-xl font-semibold">{r.n}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{r.t}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {["Agent feedback", "Performance learning", "Version history"].map((t) => (
            <li key={t} className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-medium text-brand">{t}</li>
          ))}
        </ul>
      </Section>

      <Connected />
      <ProcessTimeline tone="mist" />
      <FinalCTA
        title="See what a Marketing OS would look like for your business."
        sub="In a consultation we map your goals to the right marketing motions, agents and workflows."
        secondary={{ label: "Explore Our Services", href: "/services" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Marketing OS", path: "/marketing-os" }])} />
    </>
  );
}
