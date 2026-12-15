import { Section, SectionHeader } from "@/components/ui/Section";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { comparison } from "@/content/os";
import { cn } from "@/lib/cn";

export function Problem() {
  return (
    <Section tone="mist" id="problem">
      <SectionHeader
        eyebrow="The traditional agency problem"
        title="Agencies that “use AI” still run the same broken model."
        lead="Adding AI tools to an agency doesn't change how it operates. Context is lost between tasks, channels stay siloed and learning stays in people's heads. We built a different operating model instead."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {([
          ["traditional", comparison.traditional],
          ["agentic", comparison.agentic],
        ] as const).map(([k, c], idx) => (
          <AnimatedContent key={k} distance={40} direction="horizontal" reverse={idx === 0} duration={0.9} threshold={0.15}>
            <div
              className={cn(
                "h-full rounded-3xl border p-7 sm:p-9",
                k === "agentic" ? "border-brand bg-brand text-white shadow-[0_40px_100px_-40px_rgba(69,19,154,0.8)]" : "border-line bg-white",
              )}
            >
              <h3 className={cn("font-display text-xl font-semibold", k === "agentic" ? "text-white" : "text-ink")}>{c.title}</h3>
              <ul className="mt-6 space-y-4">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3.5">
                    <span
                      className={cn(
                        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold",
                        k === "agentic" ? "bg-white text-brand" : "bg-mist text-ink-mute",
                      )}
                      aria-hidden
                    >
                      {k === "agentic" ? "✓" : "–"}
                    </span>
                    <span className={cn("text-[15px] leading-snug", k === "agentic" ? "text-violet-50" : "text-ink-soft")}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </Section>
  );
}
