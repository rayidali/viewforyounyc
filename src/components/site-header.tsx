import Image from "next/image";
import Link from "next/link";
import logoMark from "../../public/brand/logo-mark.png";
import { BookButton } from "@/components/contact";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-[2.5px] border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-5">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="View For You NYC, home">
          <Image src={logoMark} alt="" sizes="48px" className="h-11 w-auto shrink-0 sm:h-12" priority />
          <span className="display hidden truncate pt-1 text-[1.4rem] leading-none text-pen min-[500px]:inline sm:text-[1.7rem]">
            View For You NYC
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1.5 sm:gap-2">
          <Link href="/#how-it-works" prefetch={false} className="pill hidden lg:inline-flex">
            How it works
          </Link>
          <Link href="/#pricing" prefetch={false} className="pill hidden lg:inline-flex">
            Pricing
          </Link>
          <Link href="/reviews" className="pill">
            Reviews
          </Link>
          <Link href="/#faq" prefetch={false} className="pill hidden md:inline-flex">
            FAQ
          </Link>
          <BookButton source="header" className="btn btn-primary btn-sm ml-1">
            Book a tour
          </BookButton>
        </nav>
      </div>
    </header>
  );
}
