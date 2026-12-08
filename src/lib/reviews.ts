import type { Review } from "@/lib/types";

export { displayName } from "@/lib/format";

/**
 * Server-side review loading.
 *
 * Reviews used to be fetched in the browser, which meant search engines and
 * AI crawlers saw an empty reviews section. Reading them on the server (via
 * Firestore's public REST endpoint, same data and security rules as the
 * client SDK) puts the real text in the HTML. Results are cached and
 * refreshed every few minutes.
 */

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
export const REVIEWS_REVALIDATE_SECONDS = 300;

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
};

type FirestoreDoc = {
  name: string;
  fields?: Record<string, FirestoreValue>;
};

function str(v?: FirestoreValue): string | undefined {
  const s = v?.stringValue?.trim();
  return s ? s : undefined;
}

function num(v?: FirestoreValue): number | undefined {
  if (!v) return undefined;
  if (v.integerValue !== undefined) return Number(v.integerValue);
  if (v.doubleValue !== undefined) return Number(v.doubleValue);
  return undefined;
}

function toReview(doc: FirestoreDoc): Review | null {
  const f = doc.fields ?? {};
  const name = str(f.name);
  const review = str(f.review);
  if (!name || !review) return null;
  const rating = Math.min(5, Math.max(1, Math.round(num(f.rating) ?? 5)));
  return {
    id: doc.name.split("/").pop(),
    name,
    review,
    rating,
    insta: str(f.insta)?.replace(/^@/, ""),
    movingFrom: str(f.movingFrom),
    heardFrom: str(f.heardFrom),
    verified: f.verified?.booleanValue ?? true,
    createdAt: num(f.createdAt) ?? 0,
  };
}

/** All reviews, newest first. Returns [] if Firestore can't be reached. */
export async function getReviews(): Promise<Review[]> {
  if (!PROJECT_ID) return [];
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/reviews?pageSize=300`,
      { next: { revalidate: REVIEWS_REVALIDATE_SECONDS, tags: ["reviews"] } }
    );
    if (!res.ok) return [];
    const json = (await res.json()) as { documents?: FirestoreDoc[] };
    return (json.documents ?? [])
      .map(toReview)
      .filter((r): r is Review => r !== null)
      .sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function ratingSummary(reviews: Review[]): { average: string; count: number } | null {
  if (reviews.length === 0) return null;
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return { average: avg.toFixed(1), count: reviews.length };
}


export function reviewDate(createdAt: number): string | undefined {
  if (!createdAt) return undefined;
  return new Date(createdAt).toISOString().split("T")[0];
}
