
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Star, Loader2, ArrowLeft, Instagram } from "lucide-react";
import Logo from "@/components/logo";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import type { Review } from "@/lib/types";

const ACCESS_CODE = "RAYIDNYC786";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [codeVerified, setCodeVerified] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formReview, setFormReview] = useState("");
  const [formInsta, setFormInsta] = useState("");
  const [formMovingFrom, setFormMovingFrom] = useState("");
  const [formHeardFrom, setFormHeardFrom] = useState("");

  useEffect(() => {
    async function fetchReviews() {
      try {
        const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        setReviews(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Review)));
      } catch (err) {
        console.error("Failed to fetch reviews:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  function handleCodeSubmit() {
    if (codeInput.trim().toUpperCase() === ACCESS_CODE) {
      setCodeVerified(true);
      setCodeError(false);
    } else {
      setCodeError(true);
    }
  }

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formName.trim() || !formReview.trim()) return;
    setSubmitting(true);
    try {
      const newReview: Record<string, unknown> = {
        name: formName.trim(),
        review: formReview.trim(),
        rating: formRating,
        verified: true,
        createdAt: Date.now(),
      };
      if (formInsta.trim()) newReview.insta = formInsta.trim().replace("@", "");
      if (formMovingFrom.trim()) newReview.movingFrom = formMovingFrom.trim();
      if (formHeardFrom.trim()) newReview.heardFrom = formHeardFrom.trim();
      const docRef = await addDoc(collection(db, "reviews"), newReview);
      setReviews(prev => [{ ...newReview, id: docRef.id } as Review, ...prev]);
      setSubmitted(true);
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

  const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : "5.0";

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-3 sm:p-4 bg-background/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <Logo className="h-16 w-16 sm:h-24 sm:w-24 shrink-0" />
          <h1 className="text-lg sm:text-2xl font-bold text-primary hidden sm:block truncate">VIEW FOR YOU NYC</h1>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-3">
          <Button asChild variant="ghost" size="sm" className="text-xs sm:text-sm min-h-[44px] min-w-[44px] hidden sm:inline-flex">
            <Link href="https://instagram.com/justrayid" target="_blank">Instagram</Link>
          </Button>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8 pt-28">
        <div className="mb-8">
          <Button asChild variant="outline" size="sm" className="pixel-border">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 uppercase tracking-wider sm:tracking-widest">Client Reviews</h1>
          <p className="text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto mb-4 px-2">
            Real reviews from real people who used View For You NYC to find their apartment. Every reviewer is a verified client with a real Instagram you can message.
          </p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-accent fill-accent" />
              ))}
            </div>
            <span className="text-lg font-bold">{avgRating}</span>
            <span className="text-muted-foreground">({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span>
          </div>
          <Button onClick={() => setReviewModalOpen(true)} className="pixel-button bg-primary text-primary-foreground">
            <Star className="mr-2 h-4 w-4" />
            Leave a Review
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No reviews yet. Be the first!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
            {reviews.map((review, i) => (
              <Card key={review.id || i} className="pixel-border">
                <CardContent className="p-6">
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className={`h-4 w-4 ${j < review.rating ? "text-accent fill-accent" : "text-muted"}`} />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm mb-4 leading-relaxed">&ldquo;{review.review}&rdquo;</p>
                  <div className="border-t border-border pt-3">
                    <p className="font-bold text-primary text-sm">- {review.name}</p>
                    {review.insta && (
                      <Link href={`https://instagram.com/${review.insta}`} target="_blank" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline">
                        <Instagram className="h-3 w-3" />
                        @{review.insta}
                      </Link>
                    )}
                    {review.movingFrom && (
                      <p className="text-xs text-muted-foreground mt-1">Moving from {review.movingFrom}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mb-12">
          <p className="text-muted-foreground mb-4">These are real people, not bots. You can text them on their mentioned Insta to confirm that I{"'"}m legit and this is indeed a helpful service.</p>
        </div>

        {/* JSON-LD for reviews page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "View For You NYC",
              url: "https://viewforyounyc.com",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: avgRating,
                reviewCount: String(reviews.length || 2),
                bestRating: "5",
                worstRating: "1",
              },
              review: reviews.slice(0, 10).map(r => ({
                "@type": "Review",
                author: { "@type": "Person", name: r.name },
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: String(r.rating),
                  bestRating: "5",
                  worstRating: "1",
                },
                reviewBody: r.review,
                datePublished: new Date(r.createdAt).toISOString().split("T")[0],
              })),
            }),
          }}
        />
      </main>

      {/* REVIEW MODAL */}
      <Dialog open={reviewModalOpen} onOpenChange={(open) => { if (!open) resetReviewModal(); else setReviewModalOpen(true); }}>
        <DialogContent className="pixel-border bg-card sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="text-2xl font-bold text-primary uppercase tracking-wider">
              {submitted ? "Thank You!" : codeVerified ? "Leave a Review" : "Enter Your Code"}
            </DialogTitle>
            <DialogDescription className="text-foreground/80">
              {submitted
                ? "Your review is now live on the site."
                : codeVerified
                ? "Tell others about your experience."
                : "Enter the code Rayid gave you to leave a review."}
            </DialogDescription>
          </DialogHeader>

          {!codeVerified && !submitted && (
            <div className="flex flex-col gap-3 pt-2">
              <Input
                placeholder="Enter code..."
                value={codeInput}
                onChange={(e) => { setCodeInput(e.target.value); setCodeError(false); }}
                onKeyDown={(e) => e.key === "Enter" && handleCodeSubmit()}
                className={codeError ? "border-destructive" : ""}
              />
              {codeError && <p className="text-sm text-destructive">Invalid code. Please try again.</p>}
              <Button onClick={handleCodeSubmit} className="pixel-button bg-accent text-accent-foreground w-full">
                Verify Code
              </Button>
            </div>
          )}

          {codeVerified && !submitted && (
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 pt-2">
              <div>
                <Label htmlFor="review-name">Name *</Label>
                <Input id="review-name" placeholder="Your name" value={formName} onChange={(e) => setFormName(e.target.value)} required />
              </div>
              <div>
                <Label>Rating *</Label>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setFormRating(star)} className="focus:outline-none">
                      <Star className={`h-6 w-6 cursor-pointer transition-colors ${star <= formRating ? "text-accent fill-accent" : "text-muted hover:text-accent/50"}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="review-text">Your Review *</Label>
                <Textarea id="review-text" placeholder="How was your experience?" value={formReview} onChange={(e) => setFormReview(e.target.value)} required rows={4} />
              </div>
              <div>
                <Label htmlFor="review-moving">Where are you moving from?</Label>
                <Input id="review-moving" placeholder="e.g. California, Texas, abroad..." value={formMovingFrom} onChange={(e) => setFormMovingFrom(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="review-heard">How did you hear about View For You?</Label>
                <Input id="review-heard" placeholder="e.g. TikTok, Instagram, Reddit, a friend..." value={formHeardFrom} onChange={(e) => setFormHeardFrom(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="review-insta">Instagram handle (optional)</Label>
                <Input id="review-insta" placeholder="@yourhandle" value={formInsta} onChange={(e) => setFormInsta(e.target.value)} />
              </div>
              <Button type="submit" disabled={submitting} className="pixel-button bg-accent text-accent-foreground w-full">
                {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Submit Review"}
              </Button>
            </form>
          )}

          {submitted && (
            <div className="text-center pt-2">
              <p className="text-foreground/80 mb-4">Your review is live! Thanks for helping others find View For You.</p>
              <Button onClick={resetReviewModal} className="pixel-button bg-accent text-accent-foreground">
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <footer className="container mx-auto px-4 py-8 text-center pixel-border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} View For You NYC. All rights reserved.</p>
        <div className="flex items-center justify-center gap-4 mt-2">
          <Link href="https://instagram.com/justrayid" aria-label="Instagram"><p className="text-sm">Instagram</p></Link>
        </div>
      </footer>
    </div>
  );
}
