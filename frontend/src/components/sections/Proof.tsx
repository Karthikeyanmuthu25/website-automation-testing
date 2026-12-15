import { Section, SectionHeader } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";

const slots = [
  { n: "01", focus: "B2B SaaS · Founder-led growth", motions: "LinkedIn-Led GTM · Signal-Based Outbound" },
  { n: "02", focus: "AI-native startup · Category visibility", motions: "SEO, AIO & GEO · Community & Event-Led GTM" },
  { n: "03", focus: "Growth-stage B2B · Account focus", motions: "ABM · Ad Engineering · Partner-Led GTM" },
];

export function Proof() {
  return (
    <Section id="proof">
      <SectionHeader
        eyebrow="Case studies and proof"
        title="Proof goes here, once it's verified."
        lead="We don't publish invented testimonials, client logos or performance numbers. These slots are reserved for verified case studies as engagements complete."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {slots.map((s) => (
          <div key={s.n} className="flex flex-col rounded-3xl border-2 border-dashed border-violet-200 bg-violet-25 p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-brand">Case study {s.n}</span>
              <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-mute">Placeholder</span>
            </div>
            <h3 className="font-display mt-5 text-lg font-semibold">{s.focus}</h3>
            <dl className="mt-5 space-y-3 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">Motions used</dt>
                <dd className="mt-0.5 text-ink-soft">{s.motions}</dd>
              </div>
              {["The challenge", "What the system did", "Verified outcome"].map((f) => (
                <div key={f}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">{f}</dt>
                  <dd className="mt-1 h-3 w-4/5 rounded bg-violet-100" />
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <LinkButton href="/contact" variant="secondary">Be an early engagement</LinkButton>
        <p className="text-sm text-ink-mute">Early clients help shape the first published results.</p>
      </div>
    </Section>
  );
}
