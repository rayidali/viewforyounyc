import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "View For You NYC Reviews | Real Client Testimonials",
  description:
    "Read verified reviews from real View For You NYC clients. See what people who used our NYC apartment viewing service have to say. Every reviewer is a real person you can contact on Instagram.",
  keywords: [
    "View For You NYC reviews",
    "apartment viewing service reviews",
    "NYC apartment tour reviews",
    "View For You testimonials",
    "apartment viewing service NYC testimonials",
    "viewforyounyc reviews",
    "is view for you nyc legit",
    "view for you nyc real reviews",
  ],
  openGraph: {
    title: "View For You NYC Reviews | Real Client Testimonials",
    description:
      "Read verified reviews from real clients who used View For You NYC to find their apartment. Every reviewer is a real person with a real Instagram.",
    url: "/reviews",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "View For You NYC Reviews",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "View For You NYC Reviews | Real Client Testimonials",
    description:
      "Read verified reviews from real clients. Every reviewer is a real person you can message on Instagram.",
    images: ["/og.jpg"],
  },
  alternates: {
    canonical: "/reviews",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
