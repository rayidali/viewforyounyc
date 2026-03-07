
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Check, Star, Video, Send, MapPin, MessageSquare, Instagram, User, Mail, HelpCircle, Loader2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Logo from "@/components/logo";
import dynamic from "next/dynamic";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";

const NYCSkyline3D = dynamic(() => import("@/components/nyc-skyline-3d"), { ssr: false });

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-4xl font-bold text-primary mb-8 text-center uppercase tracking-widest">{children}</h2>
);

const Cloud = ({ style }: { style: React.CSSProperties }) => <div className="cloud" style={style} />;

interface Review {
  id?: string;
  name: string;
  review: string;
  rating: number;
  insta?: string;
  movingFrom?: string;
  heardFrom?: string;
  createdAt: number;
}

const SEED_REVIEWS: Review[] = [
  { name: "Pablo", review: "View For You helped me and my roommate a lot while looking for a place being from out of town. If you are moving from out of town and don't know how to look for apartments, try View For You!", rating: 5, insta: "lpablopadres", createdAt: 0 },
  { name: "Mia", review: "very honest, reliable, and patient. makes the process very easy. Without him I wouldn't have got an apartment!", rating: 5, insta: "sansvisagess", createdAt: 1 },
];

const ACCESS_CODE = "RAYIDNYC786";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [codeVerified, setCodeVerified] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formReview, setFormReview] = useState("");
  const [formInsta, setFormInsta] = useState("");
  const [formMovingFrom, setFormMovingFrom] = useState("");
  const [formHeardFrom, setFormHeardFrom] = useState("");

  // Fetch reviews from Firestore
  useEffect(() => {
    async function fetchReviews() {
      try {
        const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const firestoreReviews = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Review));
          setReviews([...firestoreReviews, ...SEED_REVIEWS]);
        }
      } catch {
        // Firestore not configured yet — just show seed reviews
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
      const newReview: Omit<Review, "id"> = {
        name: formName.trim(),
        review: formReview.trim(),
        rating: formRating,
        insta: formInsta.trim().replace("@", "") || undefined,
        movingFrom: formMovingFrom.trim() || undefined,
        heardFrom: formHeardFrom.trim() || undefined,
        createdAt: Date.now(),
      };
      const docRef = await addDoc(collection(db, "reviews"), newReview);
      setReviews(prev => [{ ...newReview, id: docRef.id }, ...prev]);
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

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 bg-background/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
            <Logo className="h-24 w-24" />
            <h1 className="text-2xl font-bold text-primary hidden sm:block">VIEW FOR YOU NYC</h1>
        </Link>
        <div className="flex items-center gap-4">
             <Button asChild variant="ghost">
                <Link href="https://instagram.com/justrayid" target="_blank">Instagram</Link>
            </Button>
             <Button onClick={() => setContactOpen(true)} className="bg-accent text-accent-foreground pixel-button hidden md:flex">
                <MessageSquare className="mr-2 h-4 w-4" />
                Get in Touch
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pt-24">
        {/* HERO */}
        <section className="relative h-[50vh] flex flex-col items-center justify-start text-center overflow-hidden p-4 pt-8 mb-16">
          <div className="absolute inset-0 z-0">
             <Cloud style={{ top: '10%', animationDelay: '0s' }} />
             <Cloud style={{ top: '20%', left: '70vw', width: '120px', animationDelay: '5s' }} />
             <Cloud style={{ top: '50%', left: '20vw', width: '80px', animationDelay: '12s' }} />
             <Cloud style={{ top: '80%', left: '80vw', width: '150px', animationDelay: '8s' }} />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-primary">View For You</h1>
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-primary mb-4">NYC</h1>
            <p className="max-w-2xl text-lg mb-8 text-orange-500 whitespace-nowrap">Never rent an apartment sight unseen again. Your eyes and ears on the ground in NYC.</p>
            <Button onClick={() => setContactOpen(true)} size="lg" className="bg-accent text-accent-foreground pixel-button">
                <MessageSquare className="mr-2"/>
                Book Your Tour
            </Button>
          </div>
          <NYCSkyline3D />
        </section>

        {/* WHAT WE DO */}
        <section className="mb-16">
            <SectionTitle>What I Do</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <Card className="pixel-border bg-card">
                    <CardHeader className="border-b-2 border-border p-2 px-4 flex-row justify-between items-center">
                        <CardTitle className="text-lg">Welcome!</CardTitle>
                        <div className="flex gap-1">
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 text-center">
                        <User className="mx-auto h-16 w-16 text-primary mb-4 p-2 bg-primary/10 rounded-full" />
                        <p>Moving to NYC is hard. Finding an apartment you trust, even harder. I will visit any apartment for you, providing detailed video tours and even FaceTime you live from the property so you can rent with confidence from anywhere in the world.</p>
                    </CardContent>
                </Card>
                 <Card className="pixel-border bg-card">
                    <CardHeader className="border-b-2 border-border p-2 px-4 flex-row justify-between items-center">
                        <CardTitle className="text-lg">My Promise</CardTitle>
                        <div className="flex gap-1">
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <ul className="space-y-4">
                           {[
                               "Honest, unbiased video walkthroughs.",
                               "I check your specific concerns.",
                               "Option to FaceTime you live from the property.",
                               "Fast turnaround, because NYC doesn't wait.",
                           ].map(item => (
                                <li key={item} className="flex items-center gap-3">
                                    <div className="w-4 h-4 border-2 border-primary rounded-sm flex items-center justify-center">
                                        <Check className="w-3 h-3 text-primary"/>
                                    </div>
                                    <span>{item}</span>
                                </li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mb-16">
            <SectionTitle>How It Works</SectionTitle>
             <div className="relative">
                <div className="absolute left-0 right-0 top-1/2 h-1 bg-primary/20 hidden md:block"></div>
                <div className="relative grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><MapPin className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">1. Reach Out</h3>
                        <p className="text-sm text-foreground/80">DM me on Instagram <Link href="https://ig.me/m/justrayid" target="_blank" className="text-primary underline">@justrayid</Link> with the apartment address and any questions you have.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><Video className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">2. I Visit</h3>
                        <p className="text-sm text-foreground/80">I go to the apartment, film a detailed tour, get answers to your questions, and can even FaceTime you from the property.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><Send className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">3. You Decide</h3>
                        <p className="text-sm text-foreground/80">Receive the tour videos and make your decision with confidence.</p>
                    </div>
                </div>
                <p className="text-center text-lg text-muted-foreground mt-8">
                    ⚠️ Disclaimer: I am not a licensed property broker. I am just a dude who lives in NYC providing a viewing service.
                </p>
            </div>
        </section>

        {/* ABOUT ME */}
        <section className="mb-16">
            <SectionTitle>About Me</SectionTitle>
            <Card className="pixel-border bg-card">
                <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="shrink-0">
                            <img
                                src="https://i.postimg.cc/PJ12cBvJ/IMG-9475-4.jpg"
                                alt="Rayid"
                                width={180}
                                height={180}
                                className="rounded-full border-4 border-primary object-cover w-[180px] h-[180px]"
                            />
                        </div>
                        <div className="space-y-4 text-center md:text-left">
                            <h3 className="text-2xl font-bold text-primary">{"Hey, I'm Rayid!"}</h3>
                            <p className="text-foreground/80">
                                {"I live in Brooklyn, NYC. I graduated with a Master's in Computer Science ("}
                                <Link href="https://linkedin.com/in/rayidali" target="_blank" className="text-primary underline">LinkedIn</Link>
                                {") and have been unemployed for over a year now. So I started this side hustle."}
                            </p>
                            <p className="text-foreground/80">
                                {"I know how stressful apartment hunting in NYC can be, especially when you're not here yet. I figured I could put my free time to good use by helping people like you see apartments in person, so you don't have to fly out for every listing. That's how View For You was born."}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>

        {/* PRICING & REVIEWS */}
        <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div>
                <SectionTitle>Pricing</SectionTitle>
                <div className="space-y-4">
                    <Card className="pixel-border bg-secondary/50">
                        <CardContent className="p-6">
                            <h3 className="text-2xl font-bold text-primary">Single Tour</h3>
                            <p className="text-4xl font-bold my-2">$49</p>
                            <ul className="text-sm space-y-1 text-foreground/80">
                                {[ "Full HD Video", "Your Questions Answered", "Optional FaceTime Call", "Fast Turnaround" ].map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {f}</li>)}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="pixel-border">
                        <CardContent className="p-6">
                             <h3 className="text-2xl font-bold">Custom Bundles</h3>
                             <p className="text-sm text-foreground/80 mt-2">Need multiple tours? Let's chat for a custom package.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <div>
                 <SectionTitle>Reviews</SectionTitle>
                 <div className="space-y-4">
                     {reviews.map((review, i) => (
                        <Card key={review.id || i} className="pixel-border">
                            <CardContent className="p-4">
                                <div className="flex mb-2">
                                    {[...Array(5)].map((_, j) => <Star key={j} className={`h-4 w-4 ${j < review.rating ? "text-accent fill-accent" : "text-muted"}`} />)}
                                </div>
                                <p className="text-foreground/80 text-sm mb-2">&ldquo;{review.review}&rdquo;</p>
                                <div className="text-right">
                                  <p className="font-bold text-primary text-sm">- {review.name}</p>
                                  {review.insta && (
                                    <Link href={`https://instagram.com/${review.insta}`} target="_blank" className="text-sm text-muted-foreground hover:underline">@{review.insta}</Link>
                                  )}
                                  {review.movingFrom && (
                                    <p className="text-xs text-muted-foreground">Moving from {review.movingFrom}</p>
                                  )}
                                </div>
                            </CardContent>
                        </Card>
                     ))}
                 </div>
                <p className="text-lg text-muted-foreground mt-4 text-center">These are real people, not bots. You can text them on their mentioned Insta to confirm that I{"’"}m legit and this is indeed a helpful service.</p>
                <div className="text-center mt-4">
                  <Button onClick={() => setReviewModalOpen(true)} className="pixel-button bg-primary text-primary-foreground">
                    <Star className="mr-2 h-4 w-4" />
                    Leave a Review
                  </Button>
                </div>
            </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-16" aria-labelledby="faq-heading">
            <SectionTitle>Frequently Asked Questions</SectionTitle>
            <Card className="pixel-border bg-card">
                <CardContent className="p-6 md:p-8">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="why-need-you">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> Why do I need you? Can&#39;t I just ask the landlord for videos or FaceTime?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                This is the most common question I get. Here&#39;s the reality: most property managers and landlords either won&#39;t send you videos at all, or they&#39;ll send you outdated, cherry-picked photos that make the place look way better than it actually is. Their loyalty is to sell the unit — mine isn&#39;t. I don&#39;t care whether you get the apartment or not, so you get an honest, unfiltered look. As for FaceTime — you&#39;d have to get really lucky for a property person to agree to that. And if it&#39;s an open house or they have multiple viewings lined up, there&#39;s no way they can hop on FaceTime with every interested renter. That&#39;s where I come in. I work for you, not for the property. I can show you everything in real time on FaceTime, and you can ask questions on the spot — something that&#39;s just not possible when you&#39;re looking at polished listing photos.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="is-this-legit">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> Is this legit?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                Yes. I&#39;m a real person living in Brooklyn. You can check out my Instagram <a href="https://instagram.com/justrayid" target="_blank" rel="noopener noreferrer" className="text-primary underline">@justrayid</a>, read the reviews on this page, and DM my past clients directly to verify. I&#39;m not hiding behind a brand — it&#39;s just me.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="what-do-i-get">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> What exactly do I get for $49?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                A detailed video walkthrough of the apartment covering everything you&#39;d want to see: rooms, windows, water pressure, natural light, the building hallway, and the surrounding neighborhood. You also get answers to any specific questions you have about the property. If you want, I can FaceTime you live from the apartment too — that&#39;s included.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="how-fast">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> How fast can you visit an apartment?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                It depends on how far the apartment is and what my availability looks like. If I&#39;m available and can make it in time when you message me, I can do it immediately. NYC moves fast and so do I.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="areas-covered">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> What areas of NYC do you cover?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                I cover most of NYC — Manhattan, Brooklyn, Queens, and the Bronx. Staten Island is the one exception since it&#39;s not easily accessible by subway. That said, if you&#39;re down to cover the Uber costs, I can make it happen there too.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="payment">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> How do I pay?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                I accept Zelle, CashApp, Venmo, and PayPal — Zelle and CashApp are preferred. Payment is split: half before I leave for the property, and the other half after the viewing is done.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="fake-listing">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> What if the listing is fake or looks nothing like the photos?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                That&#39;s literally why this service exists. I&#39;ll tell you exactly what I see — no sugarcoating. If something looks sketchy or way different from what was advertised, I&#39;ll let you know so you don&#39;t waste your money on an application fee.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="what-questions-not-to-ask">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> Are there questions I should ask the listing agent directly instead?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                Good question. Stuff that can be easily looked up or answered over text by the property person — like exact square footage, whether there&#39;s parking, move-in costs, or lease terms — I&#39;d suggest asking them directly. It&#39;s not that I can&#39;t ask, I absolutely will if you want me to, but it&#39;s redundant and slows things down. My time at the apartment is best spent showing you what you can&#39;t see from a listing: how the place actually looks, feels, sounds, and smells.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="past-clients">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> Can I talk to past clients?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                Absolutely. Check the reviews section above — those are real people with real Instagram handles. Feel free to message them directly.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="broker">
                            <AccordionTrigger className="text-left text-base font-bold">
                                <span className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary shrink-0" /> Are you a real estate broker?</span>
                            </AccordionTrigger>
                            <AccordionContent className="text-foreground/80 leading-relaxed">
                                No. I&#39;m not a licensed broker and I don&#39;t negotiate leases or sign anything on your behalf. I&#39;m just a guy who lives in NYC and goes to look at the apartment for you. Think of me as your eyes and ears on the ground.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
            </Card>
        </section>

      </main>
        
      {/* CONTACT MODAL */}
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent className="pixel-border bg-card sm:max-w-md">
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="text-2xl font-bold text-primary uppercase tracking-wider">Get in Touch</DialogTitle>
            <DialogDescription className="text-foreground/80">
              The best way to reach me is via Instagram DM.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <Button asChild size="lg" className="bg-accent text-accent-foreground pixel-button w-full">
              <Link href="https://ig.me/m/justrayid" target="_blank">
                <Instagram className="mr-2 h-5 w-5" />
                DM me @justrayid
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground uppercase tracking-wider">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">{"Don't have Instagram? Email me instead."}</p>
              <Button asChild variant="outline" className="pixel-border w-full">
                <Link href="mailto:rayidam@clemson.edu">
                  <Mail className="mr-2 h-4 w-4" />
                  rayidam@clemson.edu
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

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
    

  
