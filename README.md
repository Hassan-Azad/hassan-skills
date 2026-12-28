# hhive.co: Hassan Azad, AI Agent Engineering & Business Automation

Business website for AI agent development, voice AI agents and business process automation.
Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Environment variables (contact form)

Set these on the host (and in `.env.local` for local testing). Never commit them.

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes | Resend API key used by `/api/contact` |
| `CONTACT_TO_EMAIL` | no | Comma-separated recipients. Defaults to the public contact address |
| `CONTACT_FROM_EMAIL` | no | Sender on a Resend-verified domain, e.g. `hhive <hello@hhive.co>`. Defaults to `onboarding@resend.dev`, which only delivers to the Resend account owner |

Without `RESEND_API_KEY` the form shows an error that points visitors to the email address. It never shows a false success.

## Where things live

| What | File |
|---|---|
| Business details, CTA, nav | `src/lib/site.ts` |
| Service pages (content) | `src/data/services.ts` → `/services/[slug]` |
| Case studies | `src/data/projects.ts` → `/work/[slug]` |
| Homepage FAQ | `src/data/faq.ts` |
| Contact validation / API | `src/lib/contact.ts`, `src/app/api/contact/route.ts` |
| Conversion events | `src/lib/analytics.ts` (`track()`; no vendor loaded yet) |
| SEO helpers, JSON-LD | `src/lib/seo.ts`, `src/components/ui/JsonLd.tsx` |
| Colours and fonts | `tailwind.config.ts`, `src/app/layout.tsx` |

Adding a service or project to the data files creates its page, sitemap entry and navigation link automatically.
Only publish verified facts in case studies: leave `results` empty rather than estimate.
