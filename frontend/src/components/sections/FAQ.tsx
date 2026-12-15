"use client";

import { useState } from "react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/content/os";
import { cn } from "@/lib/cn";

export function FAQ({ tone = "mist" }: { tone?: "mist" | "light" }) {
  const [open, setOpen] = useState<number | null>(0);
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Section tone={tone} id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader eyebrow="FAQ" title="Questions we expect from a founder." lead="If yours isn't here, ask us in the consultation." />
        <div className="divide-y divide-line rounded-3xl border border-line bg-white">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold leading-snug">{f.q}</span>
                    <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-brand transition-transform duration-300", isOpen && "rotate-45 bg-brand text-white")}>+</span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <JsonLd data={ld} />
    </Section>
  );
}
