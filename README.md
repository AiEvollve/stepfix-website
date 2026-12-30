# StepFix Website

The public website for StepFix, an on-demand home-services marketplace (plumbing, electrical, car repair, washroom cleaning). It explains the service to customers, recruits service professionals, and hosts the legal pages the app stores ask for.

## Pages

| Path | Purpose |
|---|---|
| `/` | Home: services and visit charges, how a booking works, features, safety, FAQ, app download |
| `/partner` | For service professionals: benefits, how to join, requirements, FAQ, partner app download |
| `/about` | What StepFix is for |
| `/support` | Contact options and all FAQs |
| `/terms`, `/privacy` | Terms of use and privacy policy |
| `/delete-account` | How to delete an account (required by Google Play and the App Store) |

English and Hindi (switch in the header), light and dark mode, phone to desktop layouts.

## Images and motion

- `public/screens/`: real screens from the two apps, shown inside phone frames.
- `public/photos/`: photographs of professionals, customers and the city background. These were **made with an AI image model**; the people in them are not real. Replace them with your own photos whenever you like, keeping the same file names.
- Motion: background photos drift as the page scrolls, the hero rises in on load, numbers count up, the common-jobs row slides, the four steps play by themselves, and blocks fade in as they come into view. All of it is switched off for visitors whose device asks for reduced motion.

## Tech stack

Vite, React 19, TypeScript, React Router, lucide-react, Poppins. Plain CSS. Every page is prerendered to static HTML at build time, with titles, descriptions, Open Graph tags, `sitemap.xml` and `robots.txt`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5180
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start with reload |
| `npm run build` | Type-check, build and prerender to `dist/` |
| `npm run preview` | Serve `dist/` the way a static host does |
| `npm run typecheck` | TypeScript check |

## Configuration

All optional; the site works with everything empty. Set these in `.env` (see `.env.example`) and rebuild.

| Variable | Purpose |
|---|---|
| `VITE_SITE_URL` | Public address of the site; enables canonical links, the share image and the sitemap |
| `VITE_COMPANY_NAME`, `VITE_COMPANY_ADDRESS` | Legal name and address, shown in the footer and legal pages |
| `VITE_CITIES` | Cities served, comma separated; empty names no city |
| `VITE_SUPPORT_PHONE`, `VITE_SUPPORT_WHATSAPP`, `VITE_SUPPORT_EMAIL` | Contact details on the support page |
| `VITE_USER_APP_ANDROID`, `VITE_USER_APP_IOS` | Store links for the customer app; empty shows "Coming soon" |
| `VITE_PARTNER_APP_ANDROID`, `VITE_PARTNER_APP_IOS` | Store links for the partner app |
| `VITE_COMMISSION_PCT` | Commission percentage quoted to partners (default 15) |

Visit charges are in `src/lib/site.ts` and must match `backend/src/catalog.ts`. All wording is in `src/lib/copy.ts`.

## Search engines and AI assistants

- **Two languages, two addresses.** English lives at `/partner`, Hindi at `/hi/partner`. Each page names its other-language version, so search engines show the right one. Legal pages are English only.
- **One page per service**: `/services/plumber`, `/services/electrician`, `/services/car-mechanic`, `/services/washroom-cleaning` (and the same under `/hi`).
- **Structured data** on every page, built from the words the page shows: the organisation, each service with its visit charge in rupees, the questions and answers, and breadcrumbs. No ratings or reviews are claimed.
- **Share tags** (title, description and image) for WhatsApp, Facebook, X and LinkedIn.
- **`sitemap.xml`** with both languages (written once `VITE_SITE_URL` is set) and a **`robots.txt`** that welcomes search and AI crawlers.
- **For AI assistants**: `llms.txt`, `llms-full.txt` and a Markdown copy of every English page (for example `/services/plumber.md`).
- Optional keys in `.env`: `VITE_GA_ID`, `VITE_GOOGLE_SITE_VERIFICATION`, `VITE_BING_SITE_VERIFICATION`, `VITE_SOCIAL_LINKS`. If you turn on Google Analytics, add it to the privacy policy first.

All of this comes from `src/lib/seo.ts` and `scripts/prerender.mjs`.

## Deployment

`npm run build` writes a fully static site to `dist/`. Host it on Vercel, Netlify, Cloudflare Pages or any web server; no server code is needed. Serve `404.html` for unknown paths.

## Before going live

- The terms and privacy pages are a plain-language draft and must be reviewed by a lawyer.
- The Hindi text is machine-written and should be checked by a native speaker.
- Fill in the store links, support contacts, company name and site address.
- Replace `public/og.png` (the link preview image) once the store buttons no longer say "Coming soon".
