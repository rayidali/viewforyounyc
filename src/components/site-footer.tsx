import Image from "next/image";
import Link from "next/link";
import logoFull from "../../public/brand/logo-full.png";
import Sticker from "@/components/sticker";
import { GUIDES } from "@/lib/guides";
import { BOOKING_MAILTO, BOROUGHS, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";

const NAV: { href: string; label: string }[] = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About me" },
  { href: "/reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#book", label: "Book a tour" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t-[2.5px] border-ink bg-mat-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-[1.75rem] bg-white p-4 shadow-[0_5px_0_#bdb6a4,0_12px_10px_rgba(0,0,0,0.3)]">
            <Image src={logoFull} alt="View For You New York logo" sizes="150px" className="h-auto w-[150px]" />
          </div>
          <p className="mt-5 max-w-xs text-base text-paper/85">
            Your eyes and ears on the ground in NYC. One real person, based in Brooklyn, New York.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="hand mb-3 text-xl text-mustard">Around the site</p>
          <ul className="space-y-0.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false} className="inline-block py-1.5 underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Guides">
          <p className="hand mb-3 text-xl text-mustard">Free guides</p>
          <ul className="space-y-0.5">
            {GUIDES.map((guide) => (
              <li key={guide.path}>
                <Link href={guide.path} className="inline-block py-1.5 underline-offset-4 hover:underline">
                  {guide.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
          <p className="hand mb-3 mt-7 text-xl text-mustard">Where I go</p>
          <p className="text-base text-paper/85">{BOROUGHS.join(" · ")}</p>
        </nav>

        <div>
          <p className="hand mb-3 text-xl text-mustard">Say hi</p>
          <ul className="space-y-0.5">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-block py-1.5 underline-offset-4 hover:underline"
                data-track="contact_instagram"
                data-track-source="footer"
              >
                Instagram @{INSTAGRAM_HANDLE}
              </a>
              <span className="block text-sm text-paper/70">DM me here. It&apos;s the best way to reach me.</span>
            </li>
            <li>
              <a href={BOOKING_MAILTO} className="inline-block py-1.5 underline-offset-4 hover:underline" data-track="contact_email" data-track-source="footer">
                Mail me
              </a>
            </li>
          </ul>
          <p className="label-sticker mt-7 text-base">
            <Sticker name="rainbow" className="w-11" />
            LGBTQ+ friendly
          </p>
        </div>
      </div>

      <div className="border-t border-paper/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-sm text-paper/75 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} View For You NYC. All rights reserved.</p>
          <p>Not a licensed real estate broker. A viewing service only.</p>
        </div>
      </div>
    </footer>
  );
}
