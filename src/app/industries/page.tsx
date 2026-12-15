import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { PrimaryCTA } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { industries } from "@/content/os";
import { getService } from "@/content/services";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries — B2B SaaS, AI & Technology, Growth-Stage B2B",
  description:
    "e-Idea is focused on B2B SaaS, AI and technology companies and growth-stage B2B businesses with an established product, clear demand-generation needs and limited internal marketing capacity.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Focused on companies we can genuinely move."
        sub="We don't claim to serve every industry equally. Agentic marketing works best where the product is established, the buyer is defined and the business is open to a new way of operating."
      >
        <PrimaryCTA dark />
      </PageHero>
      {industries.map((ind, i) => (
        <Section key={ind.id} id={ind.id} tone={i % 2 ? "mist" : "light"}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <SectionHeader className="mb-0" eyebrow={`0${i + 1} · ${ind.name}`} title={ind.headline} lead={ind.text} />
            <div className="space-y-5 self-center">
              <div className="rounded-3xl border border-line bg-white p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">Typical fit</p>
                <ul className="mt-3 space-y-2">
                  {ind.fit.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-ink-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{f}</li>
                  ))}
                </ul>
              </div>
              <AnimatedContent distance={24} duration={0.7} threshold={0.2}>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">Where we usually start</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ind.leads.map((slug) => {
                    const s = getService(slug)!;
                    return (
                      <Link key={slug} href={`/services/${slug}`}>
                        <Chip className="transition hover:border-brand hover:text-brand">{s.num} · {s.name}</Chip>
                      </Link>
                    );
                  })}
                </div>
              </AnimatedContent>
            </div>
          </div>
        </Section>
      ))}
      <Section tone="dark">
        <SectionHeader dark eyebrow="Ideal client profile" title="We're the right fit when…" />
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {[
            "You have an established product or service",
            "You need consistent, multi-channel marketing",
            "Your internal marketing capacity is limited",
            "You want connected GTM execution rather than isolated channels",
            "You're open to AI-native marketing operations",
            "You have clear marketing and demand-generation requirements",
          ].map((t) => (
            <li key={t} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-[15px] text-violet-50">{t}</li>
          ))}
        </ul>
      </Section>
      <FinalCTA />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
    </>
  );
}
