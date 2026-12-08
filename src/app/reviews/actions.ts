"use server";

import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import type { Review } from "@/lib/types";

/**
 * Review submission, run on the server.
 *
 * The access code is NOT in the source code or in anything sent to the
 * browser. It lives in the REVIEW_ACCESS_CODE environment variable
 * (Vercel > Settings > Environment Variables) and is checked here, both when
 * a client enters it and again when the review is saved. With no variable
 * set, nobody can post a review.
 */

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

function codeIsValid(input: unknown): boolean {
  const expected = process.env.REVIEW_ACCESS_CODE?.trim().toUpperCase();
  if (!expected || typeof input !== "string") return false;
  const given = Buffer.from(input.trim().toUpperCase());
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Step 1 of the form: is this the code Rayid gave out? */
export async function verifyReviewCode(code: string): Promise<boolean> {
  const ok = codeIsValid(code);
  if (!ok) await pause(700); // makes guessing codes slow
  return ok;
}

export type ReviewInput = {
  code: string;
  name: string;
  review: string;
  rating: number;
  insta?: string;
  movingFrom?: string;
  heardFrom?: string;
};

export type SubmitResult = { ok: true; review: Review } | { ok: false; error: "code" | "invalid" | "server" };

const clean = (value: unknown, max: number): string => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Firestore's REST format: every value is wrapped with its type. */
function toFirestoreFields(review: Omit<Review, "id">) {
  const fields: Record<string, object> = {
    name: { stringValue: review.name },
    review: { stringValue: review.review },
    rating: { integerValue: String(review.rating) },
    verified: { booleanValue: true },
    createdAt: { integerValue: String(review.createdAt) },
  };
  if (review.insta) fields.insta = { stringValue: review.insta };
  if (review.movingFrom) fields.movingFrom = { stringValue: review.movingFrom };
  if (review.heardFrom) fields.heardFrom = { stringValue: review.heardFrom };
  return fields;
}

/** Step 2: check the code again, tidy the input, save the review. */
export async function submitReview(input: ReviewInput): Promise<SubmitResult> {
  if (!codeIsValid(input?.code)) {
    await pause(700);
    return { ok: false, error: "code" };
  }

  const name = clean(input.name, 60);
  const text = clean(input.review, 1500);
  const rating = Math.round(Number(input.rating));
  if (!name || !text || !(rating >= 1 && rating <= 5)) return { ok: false, error: "invalid" };

  // Instagram handles are letters, numbers, dots and underscores only.
  const insta = clean(input.insta, 40).replace(/^@+/, "");
  const review: Omit<Review, "id"> = {
    name,
    review: text,
    rating,
    verified: true,
    createdAt: Date.now(),
    ...(/^[A-Za-z0-9._]{1,30}$/.test(insta) ? { insta } : {}),
    ...(clean(input.movingFrom, 80) ? { movingFrom: clean(input.movingFrom, 80) } : {}),
    ...(clean(input.heardFrom, 120) ? { heardFrom: clean(input.heardFrom, 120) } : {}),
  };

  if (!PROJECT_ID) return { ok: false, error: "server" };
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/reviews`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields: toFirestoreFields(review) }),
        cache: "no-store",
      }
    );
    if (!res.ok) return { ok: false, error: "server" };
    const doc = (await res.json()) as { name?: string };

    // Rebuild the cached pages so the review appears for everyone.
    revalidatePath("/reviews");
    revalidatePath("/");

    return { ok: true, review: { ...review, id: doc.name?.split("/").pop() } };
  } catch {
    return { ok: false, error: "server" };
  }
}
