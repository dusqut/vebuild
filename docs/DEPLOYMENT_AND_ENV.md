# VeBuild.com — Deployment & Environment Variable Guide

This guide covers deploying the repositioned VeBuild.com application cleanly on **Vercel** (recommended, matches existing infrastructure) or any Node.js host with minimal operating cost.

---

## 1. Environment Variables Reference

Configure these variables in `.env.local` for local development or in **Vercel Project Settings -> Environment Variables** for production. See `.env.example` for a copy-paste template.

### A. Public Brand & Contact Configuration
| Variable | Required | Default / Example | Purpose |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | `https://vebuild.com` | Canonical URLs, sitemap, Open Graph links, admin links in emails |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | `projects@vebuild.com` | Public contact email displayed across the site |
| `NEXT_PUBLIC_CONTACT_PHONE` | Recommended | `+968 7182 6515` | Formatted phone/WhatsApp number displayed on site |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Recommended | `96871826515` | Official WhatsApp digits only (country code + number, no `+` or spaces) |

### B. Admin Lead Management (`/admin/leads`)
| Variable | Required | Default / Example | Purpose |
| :--- | :---: | :--- | :--- |
| `ADMIN_USERNAME` | Optional | `admin` | Administrator login username |
| `ADMIN_PASSWORD` | **Yes (for admin)** | Strong random password | Protects `/admin/leads` and `/api/admin/*` (fail-closed if unset) |
| `ADMIN_SESSION_SECRET` | Recommended | 32+ random characters | HMAC-SHA256 signing key for `HttpOnly` session cookies |

### C. Lead Database Storage
| Variable | Required | Default / Example | Purpose |
| :--- | :---: | :--- | :--- |
| `SUPABASE_URL` | **Yes on Vercel** | `https://<project>.supabase.co` | Enables persistent PostgreSQL lead storage via Supabase REST API |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes on Vercel** | Supabase service_role secret | Server-side key used exclusively inside API routes (never exposed to browser) |
| `LEADS_STORAGE_PATH` | Optional (non-Vercel) | `./data/leads.json` | Custom JSON file path when running on a single-server VPS without Supabase |

> **Important for Vercel:** Serverless functions have ephemeral filesystems. Configure Supabase (free tier) using `supabase/schema.sql` before going live so submitted leads persist permanently.

### D. Email Notifications & Customer Acknowledgements
Configure **either** Resend **or** standard SMTP (Zoho Mail, Gmail App Password, cPanel, Microsoft 365).

| Variable | Required | Default / Example | Purpose |
| :--- | :---: | :--- | :--- |
| `LEAD_NOTIFICATION_EMAIL` | Recommended | `projects@vebuild.com` | Business inbox receiving new enquiry alerts |
| `MAIL_FROM` | Recommended | `"VeBuild <projects@vebuild.com>"` | Sender header (must match verified Resend domain or SMTP account) |
| `RESEND_API_KEY` | Option 1 | `re_...` | Sends admin + customer acknowledgement emails via Resend API |
| `SMTP_HOST` | Option 2 | `smtp.zoho.com` | SMTP hostname |
| `SMTP_PORT` | Option 2 | `587` (or `465`) | SMTP port |
| `SMTP_SECURE` | Option 2 | `false` (`true` for 465) | Implicit TLS toggle |
| `SMTP_USER` | Option 2 | `projects@vebuild.com` | SMTP username |
| `SMTP_PASS` | Option 2 | App/mailbox password | SMTP password |

### E. Optional Instant Telegram Alerts (Free)
| Variable | Required | Example | Purpose |
| :--- | :---: | :--- | :--- |
| `TELEGRAM_BOT_TOKEN` | Optional | `123456:ABC...` | Bot token from `@BotFather` |
| `TELEGRAM_CHAT_ID` | Optional | `987654321` | Owner chat or private group ID |

### F. Analytics & Retained Optional Integrations
| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Enables Google Analytics 4 (`G-...`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional | Enables Meta Pixel tracking if running Meta ads |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` / `RECAPTCHA_SECRET_KEY` | Optional | Enables optional reCAPTCHA on `/tools/qr-generator` |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Optional | Enables Stripe payments on `/payment` if used for client invoices |

---

## 2. Setting Up Supabase Lead Storage (5 Minutes, Free Tier)

1. Create a free Supabase project at https://supabase.com.
2. Open **SQL Editor** in your Supabase dashboard.
3. Paste and run the contents of [`supabase/schema.sql`](../supabase/schema.sql).
4. Copy your **Project URL** and **service_role** key from **Project Settings -> API** into `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
5. Keep Row Level Security enabled (included in `schema.sql`) so the `leads` table cannot be read publicly from the browser.

---

## 3. Deploying to Vercel

1. Push the updated branch to GitHub (`dusqut/vebuild`).
2. In Vercel, ensure **Framework Preset** is `Next.js` and **Node.js Version** is `20.x` or `22.x`.
3. Add all required environment variables from Section 1 under **Settings -> Environment Variables**.
4. Trigger a production deployment.
5. Verify post-deploy:
   - Submit a test enquiry via `https://vebuild.com/get-a-quote`.
   - Confirm you receive the admin notification email (and Telegram alert if enabled) and that the test email receives the customer acknowledgement.
   - Sign in at `https://vebuild.com/admin/login`, confirm the lead appears in `/admin/leads`, test updating status/notes, and delete the test lead.
   - Verify `https://vebuild.com/sitemap.xml` and `https://vebuild.com/robots.txt`.
   - Confirm legacy redirects (`/services` -> `/solutions`, `/blog` -> `/insights`, `/llc` -> `/solutions`, `/fr` -> `/`).

---

## 4. How to Update Editable Business Content

- **Approved Starting Prices:** Edit `startingPriceOMR` in `lib/data/pricing.ts`.
- **New Case Studies (e.g., Muscat Fragrances):** Update the draft entry in `lib/data/projects.ts` with verified scope, screenshots/live URL, and change `published: true` and `featuredOnHome: true`.
- **Verified Testimonials:** Add verified client quotes to `VERIFIED_TESTIMONIALS` in `lib/data/testimonials.ts` — the homepage Section 8 automatically switches to display them.
- **Future Arabic Support:** `lib/i18n/config.ts` and logical Tailwind CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`) are already in place so an Arabic dictionary and `/ar` locale routing can be added without redesigning layouts.
