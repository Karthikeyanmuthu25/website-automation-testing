# backend

Reserved for a standalone backend service. Nothing lives here yet.

The contact form at `/contact` currently posts to
`frontend/src/app/api/enquiry/route.ts`, a Next.js API route that validates submissions
but does not email or persist them anywhere (see the `TODO` in that file). When this
needs real destinations — CRM sync, email delivery, content-automation workflows, or any
API that shouldn't run as a frontend serverless function — build it here instead of
inside `frontend/`, and have the frontend call out to it.
