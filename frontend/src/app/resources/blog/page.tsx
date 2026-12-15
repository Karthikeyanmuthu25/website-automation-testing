import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";
import { insightFormats } from "@/content/os";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Blog — Agentic Marketing, Claude for Marketing & GTM Engineering",
  description:
    "Guides, playbooks and perspectives on agentic marketing, Claude for marketing, AI marketing agents, GTM engineering, SEO/AEO/GEO, signal-based outbound and LinkedIn-led GTM.",
  path: "/resources/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources · Blog"
        title="How agentic marketing actually works."
        sub="Guides and playbooks on agentic marketing, Claude for marketing, AI agents and GTM engineering, plus the planned programme we're still writing toward."
      />
      <Section>
        <SectionHeader eyebrow="Content hub" title="Topics we publish on." lead={`Formats: ${insightFormats.join(" · ")}.`} />
        <BlogIndex />
      </Section>
      <Section tone="mist" id="newsletter">
        <div className="grid items-center gap-8 rounded-3xl bg-brand p-8 text-white sm:p-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-200">Newsletter</p>
            <h2 className="font-display mt-3 text-3xl font-semibold">Get the first playbooks when they land.</h2>
            <p className="mt-3 text-violet-100/85">Tell us you&apos;re interested and we&apos;ll add you to the launch list.</p>
          </div>
          <div>
            <Link href="/contact?topic=newsletter" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand hover:bg-violet-50">
              Join the launch list →
            </Link>
          </div>
        </div>
      </Section>
      <FinalCTA />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Blog", path: "/resources/blog" },
        ])}
      />
    </>
  );
}
