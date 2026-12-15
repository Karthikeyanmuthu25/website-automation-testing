# e-Idea Agentic Marketing Website — Context & Architecture

This document is the single reference for what this project is, how the codebase is
put together, and how to keep working on it — whether that's you in a terminal, or a
Claude Code session picking this up cold. Read this before making structural changes.

---

## 1. Business context — what this site is for

e-Idea Consultancy Services (existing site: eideacs.com) is repositioning from a
traditional digital marketing agency into an **Agentic Marketing Agency**. This
repo is a **prototype/demo website** built to show that repositioning to the
management team — it is not the production eideacs.com site.

**Positioning:** Human-led marketing. Claude-powered intelligence. Agent-driven
execution.

**Core offer — Managed Agentic Marketing:** e-Idea builds and operates a
Claude-powered marketing ecosystem per client: persistent client business context,
specialized marketing agents per function, connected workflows across motions, and
human specialists who manage agents, review quality, and approve what matters —
rather than manually executing every repetitive task themselves or just "using AI
tools" inside an unchanged process.

**Seven core services** (exact names, not generic categories):

| # | Service | Slug |
|---|---|---|
| 01 | LinkedIn-Led GTM | `linkedin-led-gtm` |
| 02 | Signal-Based Outbound | `signal-based-outbound` |
| 03 | SEO, AEO & GEO | `seo-aeo-geo` |
| 04 | Ad Engineering | `ad-engineering` |
| 05 | Partner-Led GTM | `partner-led-gtm` |
| 06 | Account-Based Marketing (ABM) | `abm` |
| 07 | Community & Event-Led GTM | `community-event-led-gtm` |

