"use client";

import { useEffect, useRef, useState } from "react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { processSteps } from "@/content/os";
import { cn } from "@/lib/cn";

export function ProcessTimeline({ tone = "mist" }: { tone?: "mist" | "light" }) {
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i);
            setReached((r) => Math.max(r, i + 1));
          }
        });
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0.2 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <Section tone={tone} id="process">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            className="mb-0"
            eyebrow="Our delivery process"
            title="How Managed Agentic Marketing works."
            lead="Seven steps from understanding your business to a system that keeps getting better. The last step feeds back into the first."
          />
        </div>
        <ol className="relative">
          <span aria-hidden className="absolute bottom-3 left-[19px] top-3 w-px bg-line" />
          <span
            aria-hidden
            className="absolute left-[19px] top-3 w-px bg-brand transition-all duration-700"
            style={{ height: `calc(${(reached / processSteps.length) * 100}% - 12px)` }}
          />
          {processSteps.map((s, i) => {
            const on = i < reached;
            return (
              <li
                key={s.n}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="relative flex gap-6 pb-10 last:pb-0"
              >
                <span
                  className={cn(
                    "relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border font-mono text-xs font-semibold transition-all duration-500",
                    on ? "border-brand bg-brand text-white shadow-[0_0_0_6px_rgba(69,19,154,0.1)]" : "border-line bg-white text-ink-mute",
                  )}
                >
                  {s.n}
                </span>
                <div className={cn("pt-1.5 transition-opacity duration-500", on ? "opacity-100" : "opacity-50")}>
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-1.5 max-w-lg text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
