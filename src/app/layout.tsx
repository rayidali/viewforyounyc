import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

export const metadata: Metadata = {
  title: 'View For You NYC | Pay Someone to View an Apartment for You in NYC',
  description: 'Pay someone to view an apartment for you in NYC. View For You NYC sends a real person to tour any NYC apartment on your behalf with HD video walkthroughs, honest reviews, and optional FaceTime. Perfect for out-of-state renters. Starting at $49.',
  keywords: [
    'pay someone to view apartment NYC',
    'NYC apartment tour service',
    'hire someone to see apartment NYC',
    'apartment viewing service New York',
    'remote apartment tour NYC',
    'someone to check apartment for me NYC',
    'NYC apartment proxy visit',
    'video tour NYC apartment',
    'apartment scout NYC',
    'view apartment for me NYC',
    'out of state apartment hunting NYC',
    'NYC rental viewing service',
    'apartment tour on your behalf NYC',
    'sight unseen apartment NYC',
    'virtual apartment tour NYC in person',
  ],
  openGraph: {
    title: 'View For You NYC | Pay Someone to View an Apartment for You',
    description: 'Moving to NYC but can\'t visit apartments in person? We\'ll tour them for you with HD video, honest feedback, and optional FaceTime. Starting at $49.',
    url: 'https://viewforyounyc.com',
    siteName: 'View For You NYC',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://i.postimg.cc/Wb1H6zcy/image.png',
        width: 512,
        height: 512,
        alt: 'View For You NYC - Apartment Viewing Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'View For You NYC | Apartment Viewing Service',
    description: 'Pay someone to view an apartment for you in NYC. HD video tours, honest reviews, and optional FaceTime. Starting at $49.',
    images: ['https://i.postimg.cc/Wb1H6zcy/image.png'],
  },
  alternates: {
    canonical: 'https://viewforyounyc.com',
  },
  icons: {
    icon: 'https://i.postimg.cc/QtMMNHtJ/Minimalist-Circular-Logo.png',
    apple: 'https://i.postimg.cc/QtMMNHtJ/Minimalist-Circular-Logo.png',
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
  other: {
    "application-name": "View For You NYC",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'View For You NYC',
    description: 'Pay someone to view an apartment for you in NYC. We provide in-person apartment tours with HD video walkthroughs on your behalf.',
    url: 'https://viewforyounyc.com',
    logo: 'https://i.postimg.cc/QtMMNHtJ/Minimalist-Circular-Logo.png',
    image: 'https://i.postimg.cc/Wb1H6zcy/image.png',
    areaServed: {
      '@type': 'City',
      name: 'New York City',
      sameAs: 'https://en.wikipedia.org/wiki/New_York_City',
    },
    priceRange: '$49+',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New York',
      addressRegion: 'NY',
      addressCountry: 'US',
    },
    sameAs: [
      'https://www.tiktok.com/@viewforyounyc',
      'https://instagram.com/justrayid',
    ],
    serviceType: 'Apartment Viewing Service',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: '2',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: "Why do I need an apartment viewing service? Can't I just ask the landlord for videos or FaceTime?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Most property managers and landlords either won't send you videos at all, or they'll send you outdated, cherry-picked photos that make the place look better than it is. Their loyalty is to sell the unit. View For You NYC works for you, not the property. At open houses or multiple viewings, landlords can't FaceTime every interested renter. We show you the apartment in real time on FaceTime so you can ask questions on the spot — something that's not possible with polished listing photos.",
        },
      },
      {
        '@type': 'Question',
        name: 'Is View For You NYC legit?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Yes. View For You NYC is run by a real person living in Brooklyn. You can check out @justrayid on Instagram, read verified reviews, and DM past clients directly to confirm the service is real and helpful.",
        },
      },
      {
        '@type': 'Question',
        name: 'What do I get with a $49 apartment tour in NYC?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "A detailed video walkthrough covering rooms, windows, water pressure, natural light, building hallway, and the surrounding neighborhood. You also get answers to specific questions about the property and the option for a live FaceTime call from the apartment — all included.",
        },
      },
      {
        '@type': 'Question',
        name: 'How fast can you visit an apartment in NYC?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "It depends on distance and availability. If available and able to make it in time, same-day visits are possible. NYC moves fast and so does View For You.",
        },
      },
      {
        '@type': 'Question',
        name: 'What areas of NYC does View For You cover?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "View For You covers Manhattan, Brooklyn, Queens, and the Bronx. Staten Island is not covered by default since it's not subway-accessible, but can be arranged if you cover the Uber costs.",
        },
      },
      {
        '@type': 'Question',
        name: 'How do I pay for an apartment viewing in NYC?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Zelle, CashApp, Venmo, and PayPal are accepted — Zelle and CashApp are preferred. Payment is split: half before leaving for the property, and the other half after the viewing is complete.",
        },
      },
      {
        '@type': 'Question',
        name: 'What if the NYC apartment listing is fake or looks different from the photos?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "That's exactly why this service exists. View For You provides honest, unfiltered feedback. If something looks sketchy or different from what was advertised, you'll know before wasting money on an application fee.",
        },
      },
      {
        '@type': 'Question',
        name: 'What questions should I ask the listing agent instead of the apartment viewer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Things that can be looked up or answered by text — like exact square footage, parking availability, move-in costs, or lease terms — are best asked to the property manager directly. The apartment viewing time is best spent showing you what you can't see from a listing: how the place actually looks, feels, sounds, and smells.",
        },
      },
      {
        '@type': 'Question',
        name: 'Is View For You NYC a real estate broker?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "No. View For You NYC is not a licensed broker and does not negotiate leases or sign anything on your behalf. It is a viewing service — your eyes and ears on the ground in NYC.",
        },
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#2d1b69" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground subpixel-antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
