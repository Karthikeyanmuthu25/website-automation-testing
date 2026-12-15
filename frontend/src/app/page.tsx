import { Hero } from "@/components/sections/Hero";
import { CoreOffer } from "@/components/sections/CoreOffer";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Differentiators } from "@/components/sections/Differentiators";
import { Manifesto } from "@/components/sections/Manifesto";
import { ServicePillars } from "@/components/sections/ServicePillars";
import { Connected } from "@/components/sections/Connected";
import { OSSection } from "@/components/sections/OSSection";
import { HumanAgent } from "@/components/sections/HumanAgent";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Proof } from "@/components/sections/Proof";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
  title: "e-Idea — Agentic Marketing Agency | Claude-Powered Marketing Ecosystems",
  description:
    "Your marketing team, powered by intelligent agents. e-Idea builds and manages Claude-powered marketing ecosystems for B2B SaaS and technology companies: seven connected growth motions, one Marketing OS.",
  path: "/",
  }),
  title: { absolute: "e-Idea — Agentic Marketing Agency | Claude-Powered Marketing Ecosystems" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoreOffer />
      <Problem />
      <HowItWorks />
      <Differentiators />
      <Manifesto text="Specialists set the strategy. Claude reasons over your business context. Specialized agents execute every day. Nothing moves without a human decision." />
      <ServicePillars />
      <Connected tone="mist" />
      <OSSection />
      <HumanAgent />
      <ProcessTimeline />
      <Proof />
      <FAQ />
      <FinalCTA />
    </>
  );
}
