import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="e-Idea — home" className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-brand">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
          <path d="M6 7h12M6 12h8M6 17h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="19" cy="12" r="1.8" fill="#b494e6" />
        </svg>
      </span>
      <span className={cn("font-display text-[17px] font-semibold tracking-tight", dark ? "text-white" : "text-ink")}>
        e-Idea
        <span className={cn("ml-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em]", dark ? "text-violet-300" : "text-brand")}>
          Agentic
        </span>
      </span>
    </Link>
  );
}
