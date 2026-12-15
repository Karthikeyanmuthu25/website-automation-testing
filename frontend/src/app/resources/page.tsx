import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";
import { articles } from "@/content/articles";

export const metadata = pageMetadata({
  title: "Resources — Agentic Marketing Guides, Playbooks & Blog",
  description:
    "Resources on agentic marketing: a growing blog of guides and playbooks, with templates and case studies planned as we have verified results to share.",
  path: "/resources",
});

const formats = [
  {
    name: "Blog",
    status: "live" as const,
    href: "/resources/blog",
    text: `${articles.length} articles published so far on agentic marketing, Claude for marketing and GTM engineering.`,
  },
  { name: "Guides", status: "soon" as const, text: "Longer, structured walkthroughs of how a specific part of the system works." },
  { name: "Playbooks", status: "soon" as const, text: "Step-by-step operating playbooks for running a specific marketing motion." },
  { name: "Templates", status: "soon" as const, text: "Reusable starting points: context files, briefs and workflow structures." },
  { name: "Case Studies", status: "soon" as const, text: "Published once we have verified, client-approved results to share — not before." },
  { name: "Newsletter", status: "soon" as const, text: "A regular note on what we're learning as we run this system for clients." },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides, playbooks and proof for agentic marketing."
        sub="Everything we publish on how agentic marketing actually works — starting with the blog, with guides, playbooks, templates, case studies and a newsletter planned alongside it."
      />
      <Section>
        <SectionHeader eyebrow="Formats" title="Where to start." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {formats.map((f) => (
            <div key={f.name} className="flex flex-col rounded-3xl border border-line bg-white p-7">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-ink">{f.name}</h3>
                <span
                  className={
                    f.status === "live"
                      ? "rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand"
                      : "rounded-full bg-mist px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-mute"
                  }
                >
                  {f.status === "live" ? "Live" : "Coming soon"}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.text}</p>
              {f.href && (
                <Link href={f.href} className="mt-6 inline-flex font-mono text-[11px] uppercase tracking-wider text-brand">
                  Visit the blog →
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <LinkButton href="/resources/blog" variant="secondary">Browse the blog</LinkButton>
        </div>
      </Section>
      <FinalCTA />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }])} />
    </>
  );
}
