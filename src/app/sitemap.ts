import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { getReviews } from "@/lib/reviews";
import { SITE_URL } from "@/lib/site";

/**
 * Bump this date when the homepage content really changes.
 * (It used to be `new Date()`, which told Google the site changed on every
 * request. Search engines learn to ignore a lastmod that is always "now".)
 */
const HOME_UPDATED = "2026-12-08";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const reviews = await getReviews();
  const newestReview = reviews[0]?.createdAt ?? 0;
  const reviewsUpdated = new Date(Math.max(newestReview, Date.parse(HOME_UPDATED)));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(HOME_UPDATED),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/reviews`,
      lastModified: reviewsUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}${guide.path}`,
      lastModified: new Date(guide.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
