import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-[0_8px_30px_-8px_rgba(69,19,154,0.6)] hover:bg-brand-700",
  secondary: "border border-ink/15 bg-white text-ink hover:border-brand hover:text-brand",
  ghost: "text-brand hover:bg-violet-50",
  light: "bg-white text-brand hover:bg-violet-50",
};

export const Arrow = ({ className }: { className?: string }) => (
  <svg className={cn("h-4 w-4 transition-transform duration-300 group-hover:translate-x-1", className)} viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export { PrimaryCTA } from "./PrimaryCTA";
