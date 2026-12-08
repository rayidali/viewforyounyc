import { Instagram } from "lucide-react";
import type { Review } from "@/lib/types";
import { StarDoodle } from "@/components/doodles";
import { displayName } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Stars({ rating = 5, className }: { rating?: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarDoodle key={i} filled={i < rating} className="h-6 w-6" />
      ))}
    </span>
  );
}

const NOTE_STYLES = ["sticky-note sticky-note-pink", "sticky-note sticky-note-blue", "sticky-note sticky-note-cream"];

/** One client review, written on a sticky note. */
export default function ReviewNote({ review, index = 0, className }: { review: Review; index?: number; className?: string }) {
  return (
    <figure className={cn(NOTE_STYLES[index % NOTE_STYLES.length], "flex h-full flex-col p-6 pt-9", className)}>
      {/* plain <img> on purpose: this component also runs in the browser (review form),
          and importing the sticker drawings there would bloat the bundle */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/stickers/pin.svg" width={72} height={78} alt="" loading="lazy" decoding="async" className="prop absolute -top-5 left-1/2 -ml-5 w-10" />
      <Stars rating={review.rating} />
      <blockquote className="mt-3 flex-1 text-lg leading-snug">&ldquo;{review.review}&rdquo;</blockquote>
      <figcaption className="mt-4 border-t-2 border-dashed border-ink/30 pt-3">
        <span className="hand block text-2xl">{displayName(review.name)}</span>
        {review.movingFrom && <span className="block text-base text-ink/80">Moving from {displayName(review.movingFrom)}</span>}
        {review.insta && (
          <a
            href={`https://instagram.com/${review.insta}`}
            target="_blank"
            rel="nofollow ugc noopener noreferrer"
            className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold underline decoration-2 underline-offset-2 hover:text-tomato"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />@{review.insta}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
