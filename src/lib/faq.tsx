import type { ReactNode } from "react";
import Link from "next/link";
import { INSTAGRAM_URL, PRICE_LABEL } from "@/lib/site";

/**
 * One list drives both the visible FAQ and the FAQPage structured data,
 * so the two can never drift apart (for example when the price changes).
 *
 * `answer` is what visitors read. `schemaQuestion` / `schemaAnswer` are the
 * standalone third-person versions used in JSON-LD and by AI answer engines.
 */
export type FaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
  schemaQuestion?: string;
  schemaAnswer?: string;
};

const link = "font-bold underline decoration-2 underline-offset-2 hover:text-tomato";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "why-need-you",
    question: "Why do I need you? Can't I just ask the landlord for videos or FaceTime?",
    answer: (
      <>
        This is the most common question I get. Here&#39;s the reality: most property managers and landlords either won&#39;t send you videos at all, or they&#39;ll send you outdated, cherry-picked photos that make the place look way better than it actually is. Their loyalty is to sell the unit — mine isn&#39;t. I don&#39;t care whether you get the apartment or not, so you get an honest, unfiltered look. As for FaceTime — you&#39;d have to get really lucky for a property person to agree to that. And if it&#39;s an open house or they have multiple viewings lined up, there&#39;s no way they can hop on FaceTime with every interested renter. That&#39;s where I come in. I work for you, not for the property. I can show you everything in real time on FaceTime, and you can ask questions on the spot — something that&#39;s just not possible when you&#39;re looking at polished listing photos.
      </>
    ),
    schemaQuestion: "Why do I need an apartment viewing service? Can't I just ask the landlord for videos or FaceTime?",
    schemaAnswer:
      "Most property managers and landlords either won't send you videos at all, or they'll send you outdated, cherry-picked photos that make the place look better than it is. Their loyalty is to sell the unit. View For You NYC works for you, not the property. At open houses or multiple viewings, landlords can't FaceTime every interested renter. We show you the apartment in real time on FaceTime so you can ask questions on the spot — something that's not possible with polished listing photos.",
  },
  {
    id: "is-this-legit",
    question: "Is this legit?",
    answer: (
      <>
        Yes. I&#39;m a real person living in Brooklyn. You can check out my Instagram{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={link}>
          @justrayid
        </a>
        , read the reviews on this page, and DM my past clients directly to verify. I&#39;m not hiding behind a brand — it&#39;s just me.
      </>
    ),
    schemaQuestion: "Is View For You NYC legit?",
    schemaAnswer:
      "Yes. View For You NYC is run by a real person living in Brooklyn. You can check out @justrayid on Instagram, read verified reviews, and DM past clients directly to confirm the service is real and helpful.",
  },
  {
    id: "what-do-i-get",
    question: `What exactly do I get for ${PRICE_LABEL}?`,
    answer: (
      <>
        A detailed video walkthrough of the apartment covering everything you&#39;d want to see: rooms, windows, water pressure, natural light, the building hallway, and the surrounding neighborhood. You also get answers to any specific questions you have about the property. If you want, I can FaceTime you live from the apartment too — that&#39;s included.
      </>
    ),
    schemaQuestion: `What do I get with a ${PRICE_LABEL} apartment tour in NYC?`,
    schemaAnswer:
      "A detailed video walkthrough covering rooms, windows, water pressure, natural light, building hallway, and the surrounding neighborhood. You also get answers to specific questions about the property and the option for a live FaceTime call from the apartment — all included.",
  },
  {
    id: "how-fast",
    question: "How fast can you visit an apartment?",
    answer: (
      <>
        It depends on how far the apartment is and what my availability looks like. If I&#39;m available and can make it in time when you message me, I can do it immediately. NYC moves fast and so do I.
      </>
    ),
    schemaQuestion: "How fast can you visit an apartment in NYC?",
    schemaAnswer:
      "It depends on distance and availability. If available and able to make it in time, same-day visits are possible. NYC moves fast and so does View For You.",
  },
  {
    id: "areas-covered",
    question: "What areas of NYC do you cover?",
    answer: (
      <>
        I cover most of NYC — Manhattan, Brooklyn, Queens, and the Bronx. Staten Island is the one exception since it&#39;s not easily accessible by subway. That said, if you&#39;re down to cover the Uber costs, I can make it happen there too.
      </>
    ),
    schemaQuestion: "What areas of NYC does View For You cover?",
    schemaAnswer:
      "View For You covers Manhattan, Brooklyn, Queens, and the Bronx. Staten Island is not covered by default since it's not subway-accessible, but can be arranged if you cover the Uber costs.",
  },
  {
    id: "payment",
    question: "How do I pay?",
    answer: (
      <>
        I accept Zelle, CashApp, Venmo, and PayPal — Zelle and CashApp are preferred. Payment is split: half before I leave for the property, and the other half after the viewing is done.
      </>
    ),
    schemaQuestion: "How do I pay for an apartment viewing in NYC?",
    schemaAnswer:
      "Zelle, CashApp, Venmo, and PayPal are accepted — Zelle and CashApp are preferred. Payment is split: half before leaving for the property, and the other half after the viewing is complete.",
  },
  {
    id: "fake-listing",
    question: "What if the listing is fake or looks nothing like the photos?",
    answer: (
      <>
        That&#39;s literally why this service exists. I&#39;ll tell you exactly what I see — no sugarcoating. If something looks sketchy or way different from what was advertised, I&#39;ll let you know so you don&#39;t waste your money on an application fee.
      </>
    ),
    schemaQuestion: "What if the NYC apartment listing is fake or looks different from the photos?",
    schemaAnswer:
      "That's exactly why this service exists. View For You provides honest, unfiltered feedback. If something looks sketchy or different from what was advertised, you'll know before wasting money on an application fee.",
  },
  {
    id: "what-questions-not-to-ask",
    question: "Are there questions I should ask the listing agent directly instead?",
    answer: (
      <>
        Good question. Stuff that can be easily looked up or answered over text by the property person — like exact square footage, whether there&#39;s parking, move-in costs, or lease terms — I&#39;d suggest asking them directly. It&#39;s not that I can&#39;t ask, I absolutely will if you want me to, but it&#39;s redundant and slows things down. My time at the apartment is best spent showing you what you can&#39;t see from a listing: how the place actually looks, feels, sounds, and smells.
      </>
    ),
    schemaQuestion: "What questions should I ask the listing agent instead of the apartment viewer?",
    schemaAnswer:
      "Things that can be looked up or answered by text — like exact square footage, parking availability, move-in costs, or lease terms — are best asked to the property manager directly. The apartment viewing time is best spent showing you what you can't see from a listing: how the place actually looks, feels, sounds, and smells.",
  },
  {
    id: "past-clients",
    question: "Can I talk to past clients?",
    answer: (
      <>
        Absolutely. Check the{" "}
        <Link href="/reviews" className={link}>
          reviews page
        </Link>{" "}
        — those are real people with real Instagram handles. Feel free to message them directly.
      </>
    ),
    // Not in the original structured data; kept visible-only.
  },
  {
    id: "broker",
    question: "Are you a real estate broker?",
    answer: (
      <>
        No. I&#39;m not a licensed broker and I don&#39;t negotiate leases or sign anything on your behalf. I&#39;m just a guy who lives in NYC and goes to look at the apartment for you. Think of me as your eyes and ears on the ground.
      </>
    ),
    schemaQuestion: "Is View For You NYC a real estate broker?",
    schemaAnswer:
      "No. View For You NYC is not a licensed broker and does not negotiate leases or sign anything on your behalf. It is a viewing service — your eyes and ears on the ground in NYC.",
  },
];
