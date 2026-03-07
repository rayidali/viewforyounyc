<div align="center">

<img src="https://i.postimg.cc/QtMMNHtJ/Minimalist-Circular-Logo.png" alt="View For You NYC" width="120" />

# View For You NYC

**Pay someone to view an apartment for you in NYC.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?style=flat-square&logo=vercel)](https://viewforyounyc.com)
[![License](https://img.shields.io/badge/License-Private-red?style=flat-square)]()

[Live Site](https://viewforyounyc.com) &bull; [Reviews](https://viewforyounyc.com/reviews) &bull; [Instagram](https://instagram.com/justrayid)

</div>

---

## What is this?

Moving to NYC but can't visit apartments in person? **View For You NYC** sends a real person to tour any apartment on your behalf with HD video walkthroughs, honest feedback, and optional live FaceTime — starting at $49.

This repo contains the full source code for [viewforyounyc.com](https://viewforyounyc.com).

## Tech Stack

| Layer | Tech |
|-------|------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **Language** | [TypeScript 5](https://typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) + custom pixel-art theme |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (Radix primitives) |
| **Database** | [Firebase Firestore](https://firebase.google.com/docs/firestore) |
| **3D** | [Three.js](https://threejs.org/) / React Three Fiber (NYC skyline) |
| **Hosting** | [Vercel](https://vercel.com/) |
| **SEO** | Schema.org JSON-LD, sitemap, robots.txt, llms.txt |

## Project Structure

```
src/
├── app/
│   ├── page.tsx           # Homepage — hero, services, pricing, FAQ
│   ├── reviews/
│   │   ├── page.tsx       # All reviews page with submission form
│   │   └── layout.tsx     # Reviews-specific SEO metadata
│   ├── layout.tsx         # Root layout, structured data, fonts
│   ├── globals.css        # Tailwind config, pixel-art theme, mobile CSS
│   ├── sitemap.ts         # Auto-generated sitemap
│   └── robots.ts          # Crawler rules (Google, GPTBot, Claude, etc.)
├── components/
│   ├── logo.tsx           # SVG logo component
│   ├── nyc-skyline-3d.tsx # Three.js NYC skyline animation
│   └── ui/                # shadcn/ui components
├── lib/
│   ├── firebase.ts        # Firebase app initialization
│   └── types.ts           # Shared TypeScript interfaces
public/
└── llms.txt               # AI crawler content summary
```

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
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack, port 9002) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check |
| `npx tsx scripts/seed-reviews.ts` | Seed initial reviews to Firestore |

## Features

- **Retro pixel-art UI** — custom pixel borders, 8-bit aesthetic with VT323 font
- **3D NYC skyline** — animated Three.js scene in the hero section
- **Code-gated reviews** — clients need a code from Rayid to leave reviews (anti-spam)
- **Firestore-backed** — all reviews stored in Firebase Firestore
- **Mobile-first** — responsive layout, 44px touch targets, safe area support, iOS zoom prevention
- **SEO optimized** — Schema.org structured data, dynamic JSON-LD for reviews, sitemap, AI crawler support
- **Accessibility** — prefers-reduced-motion support, semantic HTML, ARIA labels

## SEO & AI Crawler Support

The site is optimized for both traditional search engines and AI crawlers:

- **`/sitemap.xml`** — auto-generated for all pages
- **`/robots.txt`** — explicitly allows GPTBot, ChatGPT-User, Claude-Web, Applebot-Extended, PerplexityBot
- **`/llms.txt`** — plain-text business summary for AI model consumption
- **Schema.org JSON-LD** — LocalBusiness, FAQPage, AggregateRating, individual Review entities
- **Open Graph + Twitter Cards** — rich previews when shared on social media

---

<div align="center">

Built by [Rayid](https://linkedin.com/in/rayidali) in Brooklyn, NYC

</div>
