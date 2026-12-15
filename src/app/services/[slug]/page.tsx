import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, services } from "@/content/services";
import { motionRoles } from "@/content/os";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { LinkButton, PrimaryCTA } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { WorkflowFlow } from "@/components/diagrams/WorkflowFlow";
import { pageMetadata, abs, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];
  const prev = services[(idx - 1 + services.length) % services.length];
  const hits = s.process.map((p, i) => (/approv|review|specialist|human|sales|agree/i.test(p.text) ? i : -1)).filter((i) => i >= 0);
  const humanSteps = hits.length ? hits : [2];
  const contact = `/contact?service=${encodeURIComponent(s.slug)}`;

  return (
    <>
      <PageHero eyebrow={s.hero.eyebrow} title={s.hero.headline} sub={s.hero.sub}
        aside={
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300">{motionRoles[s.slug]}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-violet-100/85">{s.positioning}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.capabilities.slice(0, 5).map((c) => <Chip key={c} dark>{c}</Chip>)}
            </ul>
            <p className="mt-5 text-xs text-violet-200/60">{s.agents.length} specialized agents · managed by human specialists</p>
          </div>
        }
      >
        <PrimaryCTA href={contact} dark>{s.cta.label}</PrimaryCTA>
        <LinkButton href="/marketing-os" variant="ghost" className="!text-white hover:!bg-white/10">How our Marketing OS works</LinkButton>
      </PageHero>

      {/* 1 · The problem */}
      <Section id="problem">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeader className="mb-0" eyebrow="The problem" title={s.problem.title} lead={s.problem.body} />
          <ul className="space-y-3 self-center">
            {s.problem.symptoms.map((p, i) => (
              <AnimatedContent key={p} distance={24} delay={i * 0.07} duration={0.7} threshold={0.2}>
                <li className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mist text-xs font-bold text-ink-mute">!</span>
                  <span className="text-[15px] leading-snug text-ink-2">{p}</span>
                </li>
              </AnimatedContent>
            ))}
          </ul>
        </div>
      </Section>

      {/* 2 · Who needs it */}
      <Section tone="mist" id="who">
        <SectionHeader eyebrow="Who needs it" title={s.whoNeedsIt.title} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.whoNeedsIt.items.map((it, i) => (
            <AnimatedContent key={it.label} distance={30} delay={i * 0.07} duration={0.8} threshold={0.15}>
              <div className="h-full rounded-3xl border border-line bg-white p-6">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="font-display mt-3 text-lg font-semibold leading-snug">{it.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.text}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </Section>

      {/* 3 · What we deliver */}
      <Section id="deliver">
        <SectionHeader eyebrow="What we deliver" title={`What you get with ${s.name}.`} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d, i) => (
            <AnimatedContent key={d.title} distance={30} delay={(i % 3) * 0.07} duration={0.8} threshold={0.1}>
              <SpotlightCard theme="light" spotlightColor="rgba(115,64,200,0.16)" className="h-full rounded-3xl border border-line bg-white !p-6">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-50 font-mono text-xs font-semibold text-brand">{i + 1}</span>
                <h3 className="font-display mt-4 text-lg font-semibold leading-snug">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.text}</p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
        <div className="mt-8">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">Capabilities covered</p>
          <ul className="flex flex-wrap gap-2">
            {s.capabilities.map((c) => <li key={c}><Chip>{c}</Chip></li>)}
          </ul>
        </div>
      </Section>

      {/* Sub-pages (sitemap: LinkedIn) */}
      {s.subPages && (
        <Section tone="mist" id="sub-services">
          <SectionHeader eyebrow="Inside this service" title="Three ways we apply it." />
          <div className="grid gap-4 md:grid-cols-3">
            {s.subPages.map((sp) => (
              <div key={sp.id} id={sp.id} className="scroll-mt-28 rounded-3xl border border-line bg-white p-7">
                <h3 className="font-display text-lg font-semibold">{sp.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{sp.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 4 · Our approach */}
      <Section tone={s.subPages ? "light" : "mist"} id="approach">
        <SectionHeader eyebrow="Our approach" title="How we think about it." />
        <div className="grid gap-6 md:grid-cols-3">
          {s.approach.map((a, i) => (
            <div key={a.title} className="border-t-2 border-brand pt-5">
              <span className="font-mono text-xs text-brand">0{i + 1}</span>
              <h3 className="font-display mt-2 text-xl font-semibold leading-snug">{a.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5 · Specialized agents */}
      <Section tone="dark" id="agents">
        <SectionHeader dark eyebrow="Specialized marketing agents" title={`${s.agents.length} agents, each with one job.`}
          lead="Each agent has defined responsibilities, instructions, skills, context access, tools, inputs, outputs and quality standards. They work from your client repository and are managed by our specialists." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.agents.map((a, i) => (
            <AnimatedContent key={a.name} distance={26} delay={(i % 3) * 0.06} duration={0.7} threshold={0.1}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-violet-300/50 hover:bg-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-mono text-xs font-semibold text-white">A{i + 1}</span>
                  <h3 className="font-display text-[15px] font-semibold leading-tight text-white">{a.name}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-violet-100/70">{a.role}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </Section>

      {/* 6 + 7 · Claude + Human */}
      <Section id="claude-human">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">How Claude supports the workflow</p>
            <p className="font-display mt-3 text-xl font-semibold leading-snug">{s.claude.intro}</p>
            <ul className="mt-6 space-y-5">
              {s.claude.points.map((p) => (
                <li key={p.label}>
                  <h3 className="text-sm font-semibold text-ink">{p.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-brand p-7 text-white sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-200">Human involvement</p>
            <p className="font-display mt-3 text-xl font-semibold leading-snug">{s.human.intro}</p>
            <ul className="mt-6 space-y-4">
              {s.human.points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-snug text-violet-50">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-200" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 8 · Execution process */}
      <Section tone="mist" id="process">
        <SectionHeader eyebrow="Execution process" title="How the work runs, week after week." />
        <WorkflowFlow steps={s.process.map((p) => p.step)} humanAt={humanSteps} />
        <ol className="mt-6 grid gap-3 md:grid-cols-5">
          {s.process.map((p) => (
            <li key={p.step} className="rounded-2xl bg-white p-4 text-sm leading-relaxed text-ink-soft">
              <span className="block font-semibold text-ink">{p.step}</span>
              {p.text}
            </li>
          ))}
        </ol>
      </Section>

      {/* Connected motions */}
      <Section id="connected">
        <SectionHeader eyebrow="Connected to the other motions" title="What this service shares with the rest of the system."
          lead="Insight does not stay in one channel. These are the flows that matter most for this service." />
        <div className="grid gap-4 md:grid-cols-3">
          {s.connects.map((c) => {
            const other = services.find((x) => x.slug === c.slug)!;
            return (
              <Link key={c.slug} href={`/services/${c.slug}`} className="group rounded-3xl border border-line bg-white p-6 transition hover:border-brand hover:shadow-[0_24px_60px_-30px_rgba(69,19,154,0.4)]">
                <span className="font-mono text-xs text-brand">{other.num} · {other.name}</span>
                <dl className="mt-4 space-y-3 text-sm">
                  <div><dt className="font-semibold text-ink">Gives</dt><dd className="mt-0.5 text-ink-soft">{c.give}</dd></div>
                  <div><dt className="font-semibold text-ink">Gets</dt><dd className="mt-0.5 text-ink-soft">{c.get}</dd></div>
                </dl>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 9 · Outcomes */}
      <Section tone="mist" id="outcomes">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeader className="mb-0" eyebrow="Expected business outcomes" title="What this should change for the business."
            lead="Outcomes depend on market, offer and execution. We agree measurable targets with you during onboarding rather than promising numbers up front." />
          <ul className="grid gap-3 self-center sm:grid-cols-2">
            {s.outcomes.map((o) => (
              <li key={o} className="flex gap-3 rounded-2xl bg-white p-5 text-[15px] leading-snug text-ink-2">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">✓</span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 10 · CTA */}
      <FinalCTA
        title={s.cta.label + "."}
        sub={s.cta.sub}
        secondary={{ label: "Explore all seven services", href: "/services" }}
      />

      <nav aria-label="More services" className="border-t border-white/10 bg-night">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8">
          {[["Previous", prev], ["Next", next]].map(([l, sv]) => {
            const x = sv as typeof prev;
            return (
              <Link key={x.slug} href={`/services/${x.slug}`} className={`group py-6 text-violet-100/80 transition hover:text-white ${l === "Next" ? "text-right" : ""}`}>
                <span className="font-mono text-[11px] uppercase tracking-wider text-violet-300">{l as string}</span>
                <span className="mt-1 block font-display text-base font-semibold">{x.num} · {x.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            description: s.seo.description,
            url: abs(`/services/${s.slug}`),
            provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
            audience: { "@type": "BusinessAudience", audienceType: "B2B SaaS, technology and growth-stage B2B companies" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${s.name} capabilities`,
              itemListElement: s.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c } })),
            },
          },
        ]}
      />
    </>
  );
}
