import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import rayidPhoto from "../../public/images/rayid-brooklyn-bridge.jpg";
import { BookButton } from "@/components/contact";
import JsonLd from "@/components/json-ld";
import Sticker from "@/components/sticker";
import { breadcrumbSchema, BUSINESS_ID, graph, PERSON_ID } from "@/lib/schema";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PRICE_LABEL, SITE_NAME, SITE_URL } from "@/lib/site";

export type GuideInfo = {
  path: string;
  /** <title> */
  title: string;
  /** Short name for breadcrumbs and cards */
  shortTitle: string;
  description: string;
  keywords: string[];
  published: string;
  updated: string;
};

export function guideMetadata(guide: GuideInfo): Metadata {
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: guide.path },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: guide.path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      authors: ["Rayid"],
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: guide.shortTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: ["/og.jpg"],
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Shared frame for the long-form guide pages. */
export default function GuideShell({
  guide,
  tag,
  heading,
  lede,
  children,
}: {
  guide: GuideInfo;
  tag: string;
  heading: ReactNode;
  lede: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "Article",
            "@id": `${SITE_URL}${guide.path}#article`,
            headline: guide.shortTitle,
            description: guide.description,
            datePublished: guide.published,
            dateModified: guide.updated,
            inLanguage: "en-US",
            image: `${SITE_URL}/og.jpg`,
            mainEntityOfPage: `${SITE_URL}${guide.path}`,
            author: { "@id": PERSON_ID, "@type": "Person", name: "Rayid", url: SITE_URL },
            publisher: { "@id": BUSINESS_ID },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: guide.shortTitle, path: guide.path },
          ])
        )}
      />

      <main id="main" className="mx-auto w-full max-w-4xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
        <nav aria-label="Breadcrumb" className="text-base font-bold text-paper">
          <Link href="/" className="underline decoration-2 underline-offset-4 hover:text-mustard">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span aria-current="page">{guide.shortTitle}</span>
        </nav>

        <header className="mt-8">
          <p className="tag">{tag}</p>
          <h1 className="display display-sticker mt-4 text-[clamp(2.5rem,9vw,4.75rem)]">{heading}</h1>
          <div className="paper relative mt-12 p-6 pt-8 sm:p-8 sm:pt-9">
            <Sticker name="pin" eager className="absolute -top-5 left-1/2 -ml-5 w-10" />
            <div className="text-xl leading-relaxed">{lede}</div>
            <p className="mt-5 flex items-center gap-3 border-t-2 border-dashed border-ink/30 pt-4 text-base">
              <Image src={rayidPhoto} alt="" sizes="44px" className="h-11 w-11 shrink-0 rounded-full border-2 border-ink object-cover object-[50%_62%]" />
              <span>
                By <strong>Rayid</strong>, who views NYC apartments for people who can&apos;t be here. Updated {formatDate(guide.updated)}.
              </span>
            </p>
          </div>
        </header>

        <article className="paper paper-white relative mt-14 px-5 pb-8 pt-12 sm:px-10 sm:pb-12 sm:pt-14">
          <Sticker name="binderclip" className="absolute -top-9 left-1/2 -ml-8 w-16" />
          <div className="guide">{children}</div>
        </article>

        <aside className="relative mt-12 border-[2.5px] border-ink bg-mustard p-6 shadow-[5px_6px_0_var(--ink)] sm:p-9" data-reveal="">
          <h2 className="display text-[clamp(2rem,6vw,3rem)]">Can&apos;t be there yourself? I&apos;ll go.</h2>
          <p className="mt-4 max-w-2xl text-xl">
            Send me the address. I visit the apartment in person, film everything, and can FaceTime you from inside.{" "}
            <strong>{PRICE_LABEL} per apartment.</strong>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BookButton source={`guide_${guide.path.slice(1)}`} className="btn btn-primary">
              Book a tour
            </BookButton>
            <Link href="/#how-it-works" className="link text-lg">
              See how it works
            </Link>
            <Link href="/reviews" className="link text-lg">
              Read the reviews
            </Link>
          </div>
          <p className="mt-5 text-base">
            Questions first? DM{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link" data-track="contact_instagram" data-track-source="guide">
              @{INSTAGRAM_HANDLE}
            </a>{" "}
            on Instagram.
          </p>
        </aside>
      </main>
    </>
  );
}
