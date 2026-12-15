import { PageHero } from "@/components/sections/PageHero";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="That page isn't part of the system." sub="Try the services overview or see how the Marketing OS fits together.">
      <LinkButton href="/services" variant="light">Explore Our Services</LinkButton>
      <LinkButton href="/" variant="ghost" className="!text-white hover:!bg-white/10">Back to home</LinkButton>
    </PageHero>
  );
}
