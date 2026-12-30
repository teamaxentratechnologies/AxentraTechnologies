# Axentra Technologies

**Build smart. Scale faster.**

Axentra Technologies helps businesses, startups, and organizations across India turn ideas into digital products and custom software solutions. The web application combines the primary corporate website with a separate Experiential Learning & Virtual Internship portal.

- **Email**: `team.axentratechnologies@gmail.com`
- **Primary Market**: India (INR `₹` inquiry budgets and `+91` / international phone validation)

---

## Core Capabilities & Services

1. **Custom Software Development** — Tailored business software, SaaS platforms, and internal management systems
2. **Website Development** — Fast, responsive corporate websites and landing pages
3. **Web Application Development** — Interactive dashboards, customer portals, booking systems, and browser apps
4. **Mobile Application Development** — Android, iOS, and cross-platform mobile apps
5. **E-commerce Development** — Online storefronts with product catalogs, UPI-ready checkout flows, and order tracking
6. **Inventory Management Systems** — Multi-branch billing, POS counters, stock control, credit ledgers, and ERP/CRM tools
7. **Business Automation** — Workflow automation, AI-assisted tools, document processing, and smart reporting
8. **UI/UX Design** — Clean product interfaces, wireframes, interactive prototypes, and component design systems
9. **Cloud Solutions & Deployment** — Hosting setup, CI/CD pipelines, containerized builds, domains, and scaling
10. **Maintenance & Technical Support** — Bug fixes, dependency upgrades, security reviews, and performance tuning

Legacy service slugs (such as `/services/software-development`, `/services/web-development`, `/services/erp-and-crm-solutions`, and `/services/ai-and-automation`) continue to resolve cleanly via `getServiceBySlug()`.

---

## Application Routes

### Corporate Website
- `/` — Home (hero, overview, 10-service grid, tech stack, engineering principles, 7-stage process, portfolio preview, CTA, internship preview)
- `/services` and `/services/:slug` — Detailed view of all 10 service categories
- `/portfolio` — Project showcase featuring Family Chicken Shop & Finnaura Capital (`src/data/projects.ts`)
- `/about` — Vision, mission, engineering philosophy, and quality commitment
- `/contact` — Start a Project inquiry form (INR budget tiers, `+91`/international phone check, honeypot, `?service=<slug>` pre-selection, Resend API with manual `mailto:` fallback)
- `/privacy` and `/terms` — Legal information pages

### Internship Portal (`/internships`)
- `/internships` — Internship program gateway (overview, durations, roadmap, FAQs, apply CTA)
- `/internships/domains` — Catalog of 30 domain tracks (`src/data/mockData.ts`)
- `/internships/domains/:id` — Interactive domain detail & task workspace
- `/internships/certificates` — Local browser certificate directory lookup
- `/internships/how-it-works` — 4-step experiential learning process

*(Legacy paths `/domains`, `/domains/:id`, `/certificates`, and `/how-it-works` redirect cleanly to `/internships/*`.)*

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide React, Canvas Confetti
- **Routing**: Zero-dependency History API router (`src/lib/router.tsx`) with SPA rewrites (`vercel.json`)
- **Resilience & Accessibility**: Global React `ErrorBoundary` (`src/components/ErrorBoundary.tsx`), keyboard skip-to-content link, `prefers-reduced-motion` support
- **SEO**: Dynamic per-route `<title>`, meta descriptions, canonical links, Open Graph/Twitter cards (`PageMeta.tsx`), `Organization` JSON-LD, `public/robots.txt`, and `sitemap.xml`
- **Backend / Serverless**:
  - `api/contact.ts` — Vercel serverless function using the Resend HTTP API
  - `server.ts` — Express server for AI Studio / local Node preview (`/api/health`, `/api/contact`, `/api/ai-review-task`, dynamic `/sitemap.xml`)

---

## Security & Reliability Notes

