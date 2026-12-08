"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import ReviewNote from "@/components/review-note";
import { StarDoodle } from "@/components/doodles";
import type { Review } from "@/lib/types";
import { submitReview, verifyReviewCode } from "./actions";

const field = "h-12 rounded-none border-2 border-ink bg-white text-base md:text-base";

/**
 * "Leave a Review" button plus the code-gated review form.
 * The code itself is never in this file: it is checked on the server
 * (see ./actions.ts), which is also where the review gets saved.
 */
export default function ReviewForm() {
  const router = useRouter();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [codeVerified, setCodeVerified] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [checkingCode, setCheckingCode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [justPosted, setJustPosted] = useState<Review | null>(null);

  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formReview, setFormReview] = useState("");
  const [formInsta, setFormInsta] = useState("");
  const [formMovingFrom, setFormMovingFrom] = useState("");
  const [formHeardFrom, setFormHeardFrom] = useState("");

  async function handleCodeSubmit() {
    if (checkingCode || !codeInput.trim()) return;
    setCheckingCode(true);
    try {
      const ok = await verifyReviewCode(codeInput);
      setCodeVerified(ok);
      setCodeError(!ok);
    } catch {
      setCodeError(true);
    } finally {
      setCheckingCode(false);
    }
  }

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formName.trim() || !formReview.trim()) return;
    setSubmitting(true);
    try {
      const result = await submitReview({
        code: codeInput,
        name: formName,
        review: formReview,
        rating: formRating,
        insta: formInsta,
        movingFrom: formMovingFrom,
        heardFrom: formHeardFrom,
      });
      if (!result.ok) {
        if (result.error === "code") {
          // the code stopped being valid between the two steps
          setCodeVerified(false);
          setCodeError(true);
          return;
        }
        throw new Error(result.error);
      }
      setJustPosted(result.review);
      setSubmitted(true);
      router.refresh();
    } catch {
      alert("Something went wrong submitting your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetReviewModal() {
    setReviewModalOpen(false);
    setCodeVerified(false);
    setCodeInput("");
    setCodeError(false);
    setSubmitted(false);
    setFormName("");
    setFormRating(5);
    setFormReview("");
    setFormInsta("");
    setFormMovingFrom("");
    setFormHeardFrom("");
  }

  return (
    <>
      <button type="button" onClick={() => setReviewModalOpen(true)} className="btn btn-yellow">
        <StarDoodle className="h-6 w-6" />
        Leave a Review
      </button>

      {justPosted && (
        <div className="mx-auto mt-10 max-w-sm text-left">
          <p className="hand mb-5 text-center text-2xl text-mustard">Thank you! Your review is live:</p>
          <ReviewNote review={justPosted} index={1} />
        </div>
      )}

      <Dialog
        open={reviewModalOpen}
        onOpenChange={(open) => {
          if (!open) resetReviewModal();
          else setReviewModalOpen(true);
        }}
      >
        <DialogContent className="paper max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-md gap-5 overflow-y-auto rounded-none border-[3px] border-ink p-6 sm:rounded-none sm:p-8 [&>button]:right-2.5 [&>button]:top-2.5 [&>button]:grid [&>button]:h-11 [&>button]:w-11 [&>button]:place-items-center [&>button]:rounded-full [&>button]:opacity-100 [&>button>svg]:h-6 [&>button>svg]:w-6">
          <DialogHeader className="space-y-2 text-left sm:text-left">
            <DialogTitle className="display pr-8 text-4xl font-normal leading-[0.95] tracking-normal">
              {submitted ? "Thank You!" : codeVerified ? "Leave a Review" : "Enter Your Code"}
            </DialogTitle>
            <DialogDescription className="text-lg text-ink">
              {submitted
                ? "Your review is now live on the site."
                : codeVerified
                ? "Tell others about your experience."
                : "Enter the code Rayid gave you to leave a review."}
            </DialogDescription>
          </DialogHeader>

          {!codeVerified && !submitted && (
            <div className="flex flex-col gap-3 pt-1">
              <Label htmlFor="review-code" className="sr-only">
                Review code
              </Label>
              <Input
                id="review-code"
                placeholder="Enter code..."
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setCodeError(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleCodeSubmit()}
                className={`${field} ${codeError ? "border-destructive" : ""}`}
                autoComplete="off"
              />
              {codeError && (
                <p className="text-base font-bold text-destructive" role="alert">
                  Invalid code. Please try again.
                </p>
              )}
              <button type="button" onClick={handleCodeSubmit} disabled={checkingCode} className="btn btn-primary w-full disabled:opacity-60">
                {checkingCode ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Checking...
                  </>
                ) : (
                  "Verify Code"
                )}
              </button>
            </div>
          )}

          {codeVerified && !submitted && (
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 pt-1">
              <div>
                <Label htmlFor="review-name" className="text-base font-bold">
                  Name *
                </Label>
                <Input id="review-name" placeholder="Your name" value={formName} onChange={(e) => setFormName(e.target.value)} required className={field} />
              </div>
              <div>
                <Label className="text-base font-bold">Rating *</Label>
                <div className="mt-1 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormRating(star)}
                      aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      aria-pressed={star === formRating}
                      className="grid h-11 w-11 place-items-center"
                    >
                      <StarDoodle filled={star <= formRating} className="h-9 w-9 cursor-pointer" />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="review-text" className="text-base font-bold">
                  Your Review *
                </Label>
                <Textarea
                  id="review-text"
                  placeholder="How was your experience?"
                  value={formReview}
                  onChange={(e) => setFormReview(e.target.value)}
                  required
                  rows={4}
                  className="rounded-none border-2 border-ink bg-white text-base md:text-base"
                />
              </div>
              <div>
                <Label htmlFor="review-moving" className="text-base font-bold">
                  Where are you moving from?
                </Label>
                <Input id="review-moving" placeholder="e.g. California, Texas, abroad..." value={formMovingFrom} onChange={(e) => setFormMovingFrom(e.target.value)} className={field} />
              </div>
              <div>
                <Label htmlFor="review-heard" className="text-base font-bold">
                  How did you hear about View For You?
                </Label>
                <Input id="review-heard" placeholder="e.g. TikTok, Instagram, Reddit, a friend..." value={formHeardFrom} onChange={(e) => setFormHeardFrom(e.target.value)} className={field} />
              </div>
              <div>
                <Label htmlFor="review-insta" className="text-base font-bold">
                  Instagram handle (optional)
                </Label>
                <Input id="review-insta" placeholder="@yourhandle" value={formInsta} onChange={(e) => setFormInsta(e.target.value)} className={field} />
              </div>
              <button type="submit" disabled={submitting} className="btn btn-primary w-full disabled:opacity-60">
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Submitting...
                  </>
                ) : (
                  "Submit Review"
                )}
              </button>
            </form>
          )}

          {submitted && (
            <div className="pt-1">
              <p className="mb-5 text-lg">Your review is live! Thanks for helping others find View For You.</p>
              <button type="button" onClick={resetReviewModal} className="btn btn-yellow">
                Close
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
