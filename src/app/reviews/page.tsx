import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BookButton } from "@/components/contact";
import { ArrowDown } from "@/components/doodles";
import JsonLd from "@/components/json-ld";
import ReviewNote, { Stars } from "@/components/review-note";
import Sticker from "@/components/sticker";
import { getReviews, ratingSummary } from "@/lib/reviews";
import { breadcrumbSchema, businessSchema, graph } from "@/lib/schema";
import ReviewForm from "./review-form";

export const revalidate = 300;

export default async function ReviewsPage() {
  const reviews = await getReviews();
  const summary = ratingSummary(reviews);

  return (
    <>
      <JsonLd
        data={graph(
          businessSchema(reviews, { includeReviews: true }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ])
        )}
      />

      <main id="main" className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
        <Link href="/" className="btn btn-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="mt-10 text-center">
          <p className="tag">Real people, not bots</p>
          <h1 className="display display-sticker mt-4 text-[clamp(2.9rem,11vw,5.5rem)]">Client Reviews</h1>

          <div className="paper relative mx-auto mt-12 max-w-2xl p-6 pt-8 sm:p-8 sm:pt-9">
            <Sticker name="pin" eager className="absolute -top-5 left-1/2 -ml-5 w-10" />
            <p className="text-xl leading-relaxed">
              Real reviews from real people who used View For You NYC to find their apartment. Every reviewer is a verified client with a real Instagram you can message.
            </p>
            {summary && (
              <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <Stars rating={Math.round(Number(summary.average))} />
                <span className="text-2xl font-extrabold">{summary.average}</span>
                <span className="text-lg text-ink/80">
                  ({summary.count} {summary.count === 1 ? "review" : "reviews"})
                </span>
              </p>
            )}
          </div>

          <div className="mt-9">
            <ReviewForm />
          </div>
        </div>

        {reviews.length === 0 ? (
          <p className="hand py-16 text-center text-2xl text-paper">No reviews yet. Be the first!</p>
        ) : (
          <ul className="mt-16 grid grid-cols-1 gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, i) => (
              <li key={review.id ?? i} data-reveal="" style={{ "--i": i % 3 } as React.CSSProperties}>
                <ReviewNote review={review} index={i} />
              </li>
            ))}
          </ul>
        )}

        <p className="hand mx-auto mt-16 max-w-2xl text-center text-2xl text-paper">
          These are real people, not bots. You can text them on their mentioned Insta to confirm that I&apos;m legit and this is indeed a helpful service.
        </p>

        <div className="mt-14 flex flex-col items-center gap-3 text-center">
          <ArrowDown data-reveal="draw" className="h-14 w-7 text-mustard" />
          <BookButton source="reviews_page" className="btn btn-primary">
            Book a tour
          </BookButton>
          <p className="text-base text-paper/90">
            New here?{" "}
            <Link href="/#how-it-works" className="font-bold underline decoration-2 underline-offset-4">
              See how it works
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
