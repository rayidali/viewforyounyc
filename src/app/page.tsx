import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import rayidPhoto from "../../public/images/rayid-brooklyn-bridge.jpg";
import rayidSticker from "../../public/images/rayid-sticker.webp";
import logoFull from "../../public/brand/logo-full.png";
import { BookButton, ContactOptions, WhatToSend } from "@/components/contact";
import { ArrowDown, ArrowRight, ArrowSwoop, BoxCheck, Scribble, Sparkle, Squiggle, StepNumber } from "@/components/doodles";
import JsonLd from "@/components/json-ld";
import ReviewNote, { Stars } from "@/components/review-note";
import Skyline from "@/components/skyline";
import Sticker, { Cursor, Deco, PriceBurst } from "@/components/sticker";
import { FAQ_ITEMS } from "@/lib/faq";
import { getReviews, ratingSummary } from "@/lib/reviews";
import { businessSchema, faqSchema, graph, personSchema, serviceSchema, websiteSchema } from "@/lib/schema";
import { BOROUGHS, HALF_PRICE_LABEL, INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, LINKEDIN_URL, PAYMENT_METHODS, PRICE_LABEL } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const STEPS = [
  {
    sticker: "chat",
    title: "You send me the address",
    body: (
      <>
        DM me on Instagram{" "}
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="link" data-track="contact_instagram" data-track-source="steps">
          @{INSTAGRAM_HANDLE}
        </a>{" "}
        with the apartment address and any questions you have.
      </>
    ),
  },
  {
    sticker: "phone",
    title: "I go see it in person",
    body: <>I go to the apartment, film a detailed tour, get answers to your questions, and can even FaceTime you from the property.</>,
  },
  {
    sticker: "video",
    title: "You watch and decide",
    body: <>Receive the tour videos and make your decision with confidence.</>,
  },
];

const PROMISES = [
  "Honest, unbiased video walkthroughs.",
  "I check your specific concerns.",
  "Option to FaceTime you live from the property.",
  "Fast turnaround, because NYC doesn't wait.",
];

const CHECKLIST = [
  "Every room",
  "Windows and natural light",
  "Water pressure",
  "The building hallway",
  "The street and neighborhood",
  "How it sounds (noise)",
  "How it smells",
  "Anything on your list",
];

const INCLUDED = ["Full HD Video", "Your Questions Answered", "Optional FaceTime Call", "Fast Turnaround"];

// A sample of places in the four boroughs, all on the subway.
const NEIGHBORHOODS = [
  "Williamsburg",
  "Astoria",
  "Harlem",
  "Bushwick",
  "Upper West Side",
  "Long Island City",
  "Bed-Stuy",
  "East Village",
  "Park Slope",
  "Washington Heights",
  "Crown Heights",
  "Chelsea",
  "Greenpoint",
  "Jackson Heights",
  "Lower East Side",
  "Mott Haven",
  "Hell's Kitchen",
  "Sunnyside",
  "Upper East Side",
  "Downtown Brooklyn",
];

function SectionHeading({ tag, children }: { tag?: string; children: React.ReactNode }) {
  return (
    <div className="text-center" data-reveal="">
      {tag && <p className="tag">{tag}</p>}
      <h2 className="display display-sticker mt-4 text-[clamp(2.7rem,9vw,4.75rem)]">{children}</h2>
    </div>
  );
}

