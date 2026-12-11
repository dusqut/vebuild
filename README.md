# VeBuild.com — Digital Solutions Agency Platform

**Tagline:** We Make Businesses Work Smarter.  
**Supporting Statement:** Digital Solutions. Smarter Operations. Sustainable Growth.

VeBuild is a focused digital solutions agency targeting small and medium-sized businesses (SMEs) in Oman, with reach across the GCC and internationally.

## Core Service Divisions

1. **Digital Commerce** (`/solutions/digital-commerce`) — Business websites, e-commerce stores, digital catalogues, ordering systems, payment gateways, and WhatsApp integration.
2. **Business Automation & AI** (`/solutions/business-automation`) — Workflow automation, enquiry routing, CRM setup, automated follow-ups, guardrailed AI support, and operational dashboards.
3. **Digital Marketing & Content** (`/solutions/digital-marketing`) — Technical/local SEO, Google Business Profile optimisation, social content planning, product visuals, and promotional reels.
4. **Technology & IT Solutions** (`/solutions/technology-it`) — Custom web & mobile applications, Laravel & Next.js development, cloud hosting, performance optimisation, and website maintenance.

## Technology Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`Inter` + `Manrope`, logical RTL-ready CSS utilities for future Arabic support)
- **Lead Storage:** Pluggable adapter — Supabase PostgreSQL REST API (`supabase/schema.sql`) in production, atomic local JSON storage (`data/leads.json`) fallback for local development or single-server hosting
- **Notifications:** Server-side email delivery via Resend API or standard SMTP (`nodemailer`), customer acknowledgement emails, plus optional instant Telegram Bot alerts
- **Admin Lead Management:** Authenticated `/admin/leads` CRM dashboard protected by HMAC-SHA256 signed `HttpOnly` session cookies
- **Analytics & SEO:** Dynamic Open Graph image, XML sitemap, `robots.txt`, canonical URLs, JSON-LD (`ProfessionalService`, `WebSite`, `Service`, `FAQPage`, `Article`, `BreadcrumbList`), Vercel Analytics, optional GA4 and Meta Pixel

## Local Development

```bash
npm install
cp .env.example .env.local
# Set ADMIN_PASSWORD in .env.local to test /admin/leads locally
npm run dev
```

Open `http://localhost:3000`.

## Key Configuration Files for Owner Maintenance

- Brand, contact details, and WhatsApp number: `lib/config/site.ts`
- Budget ranges, countries, and service options: `lib/config/enquiry.ts`
- Pricing & indicative packages (editable starting prices): `lib/data/pricing.ts`
- Portfolio case studies (set `published: true` when approved): `lib/data/projects.ts`
- Verified client testimonials: `lib/data/testimonials.ts`
- Insights articles: `lib/data/insights.ts`
- Locale / future Arabic RTL config: `lib/i18n/config.ts`

## Deployment & Environment Variables

See [docs/DEPLOYMENT_AND_ENV.md](./docs/DEPLOYMENT_AND_ENV.md) for complete deployment steps, Supabase setup, email/SMTP configuration, Telegram alerts, and environment-variable reference.
