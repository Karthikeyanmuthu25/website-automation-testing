import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { WorkflowFlow } from "@/components/diagrams/WorkflowFlow";
import { JsonLd } from "@/components/ui/JsonLd";
import { Arrow, PrimaryCTA } from "@/components/ui/Button";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { workflows } from "@/content/os";
import { getService } from "@/content/services";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Marketing Workflows — How Each Motion Runs",
  description:
    "The seven connected workflows behind e-Idea's agentic marketing services: content engineering, LinkedIn GTM, outbound, SEO & GEO, paid ads, partner GTM and ABM, each with human checkpoints.",
  path: "/workflows",
});

export default function WorkflowsPage() {
  return (
    <>
      <PageHero
        eyebrow="Workflows"
        title="Documented workflows, not improvised prompts."
        sub="Every motion runs on a defined workflow. Agents do the repeatable steps, specialists approve at the checkpoints, and every run teaches the next one."
      >
        <PrimaryCTA dark />
      </PageHero>
      <Section>
        <SectionHeader eyebrow="Seven workflows" title="From context to outcome, step by step."
          lead="Highlighted steps are human checkpoints. These are illustrative standard flows; each is adapted to the client during system design." />
        <div className="space-y-10">
          {workflows.map((w, i) => {
            const sv = getService(w.service)!;
            const humanAt = [Math.min(2, w.steps.length - 1), w.steps.length - 2];
            return (
              <AnimatedContent key={w.id} distance={34} duration={0.8} threshold={0.1}>
                <article id={w.id} className="scroll-mt-28">
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-brand">Workflow {String(i + 1).padStart(2, "0")}</span>
                      <h3 className="font-display mt-1 text-2xl font-semibold">{w.name}</h3>
                      <p className="mt-1 max-w-2xl text-[15px] text-ink-soft">{w.purpose}</p>
                    </div>
                    <Link href={`/services/${sv.slug}`} className="group inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      {sv.name} <Arrow />
                    </Link>
                  </div>
                  <WorkflowFlow steps={w.steps} humanAt={humanAt} />
                </article>
              </AnimatedContent>
            );
          })}
        </div>
      </Section>
      <FinalCTA title="Want these workflows running for your business?" sub="We'll show how the right workflows map to your goals in a consultation." />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Workflows", path: "/workflows" }])} />
    </>
  );
}
