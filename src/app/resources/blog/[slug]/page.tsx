import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, articles } from "@/content/articles";
import { getService } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { LinkButton, PrimaryCTA } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import FadeContent from "@/components/reactbits/FadeContent";
import { pageMetadata, abs, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    ...pageMetadata({ title: a.title, description: a.description, path: `/resources/blog/${a.slug}` }),
    openGraph: {
      type: "article",
      siteName: SITE.name,
      title: `${a.title} | ${SITE.short}`,
      description: a.description,
      url: `/resources/blog/${a.slug}`,
      locale: "en_US",
      publishedTime: a.publishedAt,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const idx = articles.findIndex((x) => x.slug === a.slug);
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 2).length
    ? [articles[(idx + 1) % articles.length], articles[(idx + 2) % articles.length]].filter((x) => x.slug !== a.slug)
    : [];
  const relatedServices = a.relatedServices.map((s) => getService(s)).filter(Boolean);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.publishedAt,
    dateModified: a.publishedAt,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name },
    mainEntityOfPage: abs(`/resources/blog/${a.slug}`),
  };

  return (
    <>
      <PageHero eyebrow={`${a.topic} · ${a.format}`} title={a.title} sub={a.dek} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <FadeContent>
            <div className="flex flex-wrap items-center gap-3 border-b border-line pb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
              <span>{formatDate(a.publishedAt)}</span>
              <span aria-hidden>·</span>
              <span>{a.readingMinutes} min read</span>
              <span aria-hidden>·</span>
              <span>{a.format}</span>
            </div>
          </FadeContent>

          <article className="mt-10 space-y-10">
            {a.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.01em] text-ink">{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 text-[17px] leading-relaxed text-ink-soft">{p}</p>
                ))}
                {sec.list && (
                  <ul className="mt-4 space-y-3">
                    {sec.list.map((item, i) => (
                      <li key={i} className="flex gap-3 text-[17px] leading-relaxed text-ink-soft">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          <div className="mt-12 rounded-3xl border border-violet-200 bg-violet-25 p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">Key takeaways</p>
            <ul className="mt-4 space-y-3">
              {a.takeaways.map((t, i) => (
                <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <span className="font-display font-semibold text-brand">{i + 1}.</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {relatedServices.length > 0 && (
            <div className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">Related services</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {relatedServices.map((s) => (
                  <Link key={s!.slug} href={`/services/${s!.slug}`}>
                    <Chip className="transition hover:border-brand hover:text-brand">{s!.name} →</Chip>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-10">
            <PrimaryCTA href="/contact?topic=insights">Build your agentic marketing system</PrimaryCTA>
            <LinkButton href="/resources/blog" variant="secondary">All articles</LinkButton>
          </div>
        </div>
      </Section>

      {more.length > 0 && (
        <Section tone="mist">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">More insights</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {more.map((m) => (
              <Link
                key={m.slug}
                href={`/resources/blog/${m.slug}`}
                className="flex flex-col rounded-3xl border border-line bg-white p-7 transition hover:border-brand"
              >
                <span className="rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">{m.topic}</span>
                <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-ink">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.description}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <FinalCTA />
      <JsonLd
        data={[
          articleLd,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Blog", path: "/resources/blog" },
            { name: a.title, path: `/resources/blog/${a.slug}` },
          ]),
        ]}
      />
    </>
  );
}
