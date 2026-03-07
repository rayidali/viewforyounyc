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

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
