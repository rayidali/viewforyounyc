<div align="center">

<img src="public/brand/logo-full.png" alt="View For You NYC" width="220" />

# View For You NYC

**Pay someone to view an apartment for you in NYC.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?style=flat-square&logo=vercel)](https://viewforyounyc.com)
[![License](https://img.shields.io/badge/License-Private-red?style=flat-square)]()

[Live Site](https://www.viewforyounyc.com) &bull; [Reviews](https://www.viewforyounyc.com/reviews) &bull; [Instagram](https://instagram.com/justrayid)

</div>

---

## What is this?

Moving to NYC but can't visit apartments in person? **View For You NYC** sends a real person to tour any apartment on your behalf with HD video walkthroughs, honest feedback, and optional live FaceTime, for $60 per apartment.

This repo contains the full source code for [viewforyounyc.com](https://www.viewforyounyc.com).

## Tech Stack

| Layer | Tech |
|-------|------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **Language** | [TypeScript 5](https://typescriptlang.org/) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) + a hand-made "desk in Brooklyn" theme (cutting mat, taped paper, marker doodles) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (Radix primitives) |
| **Database** | [Firebase Firestore](https://firebase.google.com/docs/firestore) |
| **Illustration** | Hand-drawn SVG doodles and skyline, generated on the server (`src/lib/sketch.ts`) |
| **Hosting** | [Vercel](https://vercel.com/) |
| **SEO** | Schema.org JSON-LD, sitemap, robots.txt, llms.txt |

## Project Structure

```
src/
├── app/
│   ├── page.tsx                     # Homepage (server-rendered)
│   ├── reviews/                     # All reviews + code-gated review form
│   ├── nyc-apartment-viewing-checklist/     # Guide page
│   ├── rent-nyc-apartment-from-out-of-state/ # Guide page
│   ├── layout.tsx                   # Fonts, default metadata, header/footer
│   ├── globals.css                  # Theme: mat, paper, tape, stamps, buttons
│   ├── sitemap.ts / robots.ts       # Crawler files
│   ├── llms.txt/route.ts            # Plain-text summary for AI assistants
│   ├── skyline.svg/route.ts         # The hand-drawn skyline, as a static file
│   └── stickers/[file]/route.ts     # Each sticker as a static SVG file
├── components/
│   ├── doodles.tsx                  # Hand-drawn arrows, stars, checkmarks
│   ├── sticker.tsx                  # Stickers, desk props, price burst
│   ├── motion.tsx                   # Scroll-reveal animations
│   ├── contact.tsx                  # "Book a tour" dialog and contact buttons
│   ├── analytics.tsx                # Optional GA4 + click tracking
│   └── ui/                          # shadcn/ui components
├── lib/
│   ├── site.ts                      # THE place to change price, links, email
│   ├── faq.tsx                      # FAQ content (page + structured data)
│   ├── schema.ts                    # schema.org JSON-LD
│   ├── reviews.ts                   # Server-side review loading from Firestore
│   ├── stickers.ts                  # The sticker and desk-prop drawings
│   └── guides.ts                    # List of guide pages
scripts/
├── seo-check.mjs                    # SEO smoke test (npm run seo:check)
└── indexnow.mjs                     # Ping Bing & co. after a deploy
```

### Changing the price

Edit `PRICE` in `src/lib/site.ts`. The page copy, metadata, structured data, FAQ and `/llms.txt` all read from it.

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Firestore enabled

### Setup

```bash
# Clone
git clone https://github.com/rayidali/viewforyounyc.git
cd viewforyounyc

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your Firebase config

# Run dev server
npm run dev
```

### Environment Variables

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

# Needed for the review form. Server-only: never prefix it with NEXT_PUBLIC_
REVIEW_ACCESS_CODE=           # the code you give clients so they can leave a review

# Optional, for search visibility and tracking
NEXT_PUBLIC_GA_ID=            # GA4 measurement ID (G-XXXXXXX). Turns on analytics + click tracking
GOOGLE_SITE_VERIFICATION=     # code from Google Search Console (HTML tag method)
BING_SITE_VERIFICATION=       # code from Bing Webmaster Tools
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack, port 9002) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check |
| `npm run seo:check` | SEO smoke test against the live site (add `-- http://localhost:9002` for local) |
| `npm run indexnow` | Tell Bing, DuckDuckGo & co. that pages changed |
| `npx tsx scripts/seed-reviews.ts` | Seed initial reviews to Firestore |

## Features

- **Desk flat-lay look**: green cutting-mat background, pinned paper cards, polaroids, marker doodles, Bootzy display type. Cards and text sit straight; only loose desk objects (scissors, pen, glasses) lie at an angle
- **Hand-drawn sticker set**: taxi, pizza, coffee, pigeon, moving box, keys and friends, drawn in code (`src/lib/stickers.ts`) and served as cached SVG files at `/stickers/<name>.svg`
- **Photo cut-out**: Rayid cut out of his photo as a die-cut sticker, lightly retouched with a film grade and grain (`public/images/rayid-sticker.webp`)
- **Motion**: stickers pop in on scroll, arrows and ticks draw themselves, a taxi drives along the skyline, a neighborhood ticker scrolls. All of it switches off for visitors who ask for reduced motion, and nothing is hidden without JavaScript
- **Hand-drawn NYC skyline**: generated SVG, no WebGL
- **Code-gated reviews**: clients need a code from Rayid to leave reviews. The code is an environment variable checked on the server, never in the source
- **Server-rendered reviews**: read from Firestore on the server and cached, so they are in the HTML
- **Mobile-first**: responsive layout, 44px touch targets, safe area support, iOS zoom prevention
- **Accessibility**: large type, high contrast, native `<details>` FAQ, reduced-motion support

## SEO & AI Crawler Support

- **Canonical host is `www`**: canonical tags, sitemap, robots and structured data all use `https://www.viewforyounyc.com`
- **`/sitemap.xml`**: every page, with real last-modified dates
- **`/robots.txt`**: open to everyone, AI assistants named explicitly
- **`/llms.txt`**: plain-text business summary, generated from the same data as the pages
- **Schema.org JSON-LD**: WebSite, LocalBusiness (rating computed from real reviews), Person, Service + Offer, FAQPage, Article, BreadcrumbList
- **Open Graph + Twitter Cards**: 1200x630 share image at `/og.jpg`
- **`npm run seo:check`**: fails if a page loses its title, canonical, single H1, structured data, or shows an old price
- **IndexNow**: pinged automatically after each production deploy (`.github/workflows/indexnow.yml`)

---

<div align="center">

Built by [Rayid](https://linkedin.com/in/rayidali) in Brooklyn, NYC

</div>
