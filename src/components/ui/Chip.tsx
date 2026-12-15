import { cn } from "@/lib/cn";

export function Chip({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium",
        dark ? "border-white/15 bg-white/5 text-violet-50" : "border-line bg-white text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
