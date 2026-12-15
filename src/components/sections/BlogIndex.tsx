"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { insightTopics, insightFormats, plannedInsights } from "@/content/os";
import { articles } from "@/content/articles";
import { cn } from "@/lib/cn";

export function BlogIndex() {
  const [topic, setTopic] = useState<string>("All");
  const [format, setFormat] = useState<string>("All");

  const published = useMemo(
    () =>
      articles
        .map((a) => ({ topic: a.topic, title: a.title, format: a.format, slug: a.slug, description: a.description }))
        .filter((p) => (topic === "All" || p.topic === topic) && (format === "All" || p.format === format.replace(/s$/, ""))),
    [topic, format],
  );
  const list = useMemo(() => {
    const publishedTitles = new Set(articles.map((a) => a.title));
    return plannedInsights
      .filter((p) => !publishedTitles.has(p.title))
      .filter((p) => (topic === "All" || p.topic === topic) && (format === "All" || p.format === format.replace(/s$/, "")));
  }, [topic, format]);

  const pill = (active: boolean) =>
    cn(
      "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
      active ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-soft hover:border-brand hover:text-brand",
    );

  return (
    <div>
      <div className="space-y-4">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">Topic</p>
          <div className="flex flex-wrap gap-2">
            {["All", ...insightTopics].map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={pill(topic === t)}>{t}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">Format</p>
          <div className="flex flex-wrap gap-2">
            {["All", ...insightFormats].map((t) => (
              <button key={t} type="button" aria-pressed={format === t} onClick={() => setFormat(t)} className={pill(format === t)}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {published.map((p) => (
          <li key={p.slug} className="flex flex-col rounded-3xl border border-line bg-white p-6 transition hover:border-brand">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">{p.topic}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">{p.format}</span>
            </div>
            <Link href={`/resources/blog/${p.slug}`} className="group">
              <h3 className="font-display mt-5 text-lg font-semibold leading-snug group-hover:text-brand">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>
              <span className="mt-6 inline-block font-mono text-[11px] uppercase tracking-wider text-brand">Read article →</span>
            </Link>
          </li>
        ))}
        {list.map((p) => (
          <li key={p.title} className="flex flex-col rounded-3xl border border-line bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-violet-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand">{p.topic}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">{p.format}</span>
            </div>
            <h3 className="font-display mt-5 text-lg font-semibold leading-snug">{p.title}</h3>
            <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-wider text-ink-mute">In development · coming soon</p>
          </li>
        ))}
        {published.length === 0 && list.length === 0 && (
          <li className="col-span-full rounded-3xl border-2 border-dashed border-violet-200 p-10 text-center text-sm text-ink-soft">
            Nothing planned for this combination yet. Case studies appear here once we have verified results to share.
          </li>
        )}
      </ul>
    </div>
  );
}
