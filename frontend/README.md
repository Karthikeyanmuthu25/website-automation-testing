# e-Idea — Agentic Marketing Agency (demo prototype)

A Next.js / TypeScript / Tailwind prototype built to show the management team what
e-Idea's public website could look like as an **Agentic Marketing Agency**: human-led,
Claude-powered, agent-driven. It is a demo for internal review, not the production site.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production build
```

## What's here

- **Pages**: Home, Services overview + 7 individual service pages (dynamic route),
  Marketing OS, Workflows, Technology, Industries, About, Insights, Contact.
- **Content model** (`src/content/`): `services.ts` (the 7 services, each with agents,
  deliverables, process, cross-motion connections, SEO copy), `os.ts` (OS layers,
  differentiators, process steps, FAQs, workflows, tech stack, industries, insights),
  `site.ts` (nav, CTAs, footer). Editing copy = editing these files; no page JSX needs
  to change.
- **Design system** (`src/components/ui`, `globals.css`): brand tokens (`#45139A`
  purple, white, charcoal, cool greys — no brown/beige/earth tones), `Section`,
  `Container`, `Button`/`PrimaryCTA`, `ServiceCard`, `Chip`.
- **Architecture visualizations** (`src/components/diagrams`): `OSStack` (6-layer
  Marketing OS, interactive), `MotionNetwork` (7 services around a shared-context hub,
  with cross-motion insight flows), `AgentConsole` (illustrative agent/human workflow
  log), `LearningLoop`, `RepoTree`, `WorkflowFlow`.
- **Animation**: [React Bits](https://reactbits.dev) components vendored into
  `src/components/reactbits/` (TS + Tailwind variants: Aurora, Particles, DotGrid,
  BlurText, ShinyText, GradientText, RotatingText, SpotlightCard, StarBorder, LogoLoop,
  FadeContent, AnimatedContent, Magnet, ScrollReveal, GlareHover, BorderGlow,
  DecryptedText, CountUp). These are **not our own code** — see
  `src/components/reactbits/LICENSE.md` (MIT + Commons Clause): fine to use as part of
  this site, not to resell/redistribute the components themselves.
- **SEO**: per-page `generateMetadata`/`metadata` with unique titles + descriptions,
  canonical URLs via `alternates.canonical`, Open Graph + Twitter cards, a generated
  OG image (`opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, and JSON-LD
  (Organization, WebSite, BreadcrumbList, Service, FAQPage, ItemList) via
  `src/components/ui/JsonLd.tsx`.
- **Contact**: `/contact` posts to `app/api/enquiry/route.ts`, which validates and
  acknowledges submissions. **It does not currently email or store anything** — wire
  your CRM/email provider into the `TODO` in that file before using this for real leads.

## Honesty guardrails (by design)

- No fabricated testimonials, client logos, or performance numbers anywhere.
- The homepage "Case studies and proof" section and the About page "Team" section are
  explicitly labelled as placeholders pending verified content.
- The Technology page and Marketing OS "Claude intelligence" layer describe
  capabilities plainly and note that availability depends on each client's setup —
  no overstated AI claims.

## Known gaps before this is a real production site

- Real photography/team bios, verified case studies, and a real logo (currently a
  simple generated mark) are still placeholders.
- The enquiry API needs a destination (CRM/email) connected.
- Analytics/consent tooling is not included.
- Content in `src/content/*.ts` should be reviewed by brand/legal before anything here
  is treated as final marketing claims.
