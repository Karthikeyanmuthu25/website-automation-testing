"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "done" | "error";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-mute focus:border-brand focus:ring-4 focus:ring-violet-100";

export function EnquiryForm({ kind = "consultation" }: { kind?: "consultation" | "newsletter" }) {
  const params = useSearchParams();
  const pre = params.get("service");
  const [picked, setPicked] = useState<string[]>(pre && services.some((s) => s.slug === pre) ? [pre] : []);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, kind, services: picked }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-3xl border border-violet-200 bg-violet-50 p-10 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand text-white">✓</div>
        <h3 className="font-display mt-5 text-2xl font-semibold text-brand-800">Thanks, we&apos;ve got it.</h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] text-ink-soft">
          A marketing specialist will review your details and reply within two working days with next steps.
        </p>
        <p className="mt-4 text-xs text-ink-mute">Prototype note: submissions are validated but not stored or emailed until a destination is connected.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">Name
          <input name="name" required autoComplete="name" className={cn(field, "mt-1.5")} placeholder="Your name" />
        </label>
        <label className="block text-sm font-medium text-ink">Work email
          <input name="email" type="email" required autoComplete="email" className={cn(field, "mt-1.5")} placeholder="you@company.com" />
        </label>
        <label className="block text-sm font-medium text-ink">Company
          <input name="company" required autoComplete="organization" className={cn(field, "mt-1.5")} placeholder="Company name" />
        </label>
        <label className="block text-sm font-medium text-ink">Website
          <input name="website" type="url" className={cn(field, "mt-1.5")} placeholder="https://" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-ink">Where do you want to grow? <span className="font-normal text-ink-mute">(choose any)</span></legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {services.map((s) => {
            const on = picked.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => setPicked((p) => (on ? p.filter((x) => x !== s.slug) : [...p, s.slug]))}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs font-semibold transition",
                  on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-soft hover:border-brand hover:text-brand",
                )}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="block text-sm font-medium text-ink">Tell us about your business and goals
        <textarea name="message" rows={5} className={cn(field, "mt-1.5 resize-y")} placeholder="What do you sell, who buys it, and what would a good next 6 months look like?" />
      </label>

      {/* honeypot */}
      <input type="text" name="nickname" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {status === "error" && <p role="alert" className="rounded-xl bg-violet-50 px-4 py-3 text-sm text-brand-800">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(69,19,154,0.7)] transition hover:bg-brand-700 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Build Your Agentic Marketing System"}
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <p className="text-xs text-ink-mute">We&apos;ll only use your details to respond to this enquiry.</p>
    </form>
  );
}
