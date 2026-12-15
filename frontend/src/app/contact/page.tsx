import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Book a Consultation",
  description:
    "Book a consultation with e-Idea to discuss your GTM strategy and what a Claude-powered, agent-driven marketing system could look like for your business.",
  path: "/contact",
});

const next = [
  { t: "We review your details", d: "A marketing specialist reads your enquiry and looks at your business before replying." },
  { t: "A focused consultation", d: "We discuss your goals, buyers and which marketing motions would matter most." },
  { t: "A system proposal", d: "If there's a fit, we outline the agents, workflows and the shape of your engagement." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's design your agentic marketing system."
        sub="Tell us about your business. A marketing specialist will reply within two working days."
      />
      <Section className="pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_80px_-40px_rgba(69,19,154,0.35)] sm:p-10">
            <h2 className="font-display text-2xl font-semibold">Book a consultation</h2>
            <p className="mb-8 mt-1 text-[15px] text-ink-soft">Discuss your GTM strategy with the team.</p>
            <Suspense fallback={<div className="h-96" />}>
              <EnquiryForm />
            </Suspense>
          </div>
          <aside className="space-y-8 lg:pt-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">What happens next</p>
              <ol className="mt-5 space-y-6">
                {next.map((n, i) => (
                  <li key={n.t} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-50 font-mono text-xs font-semibold text-brand">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-base font-semibold">{n.t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{n.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl bg-mist p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">Best suited to</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                B2B SaaS, technology, AI-native and growth-stage B2B companies with an established product and a need for consistent, connected marketing.
              </p>
            </div>
          </aside>
        </div>
      </Section>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact e-Idea", url: "https://eideacs.com/contact" },
        ]}
      />
    </>
  );
}
