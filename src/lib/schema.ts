import type { Review } from "@/lib/types";
import { FAQ_ITEMS } from "@/lib/faq";
import { displayName, ratingSummary, reviewDate } from "@/lib/reviews";
import {
  BOROUGHS,
  INSTAGRAM_DM_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  OWNER_NAME,
  PRICE,
  PRICE_LABEL,
  SITE_NAME,
  SITE_URL,
  TIKTOK_URL,
} from "@/lib/site";

/**
 * schema.org structured data. Every node has a stable @id so the pieces
 * emitted on different pages describe the same business, person and site.
 */

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const PERSON_ID = `${SITE_URL}/#rayid`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

const LOGO_URL = `${SITE_URL}/logo.png`;
const OG_IMAGE_URL = `${SITE_URL}/og.jpg`;
const PHOTO_URL = `${SITE_URL}/images/rayid-brooklyn-bridge.jpg`;

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: ["ViewForYouNYC", "View For You"],
    description: "Pay someone to view an apartment for you in NYC.",
    inLanguage: "en-US",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: OWNER_NAME,
    jobTitle: "Founder, apartment viewer",
    description:
      "Rayid lives in Brooklyn, NYC and personally visits rental apartments on behalf of people who can't see them in person.",
    image: PHOTO_URL,
    homeLocation: { "@type": "Place", name: "Brooklyn, New York" },
    worksFor: { "@id": BUSINESS_ID },
    sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
  };
}

/**
 * The business. Pass reviews to include the rating and review text;
 * the count and average always come from the real reviews, never hard-coded.
 */
export function businessSchema(reviews: Review[] = [], { includeReviews = false } = {}) {
  const summary = ratingSummary(reviews);
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    description:
      "Pay someone to view an apartment for you in NYC. We provide in-person apartment tours with HD video walkthroughs on your behalf.",
    slogan: "Never rent an apartment sight unseen again.",
    url: SITE_URL,
    logo: LOGO_URL,
    image: [OG_IMAGE_URL, PHOTO_URL],
    founder: { "@id": PERSON_ID },
    serviceType: "Apartment Viewing Service",
    priceRange: PRICE_LABEL,
    currenciesAccepted: "USD",
    paymentAccepted: "Zelle, CashApp, Venmo, PayPal",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New York",
      addressRegion: "NY",
      addressCountry: "US",
    },
    areaServed: [
      {
        "@type": "City",
        name: "New York City",
        sameAs: "https://en.wikipedia.org/wiki/New_York_City",
      },
      ...BOROUGHS.map((b) => ({ "@type": "AdministrativeArea", name: b.replace(/^The /, "") })),
    ],
    knowsAbout: [
      "NYC apartment viewings",
      "Renting an apartment sight unseen",
      "Remote apartment tours",
      "Moving to New York City",
    ],
    sameAs: [TIKTOK_URL, INSTAGRAM_URL],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: INSTAGRAM_DM_URL,
      availableLanguage: "English",
    },
    makesOffer: { "@id": `${SERVICE_ID}-offer` },
    ...(summary
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: summary.average,
            reviewCount: String(summary.count),
            bestRating: "5",
            worstRating: "1",
          },
        }
      : {}),
    ...(includeReviews && reviews.length > 0
      ? {
          review: reviews.slice(0, 20).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: displayName(r.name) },
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(r.rating),
              bestRating: "5",
              worstRating: "1",
            },
            reviewBody: r.review,
            ...(reviewDate(r.createdAt) ? { datePublished: reviewDate(r.createdAt) } : {}),
          })),
        }
      : {}),
  };
}

export function serviceSchema() {
  return {
    "@type": "Service",
    "@id": SERVICE_ID,
    name: "In-person NYC apartment viewing with video tour",
    serviceType: "Apartment Viewing Service",
    description:
      "A real person visits a New York City rental apartment on your behalf, films a detailed HD video walkthrough, answers your questions, and can FaceTime you live from the apartment.",
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "New York City" },
    audience: {
      "@type": "Audience",
      audienceType: "Out-of-state and international renters moving to New York City",
    },
    offers: {
      "@type": "Offer",
      "@id": `${SERVICE_ID}-offer`,
      name: "Single apartment tour",
      price: String(PRICE),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: SITE_URL,
      description:
        "Full HD video, your questions answered, optional FaceTime call, fast turnaround. Pay half before the visit and half after.",
    },
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ_ITEMS.filter((item) => item.schemaAnswer).map((item) => ({
      "@type": "Question",
      name: item.schemaQuestion ?? item.question,
      acceptedAnswer: { "@type": "Answer", text: item.schemaAnswer },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