- **Security Headers**: Both `server.ts` and `vercel.json` send `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **API Hardening**: `server.ts` disables `X-Powered-By`, limits JSON bodies to `128kb`, returns clean JSON errors for malformed JSON (`400`), oversized payloads (`413`), unknown `/api/*` paths (`404`), and applies per-IP sliding-window rate limits on `/api/contact` (5 per 15 min) and `/api/ai-review-task` (10 per 15 min).
- **Serverless Note**: `api/contact.ts` includes per-instance rate limiting, input validation, honeypot spam handling, and HTML escaping. In serverless environments, rate-limit buckets are scoped per warm instance rather than shared globally.
- **Honest AI Availability**: `/api/ai-review-task` runs only on the Express server (`server.ts`, not deployed as a Vercel function) and returns `503 AI_SERVICE_UNAVAILABLE` when `GEMINI_API_KEY` is not configured rather than fabricating heuristic review scores.
- **Certificate Directory Mode**: Internship progress and certificate lookups run against local browser storage and seeded sample data (`src/data/mockData.ts`). Official issuance verification requires emailing `team.axentratechnologies@gmail.com`.

---

## Environment Variables

Configure these in `.env` locally (never commit `.env`), in **Vercel Project Settings -> Environment Variables**, or in **AI Studio Secrets**:

| Variable | Required For | Description |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Contact form email delivery | Resend API key used server-side by `/api/contact` |
| `CONTACT_TO_EMAIL` | Contact form email delivery | Recipient inbox (e.g. `team.axentratechnologies@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Contact form email delivery | Verified sender address in Resend (e.g. `Axentra Website <noreply@yourdomain.com>`) |
| `GEMINI_API_KEY` | `/api/ai-review-task` (Express preview) | Server-side Gemini API key (optional; not run on static Vercel builds) |

*Note: If `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, or `CONTACT_FROM_EMAIL` is missing, `/contact` gracefully offers a prefilled `mailto:` button rather than silently losing inquiries.*

---

## Local Development

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

### Lint & Build Verification

```bash
npm run lint
npm run build
```

---

## Vercel Deployment Steps

1. Push your repository to GitHub and import it in Vercel.
2. **Framework Preset**: Vite
3. **Build Command**: `vite build` (or `npm run build`; Vercel serves static `dist/` + serverless `api/contact.ts`)
4. **Output Directory**: `dist`
5. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel Environment Variables.
6. Update `public/sitemap.xml` with your live production domain (currently points to `https://axentratechnologies.vercel.app`).
7. `vercel.json` handles security headers, immutable caching for `/assets/*`, and SPA fallback rewrites excluding `api/`, `assets/`, `robots.txt`, and `sitemap.xml`.

---

## Project Structure

```text
├── api/
│   └── contact.ts             # Vercel serverless endpoint (Resend HTTP API)
├── public/
│   ├── assets/aistudio/       # Official company logo
│   ├── robots.txt             # Search crawler instructions
│   └── sitemap.xml            # Static sitemap (update domain on deploy)
├── src/
│   ├── components/
│   │   ├── ui/                # Corporate primitives (Button, Container, Section, Reveal, ServiceCard, ServiceIcon, SectionHeading)
│   │   ├── ErrorBoundary.tsx  # Branded runtime error recovery screen
│   │   ├── CorporateHeader.tsx
│   │   ├── CorporateFooter.tsx
│   │   ├── InternshipWorkspaceLayout.tsx
│   │   ├── PageMeta.tsx       # Dynamic title, canonical, OG & Twitter tags
│   │   └── ...                # DomainGrid, DomainDetailPage, CertificateSection, ProcessSteps, motion, portfolio, tech
│   ├── data/
│   │   ├── company.ts         # Verified company contact, tagline & market constants
│   │   ├── services.ts        # 10 IT service definitions with legacy slug support
│   │   ├── projects.ts        # Typed portfolio projects
│   │   ├── team.ts            # Typed team profiles (hidden while empty)
│   │   └── mockData.ts        # 30 internship domain tracks, tasks & sample certificates
│   ├── lib/
│   │   ├── router.tsx         # History API router & Link component
│   │   └── storage.ts         # Guarded localStorage persistence for internship progress
│   ├── pages/                 # HomePage, ServicesPage, PortfolioPage, AboutPage, ContactPage, InternshipsLandingPage, LegalPage
│   ├── utils/                 # Domain icons, deterministic gradient covers, tech logos
│   ├── App.tsx                # Routes, lazy loading & skip-to-content link
│   ├── main.tsx               # App bootstrap wrapped in ErrorBoundary
│   └── index.css              # Global Tailwind v4 + isolated .corp-theme tokens
├── server.ts                  # Express dev/preview server with caching, rate limiting & JSON error handling
└── vercel.json                # Security headers, caching & SPA fallback rewrites
```