export default async function Home() {
  const reviews = await getReviews();
  const summary = ratingSummary(reviews);
  const latest = reviews.slice(0, 3);

  return (
    <>
      <JsonLd data={graph(websiteSchema(), businessSchema(reviews), personSchema(), serviceSchema(), faqSchema())} />

      <main id="main">
        {/* ───────────── HERO ───────────── */}
        {/*
          The street scene is sized with CSS variables:
            --sky-h     height of the skyline drawing
            --sky-lift  gap between the skyline and the bottom of the hero
          Its ground line sits 10.74% of --sky-h above the drawing's bottom edge,
          which is what the taxi, pigeon and (on phones) the photo sticker stand on.
        */}
        <section className="relative overflow-hidden [--pigeon-w:3.5rem] [--sky-h:200px] [--sky-lift:1.5rem] [--taxi-w:4.75rem] sm:[--pigeon-w:4rem] sm:[--sky-h:270px] sm:[--taxi-w:6rem] lg:[--pigeon-w:5rem] lg:[--sky-h:min(23.3vw,25rem)] lg:[--sky-lift:2.5rem] lg:[--taxi-w:7.5rem]">
          <div className="mat-ruler" aria-hidden="true" />

          {/* the street: skyline, with a taxi driving past */}
          <Skyline className="absolute bottom-[var(--sky-lift)] left-0 block h-[var(--sky-h)] w-full max-w-none opacity-90 lg:left-[-9%] lg:w-[118%]" />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--sky-lift)_+_var(--sky-h)_*_0.1074_-_var(--taxi-w)_*_0.112)]"
            aria-hidden="true"
          >
            <div className="drive w-[var(--taxi-w)]">
              <Sticker name="taxi" className="w-full" />
            </div>
          </div>

          {/* desk objects at the edges */}
          <Deco name="scissors" angle={196} reveal={false} className="-left-[4.5rem] top-[26rem] hidden w-48 min-[1380px]:block" />
          <Deco name="stickypad" reveal={false} className="-right-12 top-24 hidden w-40 min-[1380px]:block" />
          <Deco name="paperball" reveal={false} className="-right-8 top-[31rem] hidden w-24 min-[1380px]:block" />

          <div className={`${wrap} relative z-10 pt-8 sm:pt-12`}>
            <div className="relative flex items-end justify-between gap-6">
              <h1>
                <span className="tag">NYC apartment viewing service</span>
                <span className="display display-sticker mt-5 block text-[clamp(3.3rem,16.5vw,6.4rem)]">
                  <span className="block lg:inline">View For You</span> <span className="block text-mustard lg:inline">NYC</span>
                </span>
              </h1>
              <div className="absolute -bottom-11 right-0 z-10 sm:-bottom-6 lg:static lg:shrink-0">
                <PriceBurst price={PRICE_LABEL} label="per apartment" className="w-[7rem] text-[0.86rem] sm:w-36 sm:text-base lg:w-44 lg:text-[1.2rem]" />
              </div>
            </div>

            <div className="mt-8 grid gap-x-8 lg:grid-cols-[minmax(0,38rem)_1fr]">
              <div className="lg:pb-[calc(var(--sky-h)_+_var(--sky-lift)_-_3.5rem)]">
                <div className="paper relative p-6 sm:p-9">
                  <Sticker name="pin" eager className="absolute -top-5 left-1/2 -ml-5 w-10" />
                  <p className="display text-[clamp(2rem,6.4vw,2.9rem)]">
                    Can&apos;t visit the apartment?{" "}
                    <span className="relative inline-block whitespace-nowrap" data-reveal="wipe">
                      I&apos;ll go see it
                      <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-tomato" />
                    </span>{" "}
                    for you.
                  </p>
                  <p className="mt-6 text-xl leading-relaxed">
                    Pay someone to view an apartment for you in NYC. I go there in person, film an HD video tour, and can FaceTime you live from the apartment.
                  </p>
                  <p className="mt-3 text-lg text-ink/80">Never rent an apartment sight unseen again. Your eyes and ears on the ground in NYC.</p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <span className="relative inline-block">
                      <BookButton source="hero" className="btn btn-primary">
                        Book a tour
                      </BookButton>
                      <Cursor className="tap pointer-events-none absolute -bottom-6 -right-5 h-10 w-9" />
                    </span>
                    <a href="#how-it-works" className="btn">
                      How it works
                    </a>
                  </div>

                  {summary && (
                    <Link href="/reviews" className="group mt-8 inline-flex min-h-[44px] flex-wrap items-center gap-x-3 gap-y-1">
                      <Stars rating={Math.round(Number(summary.average))} />
                      <span className="text-lg font-bold underline decoration-2 underline-offset-4 group-hover:text-tomato">
                        {summary.average} from {summary.count} reviews
                      </span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Rayid, cut out of his photo as a big die-cut sticker.
                  Phones: he stands on the skyline's ground line. Desktop: he sits high in
                  the column, level with the pitch card, with the skyline below him. */}
              <div className="relative h-[25.5rem] sm:h-[31rem] lg:h-auto">
                <p className="hand absolute left-1 top-3 z-10 text-[1.75rem] leading-none text-paper sm:text-4xl lg:left-[2%] lg:top-1 lg:text-[2.5rem]">
                  Hi, I&apos;m Rayid!
                </p>
                <ArrowSwoop
                  data-reveal="draw"
                  className="absolute left-[5.5rem] top-[2.9rem] h-9 w-14 text-paper sm:left-[9rem] sm:top-[3.5rem] sm:h-12 sm:w-20 lg:left-[57%] lg:top-[0.6rem] lg:h-14 lg:w-24"
                />

                <Image
                  src={rayidSticker}
                  alt="Rayid, who runs View For You NYC and goes to see the apartments in person, making a peace sign"
                  priority
                  sizes="(min-width: 1024px) 432px, (min-width: 640px) 304px, 240px"
                  className="cutout absolute bottom-[calc(var(--sky-lift)_+_var(--sky-h)_*_0.1074_-_0.4rem)] right-0 h-auto w-[15rem] sm:w-[19rem] lg:bottom-auto lg:top-[4.25rem] lg:w-[27rem]"
                />

                <p
                  className="label-sticker absolute bottom-[calc(var(--sky-lift)_+_var(--sky-h)_*_0.1074_-_1.1rem)] right-2 z-10 text-base sm:text-lg lg:bottom-auto lg:top-[32.25rem]"
                  data-reveal="pop"
                >
                  <Sticker name="rainbow" className="w-12 sm:w-14" />
                  LGBTQ+ friendly
                </p>

                <Deco
                  name="pigeon"
                  motion="peck"
                  reveal={false}
                  className="bottom-[calc(var(--sky-lift)_+_var(--sky-h)_*_0.1074_-_var(--pigeon-w)_*_0.12)] left-[4%] w-[var(--pigeon-w)] lg:-left-[18%]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── SOUND FAMILIAR? ───────────── */}
        <section aria-labelledby="familiar">
          <h2 id="familiar" className="sr-only">
            Sound familiar?
          </h2>
          <div className="band-row bg-tomato text-[#fffaf0]">
            <p className="band-ask">Moving to NYC…</p>
            <p className="band-shout display">but can&apos;t fly in to see the apartment?</p>
          </div>
          <div className="band-row bg-mustard text-ink">
            <p className="band-ask">Worried the place…</p>
            <p className="band-shout display">looks nothing like the photos?</p>
          </div>
          <div className="band-row bg-leaf text-[#fffaf0]">
            <p className="band-ask">Scared the listing…</p>
            <p className="band-shout display">is fake, or a scam?</p>
          </div>
          <div className="relative overflow-hidden border-y-[2.5px] border-ink bg-tomato px-5 py-10 sm:py-14">
            <p className="display display-sticker relative z-10 mx-auto max-w-4xl text-center text-[clamp(2.4rem,9vw,5rem)]">
              Well.. you&apos;re in the <span className="text-mustard">right place!</span>
            </p>
            <Sparkle className="twinkle absolute left-[5%] top-5 h-8 w-8 text-mustard" />
            <Sparkle className="twinkle absolute bottom-5 right-[6%] h-10 w-10 text-paper" style={stagger(1)} />
            <Sparkle className="twinkle absolute right-[24%] top-4 hidden h-5 w-5 text-paper sm:block" style={stagger(2)} />
            <Deco name="box" motion="bob" className="bottom-3 left-[3%] hidden w-28 lg:block" />
            <Deco name="keys" motion="bob" i={2} className="right-[3%] top-4 hidden w-28 lg:block" />
          </div>
        </section>

        {/* ───────────── HOW IT WORKS ───────────── */}
        <section id="how-it-works" className="relative overflow-x-clip py-16 sm:py-24">
          <Deco name="glasses" angle={-28} reveal={false} className="-left-20 top-24 hidden w-56 min-[1380px]:block" />
          <Deco name="pen" angle={78} reveal={false} className="-right-24 bottom-40 hidden w-64 min-[1380px]:block" />

          <div className={wrap}>
            <SectionHeading tag="3 steps">How it works</SectionHeading>

            <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
              {STEPS.map(({ sticker, title, body }, i) => (
                <li key={title} className="relative" data-reveal="" style={stagger(i)}>
                  <article className="paper index-card relative h-full px-6 pb-7 pt-6">
                    <Sticker name="pin" className="absolute -top-5 left-1/2 -ml-5 hidden w-10 md:block" />
                    <div className="flex items-center justify-between">
                      <StepNumber n={i + 1} className="h-[4.5rem] w-[4.5rem]" />
                      <span className="block w-24" data-reveal="pop" style={stagger(i + 2)}>
                        <Sticker name={sticker} className="w-full" />
                      </span>
                    </div>
                    <h3 className="display mt-4 text-[2rem]">{title}</h3>
                    <p className="mt-3 text-lg">{body}</p>
                  </article>
                  {i < STEPS.length - 1 && (
                    <>
                      <ArrowRight data-reveal="draw" style={stagger(i + 3)} className="absolute -right-8 top-16 z-10 hidden h-9 w-16 text-mustard md:block lg:-right-12 lg:w-20" />
                      <ArrowDown data-reveal="draw" className="absolute -bottom-[3.4rem] left-1/2 z-10 -ml-3 h-12 w-6 text-mustard md:hidden" />
                    </>
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-14 flex flex-col items-center gap-4 text-center" data-reveal="">
              <BookButton source="how_it_works" className="btn btn-yellow">
                Send me an address
              </BookButton>
              <p className="max-w-xl text-base text-paper/90">
                <strong>Disclaimer:</strong> I am not a licensed property broker. I am just a dude who lives in NYC providing a viewing service.
              </p>
            </div>
          </div>
        </section>

        {/* ───────────── WHAT YOU GET ───────────── */}
        <section id="what-you-get" className="relative overflow-x-clip pb-16 sm:pb-24">
          <Deco name="earbuds" reveal={false} className="-right-16 top-10 hidden w-52 min-[1380px]:block" />

          <div className={wrap}>
            <SectionHeading tag="What I do">What you get</SectionHeading>

            <div className="mt-14 grid items-start gap-16 lg:grid-cols-2 lg:gap-10">
              <div className="relative" data-reveal="">
                <div className="paper relative p-7 sm:p-10">
                  <Sticker name="pin" className="absolute -top-5 left-1/2 -ml-5 w-10" />
                  <p className="display text-[2.1rem] sm:text-[2.5rem]">Moving to NYC is hard. Finding an apartment you trust, even harder.</p>
                  <p className="mt-5 text-xl leading-relaxed">
                    I will visit any apartment for you, providing detailed video tours and even FaceTime you live from the property so you can rent with confidence from anywhere in the world.
                  </p>
                  <h3 className="hand mt-8 text-3xl text-pen">My promise</h3>
                  <ul className="mt-4 space-y-3.5">
                    {PROMISES.map((item, i) => (
                      <li key={item} className="flex items-start gap-3 text-lg">
                        <BoxCheck seed={i + 2} data-reveal="draw" style={stagger(i)} className="mt-0.5 h-8 w-8 shrink-0 text-tomato" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Deco name="pencil" reveal={false} className="-bottom-9 left-6 hidden w-64 lg:block" />
              </div>

              <div className="relative" data-reveal="" style={stagger(1)}>
                <div className="paper paper-white relative p-7 pt-12 sm:p-10 sm:pt-14">
                  <Sticker name="binderclip" className="absolute -top-9 left-1/2 -ml-8 w-16" />
                  <h3 className="display text-[2.1rem] sm:text-[2.5rem]">What I check on every tour</h3>
                  <ul className="mt-6 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                    {CHECKLIST.map((item, i) => (
                      <li key={item} className="flex items-start gap-3 text-lg">
                        <BoxCheck seed={i + 9} data-reveal="draw" style={stagger(i)} className="mt-0.5 h-8 w-8 shrink-0 text-pen" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 border-t-2 border-dashed border-ink/30 pt-5 text-base">
                    Want the full list?{" "}
                    <Link href="/nyc-apartment-viewing-checklist" className="link">
                      See my NYC apartment viewing checklist
                    </Link>
                    .
                  </p>
                </div>
                <div className="sticky-note sticky-note-pink relative z-10 -mt-4 ml-auto mr-3 w-60 px-5 py-4">
                  <p className="hand text-[1.4rem] leading-tight">I work for you, not for the property.</p>
                </div>
                <Deco name="brownstone" motion="bob" className="-bottom-6 left-2 w-24 sm:w-28" />
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── PRICING ───────────── */}
        <section id="pricing" className="relative overflow-hidden border-y-[2.5px] border-ink bg-mustard py-16 sm:py-20">
          <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2 lg:gap-10`}>
            <div data-reveal="">
              <p className="tag tag-ink">Pricing</p>
              <h2 className="display mt-4 text-[clamp(2.6rem,8vw,4.25rem)]">How much does it cost?</h2>
              <div className="relative mt-8 inline-block px-6 py-3" data-reveal="wipe">
                <Scribble className="absolute inset-0 h-full w-full text-tomato" />
                <p className="display relative text-[clamp(5.5rem,22vw,9rem)] leading-[0.85]">{PRICE_LABEL}</p>
              </div>
              <p className="hand mt-3 text-[1.9rem] leading-tight">per apartment</p>
              <div className="mt-8">
                <BookButton source="pricing" className="btn btn-primary">
                  Book a tour
                </BookButton>
              </div>
              <div className="paper relative mt-12 max-w-sm p-5">
                <Sticker name="pin" className="absolute -top-5 left-6 w-10" />
                <h3 className="display text-2xl">Custom Bundles</h3>
                <p className="mt-2 text-base">Need multiple tours? Let&apos;s chat for a custom package.</p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md" data-reveal="" style={stagger(1)}>
              <div className="receipt-paper receipt px-4 pb-7 pt-7 text-[0.9rem] leading-relaxed sm:px-8 sm:text-[0.98rem]">
                <p className="text-center text-lg font-bold tracking-widest">VIEW FOR YOU NYC</p>
                <p className="text-center">Brooklyn, New York</p>
                <p className="my-3 border-t-2 border-dashed border-ink/50" />
                <h3 className="flex items-baseline justify-between gap-3 text-lg font-bold">
                  <span>Single Tour</span>
                  <span>{PRICE_LABEL}.00</span>
                </h3>
                <ul>
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="pl-3">{item}</span>
                      <span className="flex-1 -translate-y-1 border-b-2 border-dotted border-ink/40" aria-hidden="true" />
                      <span>included</span>
                    </li>
                  ))}
                </ul>
                <p className="my-3 border-t-2 border-dashed border-ink/50" />
                <p className="flex items-baseline justify-between text-xl font-bold">
                  <span>TOTAL</span>
                  <span>{PRICE_LABEL}.00</span>
                </p>
                <p className="flex items-baseline justify-between">
                  <span>Before the visit</span>
                  <span>{HALF_PRICE_LABEL}.00</span>
                </p>
                <p className="flex items-baseline justify-between">
                  <span>After the visit</span>
                  <span>{HALF_PRICE_LABEL}.00</span>
                </p>
                <p className="my-3 border-t-2 border-dashed border-ink/50" />
                <p className="text-center">{PAYMENT_METHODS.join(" / ")}</p>
                <p className="mt-2 text-center font-bold tracking-widest">* THANK YOU *</p>
              </div>
              <Deco name="coffee" motion="bob" className="-right-3 -top-10 w-20 sm:-right-10 sm:w-24" />
              <Deco name="pizza" motion="bob" i={2} className="-bottom-12 -left-2 w-20 sm:-left-12 sm:w-28" />
            </div>
          </div>
        </section>

        {/* ───────────── ABOUT ───────────── */}
        <section id="about" className="relative overflow-x-clip py-16 sm:py-24">
          <Deco name="folders" reveal={false} className="-left-28 bottom-0 hidden w-72 min-[1380px]:block" />
          <Deco name="star" reveal={false} className="-right-6 top-16 hidden w-20 min-[1380px]:block" />

          <div className={wrap}>
            <SectionHeading tag="About me">Who am I?</SectionHeading>

            <div className="mt-16 grid items-start gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <div className="relative mx-auto w-full max-w-[26rem]" data-reveal="">
                <figure className="polaroid">
                  <Sticker name="pin" className="absolute -top-5 left-1/2 z-10 -ml-5 w-10" />
                  <Image
                    src={rayidPhoto}
                    alt="Rayid from View For You NYC at night in Brooklyn Bridge Park, with the Brooklyn Bridge and Lower Manhattan lit up behind him"
                    sizes="(min-width: 1024px) 400px, 90vw"
                    placeholder="blur"
                  />
                  <figcaption className="text-3xl">me, by the Brooklyn Bridge</figcaption>
                </figure>
                <Deco name="bagel" motion="bob" className="-bottom-10 -right-2 w-24 sm:-right-8 sm:w-28" />
              </div>

              <div className="paper relative p-7 sm:p-10" data-reveal="" style={stagger(1)}>
                <Sticker name="pin" className="absolute -top-5 left-1/2 -ml-5 w-10" />
                <h3 className="display text-[clamp(2.4rem,7vw,3.5rem)]">Hey, I&apos;m Rayid!</h3>
                <p className="mt-5 text-xl leading-relaxed">
                  {"I live in Brooklyn, NYC. I have a Master's in Computer Science ("}
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link">
                    LinkedIn
                  </a>
                  {"), and then AI took my job. So I started this side hustle."}
                </p>
                <p className="mt-4 text-xl leading-relaxed">
                  {"I know how stressful apartment hunting in NYC can be, especially when you're not here yet. I figured I could put my free time to good use by helping people like you see apartments in person, so you don't have to fly out for every listing. That's how View For You was born."}
                </p>

                <p className="mt-7 border-t-2 border-dashed border-ink/30 pt-5 text-lg">
                  Want to check I&apos;m legit? Look me up on Instagram at{" "}
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link" data-track="contact_instagram" data-track-source="about">
                    @{INSTAGRAM_HANDLE}
                  </a>
                  , or{" "}
                  <Link href="/reviews" className="link">
                    message my past clients
                  </Link>
                  .
                </p>

                <p className="hand mt-7 text-4xl text-pen">- Rayid</p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── REVIEWS ───────────── */}
        <section id="reviews" className="relative overflow-x-clip pb-16 sm:pb-24">
          <div className={wrap}>
            <SectionHeading tag="Reviews">What people say</SectionHeading>
            <p className="hand mx-auto mt-4 max-w-xl text-center text-2xl text-mustard" data-reveal="">
              Real people, not bots. DM them on Insta to verify.
            </p>

            {latest.length > 0 && (
              <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-7">
                {latest.map((review, i) => (
                  <li key={review.id ?? i} data-reveal="" style={stagger(i)}>
                    <ReviewNote review={review} index={i} />
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-12 text-center" data-reveal="">
              <Link href="/reviews" className="btn btn-yellow">
                See all {reviews.length > 3 ? `${reviews.length} ` : ""}reviews
              </Link>
            </div>
          </div>
        </section>

        {/* ───────────── WHERE I GO ───────────── */}
        <section id="areas" className="relative overflow-hidden border-y-[2.5px] border-ink bg-leaf pt-12 text-[#fffaf0] sm:pt-14">
          <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]`}>
            <div data-reveal="">
              <h2 className="display text-[clamp(2.4rem,7vw,3.75rem)]">Where I go in NYC</h2>
              <p className="mt-3 max-w-md text-xl">Anywhere the subway goes. Send me the address and I&apos;ll tell you how soon I can get there.</p>
            </div>
            <div>
              <ul className="flex flex-wrap gap-3">
                {BOROUGHS.map((b, i) => (
                  <li
                    key={b}
                    data-reveal="pop"
                    style={stagger(i)}
                    className="inline-flex items-center gap-2 border-[2.5px] border-ink bg-paper px-4 py-2 text-xl font-extrabold text-ink shadow-[3px_4px_0_var(--ink)]"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-lg" data-reveal="">
                <strong>Staten Island?</strong> It&apos;s not easy to reach by subway, but if you&apos;re down to cover the Uber costs, I can make it happen there too.
              </p>
            </div>
          </div>

          {/* a train riding along the bottom, over a ticker of neighborhoods */}
          <div className="pointer-events-none relative mt-8 h-16 sm:h-20" aria-hidden="true">
            <div className="ride absolute bottom-0 left-2 w-16 sm:w-20" style={{ "--ride": "calc(100vw - 6rem)" } as CSSProperties}>
              <Sticker name="subway" className="w-full" />
            </div>
          </div>
          <div className="marquee border-t-[2.5px] border-ink bg-ink py-3 text-lg font-extrabold uppercase tracking-wider text-paper">
            <div className="marquee-track">
              <ul className="marquee-group" aria-label="Some of the neighborhoods I can get to">
                {NEIGHBORHOODS.map((n) => (
                  <li key={n} className="flex items-center gap-7 whitespace-nowrap">
                    {n}
                    <Sparkle className="h-4 w-4 text-mustard" />
                  </li>
                ))}
              </ul>
              <ul className="marquee-group" aria-hidden="true">
                {NEIGHBORHOODS.map((n) => (
                  <li key={n} className="flex items-center gap-7 whitespace-nowrap">
                    {n}
                    <Sparkle className="h-4 w-4 text-mustard" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section id="faq" className="relative overflow-x-clip py-16 sm:py-24" aria-labelledby="faq-heading">
          <Deco name="stickypad" reveal={false} className="-left-14 top-40 hidden w-36 min-[1380px]:block" />
          <Deco name="paperball" reveal={false} className="-right-6 bottom-24 hidden w-28 min-[1380px]:block" />

          <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
            <div className="text-center" data-reveal="">
              <p className="tag">FAQ</p>
              <h2 id="faq-heading" className="display display-sticker mt-4 text-[clamp(2.4rem,8vw,4.25rem)]">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="paper relative mt-14 px-5 py-3 sm:px-10 sm:py-6" data-reveal="">
              <Sticker name="binderclip" className="absolute -top-9 left-[12%] w-16" />
              <Sticker name="binderclip" className="absolute -top-9 right-[12%] w-16" />
              {FAQ_ITEMS.map((item) => (
                <details key={item.id} id={`faq-${item.id}`} className="faq-item">
                  <summary>
                    <span className="faq-mark" aria-hidden="true">
                      +
                    </span>
                    <h3 className="inline text-[1.1875rem] font-extrabold">{item.question}</h3>
                  </summary>
                  <div className="faq-answer text-lg leading-relaxed">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── BOOK ───────────── */}
        <section id="book" className="relative overflow-hidden border-t-[2.5px] border-ink bg-tomato py-16 sm:py-20">
          <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
            <div className="relative text-[#fffaf0]" data-reveal="">
              <h2 className="display display-sticker text-[clamp(2.8rem,10vw,5.25rem)]">
                Ready? <span className="text-mustard">Send me the address.</span>
              </h2>
              <div className="sticky-note relative mt-9 inline-block px-6 py-5">
                <p className="hand mb-2 text-2xl">What to send me:</p>
                <WhatToSend className="text-lg" />
              </div>
              <Deco name="box" motion="bob" className="-bottom-4 right-0 hidden w-28 sm:block lg:right-6" />
            </div>
            <div className="paper relative mx-auto w-full max-w-md p-6 sm:p-8" data-reveal="" style={stagger(1)}>
              <Sticker name="pin" className="absolute -top-5 left-1/2 -ml-5 w-10" />
              <Image src={logoFull} alt="View For You New York" sizes="120px" className="mx-auto mb-5 h-auto w-28" />
              <ContactOptions source="book_section" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
