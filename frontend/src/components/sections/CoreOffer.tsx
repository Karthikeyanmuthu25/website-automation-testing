import { Section, SectionHeader } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { LinkButton } from "@/components/ui/Button";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { notThis } from "@/content/os";

const receives = [
  "Dedicated client business and marketing context",
  "Customized Claude-powered marketing environment",
  "Specialized agents for your selected marketing functions",
  "Connected marketing workflows",
  "Human-managed strategy and quality control",
  "Execution across selected channels",
  "Performance monitoring and reporting",
  "Continuous improvement of agent instructions, skills and workflows",
];

export function CoreOffer() {
  return (
    <Section id="offer">
      <SectionHeader
        eyebrow="Our core offer"
        title={<>Managed Agentic Marketing: an operated marketing function, not a tool.</>}
        lead="We build, manage and continuously improve a Claude-powered marketing ecosystem for each client. You don't get access to Claude, a library of prompts or an automation tool to run yourself. You get the marketing function, operated."
      />

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-brand">What the client receives</h3>
          <ol className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {receives.map((r, i) => (
              <AnimatedContent key={r} distance={24} delay={i * 0.05} duration={0.7} threshold={0.2}>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-50 font-mono text-xs font-semibold text-brand">{i + 1}</span>
                  <span className="text-[15px] leading-snug text-ink-2">{r}</span>
                </li>
              </AnimatedContent>
            ))}
          </ol>
          <div className="mt-auto pt-8">
            <div className="rounded-2xl bg-violet-50 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">Operated, not handed over</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["We build it", "We run it", "We report on it", "We keep improving it"].map((t) => (
                  <span key={t} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-800">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-3xl bg-mist p-6 sm:p-8">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-mute">What this is not</h3>
            <ul className="mt-5 space-y-3">
              {notThis.map((n) => (
                <li key={n} className="flex items-center gap-3 text-[15px] text-ink-soft line-through decoration-violet-300 decoration-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-xs text-ink-mute no-underline">×</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-brand p-6 text-white sm:p-8">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-violet-200">Who we work with</h3>
            <p className="mt-3 text-sm leading-relaxed text-violet-100/85">
              Focused on companies with an established product or service, clear demand-generation needs and limited internal marketing capacity.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["B2B SaaS", "Technology businesses", "AI-native startups", "Growth-stage B2B"].map((c) => (
                <Chip key={c} dark>{c}</Chip>
              ))}
            </div>
            <div className="mt-6">
              <LinkButton href="/industries" variant="light">See who it&apos;s built for</LinkButton>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
