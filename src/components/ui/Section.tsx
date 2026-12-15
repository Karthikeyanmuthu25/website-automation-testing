import { cn } from "@/lib/cn";
import { Container } from "./Container";
import FadeContent from "@/components/reactbits/FadeContent";

type Tone = "light" | "mist" | "dark" | "brand";

const tones: Record<Tone, string> = {
  light: "bg-white text-ink",
  mist: "bg-mist text-ink",
  dark: "bg-night text-white",
  brand: "bg-brand text-white",
};

export function Section({
  id,
  tone = "light",
  className,
  children,
  bg,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  bg?: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative isolate overflow-hidden py-20 sm:py-28", tones[tone], className)}>
      {bg}
      <Container className="relative">{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em]",
        dark ? "text-violet-300" : "text-brand",
        className,
      )}
    >
      <span className={cn("h-px w-6", dark ? "bg-violet-300/60" : "bg-brand/50")} />
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  dark,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <FadeContent blur duration={900} className={cn("mb-12 max-w-3xl sm:mb-16", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow dark={dark} className={align === "center" ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
      <h2 className={cn("font-display mt-4 text-[32px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[42px] lg:text-[52px]", dark ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {lead && <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-violet-100/80" : "text-ink-soft")}>{lead}</p>}
    </FadeContent>
  );
}
