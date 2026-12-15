import { PageHero } from "@/components/sections/PageHero";
import { ServicePillars } from "@/components/sections/ServicePillars";
import { Connected } from "@/components/sections/Connected";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { LinkButton, PrimaryCTA } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/services";
import { pageMetadata, abs, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services — Seven Connected Agentic Marketing Motions",
  description:
    "Seven agent-powered marketing services run on one Claude-powered Marketing OS: LinkedIn-Led GTM, Signal-Based Outbound, SEO/AEO/GEO, Ad Engineering, Partner-Led GTM, ABM and Community & Event-Led GTM.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Seven growth motions. One operated marketing system."
        sub="Every service has its own specialized agents and workflows. All seven share the same client context, so the system gets smarter across channels, not just within one."
      >
        <PrimaryCTA dark />
        <LinkButton href="/marketing-os" variant="ghost" className="!text-white hover:!bg-white/10">See how our Marketing OS works</LinkButton>
      </PageHero>

      <ServicePillars detailed heading={false} />

      <Section tone="mist">
        <SectionHeader
          eyebrow="Where to start"
          title="Start with one or two motions. Add more as the system learns."
          lead="Most clients begin where growth is most urgent. Because every motion draws on the same repository, each addition starts with context instead of from scratch."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Need pipeline conversations", d: "Start with Signal-Based Outbound and LinkedIn-Led GTM.", s: ["signal-based-outbound", "linkedin-led-gtm"] },
            { t: "Need long-term visibility", d: "Start with SEO, AEO & GEO, supported by Ad Engineering.", s: ["seo-aeo-geo", "ad-engineering"] },
            { t: "Selling to larger accounts", d: "Start with ABM, supported by Partner-Led and Event-Led GTM.", s: ["abm", "partner-led-gtm", "community-event-led-gtm"] },
          ].map((x) => (
            <div key={x.t} className="rounded-3xl border border-line bg-white p-7">
              <h3 className="font-display text-lg font-semibold">{x.t}</h3>
              <p className="mt-2 text-[15px] text-ink-soft">{x.d}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {x.s.map((slug) => {
                  const sv = services.find((s) => s.slug === slug)!;
                  return (
                    <a key={slug} href={`/services/${slug}`} className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-violet-100">
                      {sv.num} · {sv.name}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Connected />
      <FinalCTA />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "e-Idea agentic marketing services",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.name,
              url: abs(`/services/${s.slug}`),
            })),
          },
        ]}
      />
    </>
  );
}
