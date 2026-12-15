# website-automation-testing

e-Idea's Agentic Marketing Agency website — a testing/demo deployment, not the production
domain. The repo is organized as three top-level folders so a backend and database can be
added later without reshuffling the frontend:

```
frontend/   Next.js site (the only part that exists today — see frontend/README.md)
backend/    Reserved for a standalone API / automation service (none yet)
database/   Reserved for schema, migrations and seed data (none yet)
```

## Current state

- **frontend/** — the full Next.js 16 / TypeScript / Tailwind site. This is what's
  deployed to Vercel. See `frontend/README.md` for what's inside, how to run it, and
  what's still a placeholder.
- **backend/** — empty. The contact form's `/api/enquiry` route currently lives inside
  `frontend/src/app/api/enquiry/route.ts` as a Next.js API route (it validates
  submissions but doesn't email or store anything yet). If this grows into a real
  service — CRM sync, content automation, a database-backed API — it belongs here
  instead of inside the frontend.
- **database/** — empty. Reserved for whatever stores leads, content, or automation
  state once there's a backend that needs one.

## Vercel

Deployment is scoped to `frontend/`: the Vercel project's **Root Directory** must be set
to `frontend` (Project Settings → General → Root Directory), since `frontend/vercel.json`
and `frontend/package.json` live there now, not at the repo root.