(Service 03 was renamed from "AIO" (AI Search Optimization) to "AEO" (Answer
Engine Optimization) — if you see "AIO" anywhere, it's stale and should be fixed.)

These seven are **not separate departments** — they share one underlying context
(ICP intelligence, positioning, campaign history, performance data, approved
learning) via a **Claude-powered Marketing OS**, described as six layers: Client
Context → Claude Intelligence & Orchestration → Marketing Agents → Human Agent
Management → Knowledge & Learning → Marketing Execution & Outcomes. An insight in
one motion (e.g. an objection surfaced in outbound) is meant to inform another
(e.g. LinkedIn content topics) — this cross-motion connection is a deliberate part
of the differentiation, not an afterthought.

**Design system non-negotiables:** primary purple `#45139A`, white, charcoal
`#171717`, light grey `#F5F5F7`, subtle violet accents. **No brown, beige, tan or
earth tones anywhere.** Premium/minimal/technology-oriented, not a generic agency
template — Attio/Linear-style conventions (bold display type, bento grids,
full-bleed statement sections), animated with vendored React Bits components.

**Honesty guardrails (by design, don't violate these when adding content):**
- No fabricated testimonials, client logos, or performance numbers anywhere.
- Case studies, team bios, and anything "in development" are explicitly labelled
  as placeholders — never presented as real.
- AI/Claude capability claims are described plainly, not oversold.

---

## 2. Repository map

There are **two GitHub repositories** carrying the same `frontend/` tree, kept in
sync by hand (they do not share git history — pushes are mirrored, not merged):

| Repo | Purpose | Branch | Local path (this session) |
|---|---|---|---|
| `Karthikeyanb2bmarketer/aiengineformarketing` | Primary dev repo | `claude/wizardly-gauss-3ha731` (required — push only here) | `/home/user/aiengineformarketing` |
| `Karthikeyanmuthu25/website-automation-testing` | Vercel-connected testing deploy | `main` | `/home/user/website-automation-testing` |

**Both repos now share this top-level layout:**

```
frontend/   The actual Next.js site — everything below lives here
backend/    Empty, reserved. See backend/README.md
database/   Empty, reserved. See database/README.md
README.md   Repo-level orientation (shorter than this file)
```

`aiengineformarketing` previously had an **unrelated** Create React App +
FastAPI/MongoDB scaffold at `frontend/`/`backend/` from an earlier, different
platform bootstrap — that was deleted; it was never wired to this project. If you
ever see CRA/FastAPI files reappear there, they don't belong.

**Vercel:** the `website-automation-testing` repo is connected to a Vercel project.
Because the app lives in `frontend/` (not the repo root), that Vercel project's
**Project Settings → Build and Deployment → Root Directory** must be set to
`frontend`, and **Framework Preset** should read **Next.js** (not "Other"). Both of
these are dashboard settings I cannot change from a coding session — if the live
URL 404s on routes that exist in the code, this is the first thing to check.

**Why two repos instead of one:** `aiengineformarketing` is the repo this Claude
Code session is scoped to and pushes to by default. `website-automation-testing`
was created later specifically so the user could connect it to Vercel for a live,
clickable testing deployment without touching the main dev repo's deploy settings.
There's no technical reason they must stay separate — just historical.

---

## 3. Frontend architecture

Stack: **Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind CSS
v4**. No database, no auth, no CMS — all content is authored directly in typed
TypeScript files under `src/content/`.

### 3.1 Content model (`frontend/src/content/`) — edit copy here, not in JSX

This is the most important thing to understand: **page copy is data, not markup.**
Changing what a page says is almost always an edit to one of these files, never
the `.tsx` page files themselves.

- **`services.ts`** — the 7 services. Each is a fully-authored object: slug, name,
  positioning, capabilities, named agents, SEO title/description, hero copy,
  problem/symptoms, who-needs-it, deliverables, approach, Claude's role, human's
  role, process steps, outcomes, and `connects` (cross-motion give/get pairs
  referencing other service slugs — this is what powers the "insight from one
  motion improves another" story). `getService(slug)` helper exported.
- **`os.ts`** — everything about the Marketing OS and shared cross-cutting
  content: `osLayers` (the 6 layers), `differentiators` (5, with `tags`),
  `processSteps` (7-step delivery process), `comparison` (traditional vs agentic
  agency), `crossMotionInsights`, `motionRoles`, `faqs`, `workflows` (per-service
  step sequences), `techStack`, `industries`, `insightTopics`/`insightFormats`/
  `plannedInsights` (the "coming soon" editorial backlog).
- **`articles.ts`** — the published long-form Resources/Blog content. Typed
  `Article[]`: slug, topic, format, title, description, publishedAt,
  readingMinutes, `sections[]` (heading + paragraphs + optional list),
  `takeaways[]`, `relatedServices[]` (service slugs), `relatedOsLayers[]`.
  `getArticle(slug)` helper exported. Currently 5 articles published; see §3.4.
- **`site.ts`** — `SITE` (name/url/tagline/description), `CTA` (the standard CTA
  labels/hrefs used everywhere), `nav` (top nav items), `footerGroups` (footer
  link columns).

### 3.2 Routes (`frontend/src/app/`)

```
/                             Homepage (src/app/page.tsx)
/services                     Services overview (all 7, ICP-matching cards)
/services/[slug]              One of the 7 service pages (generateStaticParams)
/resources                    Resources hub — format categories (Blog live, rest "coming soon")
/resources/blog               Blog index — lists published + planned articles
/resources/blog/[slug]        One article (generateStaticParams)
/marketing-os                 The 6-layer Marketing OS explained
/workflows                    Per-service workflow step sequences
/technology                   Tech stack (Claude ecosystem, agents, automation, integrations, data)
/industries                   ICP: B2B SaaS, AI & Technology, Growth-Stage B2B
/about                        Company story, philosophy, placeholder team section
/contact                      Enquiry form
/api/enquiry                  POST handler for the contact form (route.ts)
sitemap.xml, robots.txt, opengraph-image, icon.svg   Next.js file-convention SEO/meta
```

Every page/route follows the same SEO pattern via `src/lib/seo.ts`:
`pageMetadata()` for title/description/canonical/OG/Twitter, `breadcrumbLd()` and
other JSON-LD builders rendered through `src/components/ui/JsonLd.tsx`. Service and
article pages add their own structured data (`Service`, `Article`,
`BreadcrumbList`).

### 3.3 Components (`frontend/src/components/`)

- **`ui/`** — primitives: `Section`/`SectionHeader`/`Eyebrow` (tone variants:
  light/mist/dark/brand), `Container`, `Button` (`LinkButton`, `Arrow`),
  `PrimaryCTA` (separate file — it's a client component wrapping `Magnet`, kept
  out of `Button.tsx` to avoid a server/client boundary error), `Chip`,
  `ServiceCard` (has a `featured` variant for bento layouts), `TiltFrame`
  (custom cursor-reactive tilt/glare wrapper — not a React Bits component),
  `JsonLd`.
- **`layout/`** — `Header` (sticky, scroll-aware, mega-menu for Services),
  `Footer`, `Logo` (a simple generated mark, not a real brand logo).
- **`sections/`** — one component per homepage/page section: `Hero`, `Stats`
  (real counts computed from content, not invented numbers), `CoreOffer`,
  `Problem`, `HowItWorks`, `Differentiators`, `Manifesto` (reusable full-bleed
  scroll statement), `ServicePillars` (bento grid on homepage, uniform grid on
  `/services`), `Connected`, `OSSection`, `HumanAgent`, `ProcessTimeline`,
  `Proof` (placeholder case studies, clearly labelled), `FAQ`, `FinalCTA`,
  `PageHero` (shared dark hero for inner pages), `BlogIndex`, `EnquiryForm`.
- **`diagrams/`** — the architecture visualizations: `OSStack` (interactive
  6-layer stack), `MotionNetwork` (7 services radiating from a shared "Marketing
  OS" hub, animates between cross-motion insight pairs), `AgentConsole`
  (illustrative agent/human workflow log — explicitly labelled illustrative),
  `LearningLoop`, `RepoTree` (illustrative client-context file tree),
  `WorkflowFlow` (per-service process flow, column count driven by a `--n` CSS
  var since step counts vary 4–6).
- **`reactbits/`** — **third-party code**, vendored from reactbits.dev (MIT +
  Commons Clause — see `LICENSE.md` in that folder: fine to use as part of this
  site, not to resell/redistribute the components themselves). This folder is
  excluded from ESLint (`eslint.config.mjs` `globalIgnores`) because it's not our
  code. Components in use: Aurora, Particles, DotGrid, LightRays, BlurText,
  ShinyText, GradientText, RotatingText, CountUp, ScrollReveal, DecryptedText,
  SpotlightCard, BorderGlow, FadeContent, AnimatedContent, Magnet, StarBorder,
  LogoLoop, GlareHover.

### 3.4 Resources / Blog subsystem

Originally built as `/insights`, restructured to `/resources` (hub) +
`/resources/blog` (index) + `/resources/blog/[slug]` (articles) to match the
original information architecture (Resources: Blog, Guides, Playbooks, Templates,
Case Studies, Newsletter). Only **Blog** is live today — the other five formats
show as "coming soon" cards on `/resources`. The 5 published articles (in
`articles.ts`) cover: what makes marketing "agentic", CLAUDE.md for marketing
teams, connecting the seven GTM motions, SEO/AEO/GEO overlap, and choosing buying
signals. `insightTopics`/`plannedInsights` in `os.ts` track the remaining
not-yet-written editorial backlog — `BlogIndex.tsx` filters out any planned entry
whose title matches an already-published article, so nothing is listed twice.

### 3.5 Design system tokens (`frontend/src/app/globals.css`)

Tailwind v4 `@theme inline` tokens: `--color-brand` (#45139A + 700/800/900
shades), `--color-violet-25…500`, `--color-ink/-2/-soft/-mute`, `--color-mist`,
`--color-line`, `--color-night`. Fonts via `next/font/google`: Inter
(`--font-sans`), Sora (`--font-display`), Geist Mono (`--font-mono`). Custom
keyframes: `pulse-ring`, `flow`, `float`. Respects `prefers-reduced-motion`
globally. **Never introduce brown/beige/tan/earth tones** — this is an explicit
client requirement, not a style preference.

### 3.6 Contact form

`/contact` → `EnquiryForm.tsx` (client component, reads `?service=` /
`?topic=` query params to preselect a chip) → POSTs JSON to
`frontend/src/app/api/enquiry/route.ts`, which validates (name/company required,
email regex) and has a honeypot field, but **does not currently email or persist
anything** — there's a `TODO` marking where a CRM/email provider integration
would go.

---

## 4. Running and verifying the site

From inside **`frontend/`** (not the repo root):

```bash
npm install
npm run dev          # http://localhost:3000 (or pass -p <port>)
npm run lint          # ESLint — must be clean before pushing
npx tsc --noEmit       # Typecheck — must be clean before pushing
npm run build          # Production build — must succeed before pushing
```

Standard verification sequence after any change: `lint` → `tsc --noEmit` →
`build`. All three should be clean before committing. For visual changes, run
`npm run dev`, screenshot with a headless Playwright script (full-page, scrolled
first to trigger scroll-animations), and actually look at the output — don't
assume a build passing means the page looks right.

---

## 5. Managing this project going forward

### Option A — one Claude Code session, one repo path at a time

This is how the project has been built so far. A session works inside
`/home/user/aiengineformarketing/frontend` (or `/home/user/website-automation-testing/frontend`
for the other repo), edits files directly, runs the verification sequence above,
then commits and pushes **from inside the repo root** (`cd` up one level — git
commands run from `aiengineformarketing/`, not `aiengineformarketing/frontend/`).

Because the two repos don't share git history, **a change has to be applied and
committed twice** — once per repo. The pattern used throughout this project:

```bash
# 1. Make the change in aiengineformarketing/frontend/ first, verify it builds.
# 2. Mirror the same source edit into website-automation-testing/frontend/
#    (either re-run the same sed/edit commands, or rsync/tar the tree across
#    when the change touches many files):
cd /home/user/aiengineformarketing/frontend
tar --exclude='./node_modules' --exclude='./.next' -cf - . \
  | (cd /home/user/website-automation-testing/frontend && tar -xf -)

# 3. Commit + push each repo separately, same commit message, same attribution trailer.
cd /home/user/aiengineformarketing && git add -A && git commit -m "..." && git push
cd /home/user/website-automation-testing && git add -A && git commit -m "..." && git push
```

If the two repos drift (a change lands in one but not the other), that's the bug
to look for first when something "looks different" between the dev checkout and
the live Vercel URL.

### Option B — two terminals, side by side

If working outside Claude Code (or alongside it), the natural split is:

- **Terminal 1** — `cd /home/user/aiengineformarketing/frontend && npm run dev`
  — a live dev server to look at while editing content in `src/content/*.ts`.
- **Terminal 2** — free for `git status`/`git diff`/lint/build/push commands, or
  for working the same change into the `website-automation-testing` checkout so
  it doesn't fall out of sync.

Either terminal can also just drive a second Claude Code session scoped to the
other repo, if you'd rather delegate the mirroring step than do it by hand.

### Keeping the two repos honestly in sync

There is no automated sync — it's manual, by design, because the two repos serve
different purposes (primary dev vs. Vercel testing). Before starting new work,
it's worth confirming both are at the commit you expect:

```bash
cd /home/user/aiengineformarketing && git log --oneline -1
cd /home/user/website-automation-testing && git log --oneline -1
```

If someone asks "is X live," check which repo/branch they mean — "live" usually
means `website-automation-testing` → `main` → Vercel, not the dev repo.

### Vercel deploy checklist (one-time, dashboard-only — not fixable from a coding session)

1. Project Settings → Build and Deployment → **Root Directory** = `frontend`
2. Same page → **Framework Preset** = `Next.js` (not "Other")
3. `frontend/vercel.json` already declares `framework: "nextjs"` plus install/build/dev
   commands and security/cache headers — don't duplicate these in the dashboard,
   just make sure Root Directory points at the folder that contains it.
4. Redeploy after any of the above changes (push a commit, or use the dashboard's
   Redeploy button).

---

## 6. What's still a placeholder (don't present as finished/real)

- Case studies and performance numbers on the homepage "Proof" section — clearly
  labelled, pending verified client results.
- The About page "Our team" section — dashed borders, "Profile placeholder."
- The logo — a simple generated mark, not a real brand asset.
- The contact form backend — validates but doesn't email/store (see `backend/`
  reservation for where a real integration would live).
- 5 of the 6 Resources formats (Guides, Playbooks, Templates, Case Studies,
  Newsletter) — explicitly "coming soon," only Blog is populated.
- Content in `src/content/*.ts` should get a brand/legal review before being
  treated as final marketing claims — it was written to the master prompt's
  spec, but hasn't been reviewed by e-Idea's team.
