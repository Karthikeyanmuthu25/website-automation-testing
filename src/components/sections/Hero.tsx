import Link from "next/link";
import Aurora from "@/components/reactbits/Aurora";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import RotatingText from "@/components/reactbits/RotatingText";
import FadeContent from "@/components/reactbits/FadeContent";
import LogoLoop from "@/components/reactbits/LogoLoop";
import { TiltFrame } from "@/components/ui/TiltFrame";
import { LinkButton, PrimaryCTA } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AgentConsole } from "@/components/diagrams/AgentConsole";
import { Stats } from "@/components/sections/Stats";
import { services } from "@/content/services";
import { CTA } from "@/content/site";

const claudeBlocks = ["Claude", "Claude Code", "CLAUDE.md", "Agent Skills", "Subagents", "MCP integrations", "Hooks & workflows", "GitHub version control"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-night pt-28 text-white sm:pt-36">
      {/* React Bits · Aurora */}
      <div className="absolute inset-0 -z-10 opacity-90">
        <Aurora colorStops={["#45139A", "#7340C8", "#2A0C60"]} amplitude={1.1} blend={0.6} speed={0.7} height={0.55} glow={0.7} mouseInteraction />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-night to-transparent" />

      <Container>
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
          <div>
            <FadeContent duration={800} blur>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                <ShinyText text="The Agentic Marketing Agency" color="#e7ddf8" shineColor="#ffffff" speed={3} className="font-mono text-[11px] uppercase tracking-[0.16em]" />
              </span>
            </FadeContent>

            <h1 className="font-display mt-7 text-[44px] font-semibold leading-[1.0] tracking-[-0.03em] sm:text-7xl lg:text-[76px]">
              <BlurText text="Your marketing team, powered by intelligent agents." delay={90} animateBy="words" direction="bottom" stepDuration={0.45} />
            </h1>

            <FadeContent delay={500} duration={900}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-violet-100/80">
                We build and manage Claude-powered marketing ecosystems that bring strategy, specialized agents and execution together in one connected marketing system.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <PrimaryCTA dark>{CTA.primary.label}</PrimaryCTA>
                <LinkButton href={CTA.os.href} variant="ghost" className="!text-white hover:!bg-white/10">
                  {CTA.os.label}
                </LinkButton>
              </div>
              <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300">
                Human-led marketing · Claude-powered intelligence · Agent-driven execution
              </p>
            </FadeContent>
          </div>

          <FadeContent delay={400} duration={1000}>
            <TiltFrame>
              <AgentConsole />
            </TiltFrame>
          </FadeContent>
        </div>

        {/* Supporting message + the seven services, visible on the homepage immediately */}
        <FadeContent delay={200} duration={900} className="border-t border-white/10 pb-12 pt-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-display text-xl font-medium text-white sm:text-2xl">
              One marketing ecosystem.{" "}
              <span className="inline-flex align-bottom text-violet-300">
                <RotatingText
                  texts={["Seven connected growth motions.", "One shared context.", "Specialists managing agents."]}
                  rotationInterval={3200}
                  staggerDuration={0.012}
                  splitBy="characters"
                  mainClassName="overflow-hidden"
                  elementLevelClassName=""
                />
              </span>
            </p>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group block rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 transition hover:border-violet-300/60 hover:bg-white/10"
                >
                  <span className="font-mono text-[10px] text-violet-300">{s.num}</span>
                  <span className="mt-0.5 block text-[13px] font-semibold leading-tight text-white">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </FadeContent>
      </Container>

      <Stats />

      {/* React Bits · LogoLoop (text capsules, no client logos) */}
      <div className="border-b border-white/10 bg-black/20 py-5">
        <LogoLoop
          speed={42}
          gap={14}
          logoHeight={34}
          fadeOut
          fadeOutColor="#0f0a1f"
          ariaLabel="Claude building blocks used in the Marketing OS"
          logos={claudeBlocks.map((t) => ({
            node: (
              <span className="inline-flex h-[34px] items-center rounded-full border border-white/15 px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-violet-200/90">
                {t}
              </span>
            ),
            title: t,
          }))}
        />
      </div>
    </section>
  );
}
