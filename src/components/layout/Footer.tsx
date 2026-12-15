import Link from "next/link";
import { footerGroups, SITE } from "@/content/site";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { PrimaryCTA } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="bg-night text-violet-100/80">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              {SITE.category}. We build and operate Claude-powered marketing ecosystems for B2B SaaS and technology companies.
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-violet-300">
              Human-led · Claude-powered · Agent-driven
            </p>
            <div className="mt-8">
              <PrimaryCTA dark>Build Your System</PrimaryCTA>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {footerGroups.map((g) => (
              <div key={g.title}>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-violet-300">{g.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-violet-200/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Concept prototype for internal review. Proof, case studies and team details are placeholders until verified.</p>
        </div>
      </Container>
    </footer>
  );
}
