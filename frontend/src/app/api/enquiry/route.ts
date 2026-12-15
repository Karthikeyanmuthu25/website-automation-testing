import { NextResponse } from "next/server";

/**
 * Enquiry endpoint (prototype).
 * Validates and acknowledges submissions. To go live, forward `data` to your CRM / email
 * provider here (e.g. HubSpot Forms API, Resend, a webhook). Nothing is stored by default.
 */
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, n = 2000) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (clip(raw.nickname)) return NextResponse.json({ ok: true }); // honeypot: silently accept

  const data = {
    kind: raw.kind === "newsletter" ? "newsletter" : "consultation",
    name: clip(raw.name, 120),
    email: clip(raw.email, 200),
    company: clip(raw.company, 160),
    website: clip(raw.website, 300),
    services: Array.isArray(raw.services) ? raw.services.map((s) => clip(s, 60)).slice(0, 7) : [],
    message: clip(raw.message),
  };

  if (!data.name || !data.company) return NextResponse.json({ error: "Please add your name and company." }, { status: 422 });
  if (!emailRe.test(data.email)) return NextResponse.json({ error: "Please enter a valid work email." }, { status: 422 });

  // TODO: forward `data` to CRM / email provider.
  return NextResponse.json({ ok: true });
}
