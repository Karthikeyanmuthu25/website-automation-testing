import BlurText from "@/components/reactbits/BlurText";
import FadeContent from "@/components/reactbits/FadeContent";
import DotGrid from "@/components/reactbits/DotGrid";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";

export function PageHero({
  eyebrow,
  title,
  sub,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night pb-16 pt-32 text-white sm:pb-24 sm:pt-40">
      <div className="absolute inset-0 -z-10 opacity-70">
        <DotGrid dotSize={3} gap={30} baseColor="#2b1a52" activeColor="#9468da" proximity={160} />
      </div>
      <div className="absolute -top-40 left-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand/50 blur-[120px]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-night to-transparent" />
      <Container>
        <div className={aside ? "grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]" : ""}>
          <div className="max-w-3xl">
            <FadeContent blur duration={700}>
              <Eyebrow dark>{eyebrow}</Eyebrow>
            </FadeContent>
            <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.06] sm:text-6xl">
              <BlurText text={title} delay={70} animateBy="words" direction="bottom" stepDuration={0.4} />
            </h1>
            {sub && (
              <FadeContent delay={350} duration={900}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-violet-100/80">{sub}</p>
              </FadeContent>
            )}
            {children && (
              <FadeContent delay={500} duration={900} className="mt-9 flex flex-wrap items-center gap-4">
                {children}
              </FadeContent>
            )}
          </div>
          {aside && <FadeContent delay={400} duration={1000}>{aside}</FadeContent>}
        </div>
      </Container>
    </section>
  );
}
