"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, CTA } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset transient nav UI on route change (deliberate reset-on-navigation).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-line bg-white/85 backdrop-blur-xl" : "bg-transparent",
      )}
      onMouseLeave={() => setMega(false)}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo dark={!scrolled && !open} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const isHome = !scrolled; // every page opens on a dark hero
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setMega(item.label === "Services")}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isHome ? "text-violet-100/80 hover:text-white" : "text-ink-soft hover:text-brand",
                  active && (isHome ? "text-white" : "text-brand"),
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={CTA.consult.href}
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_24px_-8px_rgba(69,19,154,0.7)] transition hover:bg-brand-700 sm:inline-flex"
          >
            Book a Consultation
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full border lg:hidden",
              !scrolled && !open ? "border-white/25 text-white" : "border-line text-ink",
            )}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Services mega menu (desktop) */}
      <div
        className={cn(
          "absolute inset-x-0 top-16 hidden border-b border-line bg-white shadow-xl transition-all duration-200 lg:block",
          mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-4 gap-1 px-8 py-6">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-xl p-3 transition hover:bg-violet-50">
              <span className="font-mono text-[11px] text-brand">{s.num}</span>
              <span className="mt-0.5 block text-sm font-semibold text-ink group-hover:text-brand">{s.name}</span>
              <span className="mt-1 block text-xs leading-snug text-ink-mute">{s.value}</span>
            </Link>
          ))}
          <Link href="/marketing-os" className="group rounded-xl bg-brand p-3 text-white">
            <span className="font-mono text-[11px] text-violet-200">System</span>
            <span className="mt-0.5 block text-sm font-semibold">One Marketing OS</span>
            <span className="mt-1 block text-xs leading-snug text-violet-100/80">See how all seven motions share context.</span>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white px-5 pb-10 pt-4 lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <ul className="divide-y divide-line">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="flex items-center justify-between py-4 text-lg font-medium text-ink">
                {item.label}
                <span className="text-brand">→</span>
              </Link>
              {item.label === "Services" && (
                <ul className="mb-3 grid gap-1 pl-3">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="block py-1.5 text-sm text-ink-soft">
                        <span className="mr-2 font-mono text-xs text-brand">{s.num}</span>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link href={CTA.primary.href} className="mt-6 flex justify-center rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white">
          {CTA.primary.label}
        </Link>
      </div>
    </header>
  );
}
