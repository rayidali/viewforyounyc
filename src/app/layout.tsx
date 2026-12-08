import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { DM_Sans, Kalam } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import Analytics from "@/components/analytics";
import { ContactProvider } from "@/components/contact";
import Motion from "@/components/motion";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, PRICE_LABEL, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Display: Bootzy (licensed, self-hosted, subset to Latin).
const display = localFont({
  src: "./fonts/bootzy-new.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
  fallback: ["Arial Black", "Impact", "sans-serif"],
});

// Body: DM Sans. Friendly, very legible at large sizes.
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Handwritten notes and annotations.
const hand = Kalam({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-hand",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2f7049",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "pay someone to view apartment NYC",
    "NYC apartment tour service",
    "hire someone to see apartment NYC",
    "apartment viewing service New York",
    "remote apartment tour NYC",
    "someone to check apartment for me NYC",
    "NYC apartment proxy visit",
    "video tour NYC apartment",
    "apartment scout NYC",
    "view apartment for me NYC",
    "out of state apartment hunting NYC",
    "NYC rental viewing service",
    "apartment tour on your behalf NYC",
    "sight unseen apartment NYC",
    "virtual apartment tour NYC in person",
  ],
  openGraph: {
    title: "View For You NYC | Pay Someone to View an Apartment for You",
    description: `Moving to NYC but can't visit apartments in person? We'll tour them for you with HD video, honest feedback, and optional FaceTime. ${PRICE_LABEL} per tour.`,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "View For You NYC - Apartment Viewing Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "View For You NYC | Apartment Viewing Service",
    description: `Pay someone to view an apartment for you in NYC. HD video tours, honest reviews, and optional FaceTime. ${PRICE_LABEL} per tour.`,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "black-translucent",
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into
  // these environment variables (Vercel > Settings > Environment Variables).
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <body className="mat font-body">
        {/* Marks the page as script-capable before first paint, so scroll
            animations can start hidden without ever hiding content from
            visitors (or crawlers) that run no JavaScript. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <ContactProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:font-bold"
          >
            Skip to content
          </a>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ContactProvider>
        <Toaster />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
