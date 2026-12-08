import type { Metadata } from "next";
import Link from "next/link";
import Sticker from "@/components/sticker";

export const metadata: Metadata = {
  title: "Page not found | View For You NYC",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="tag">404</p>
      <h1 className="display display-sticker mt-5 text-[clamp(2.8rem,11vw,5rem)]">Wrong address!</h1>
      <div className="paper relative mt-12 p-7 pt-9 sm:p-9 sm:pt-10">
        <Sticker name="pin" eager className="absolute -top-5 left-1/2 -ml-5 w-10" />
        <p className="text-xl">I went to look, and there&apos;s nothing at this one. Let&apos;s get you back to a page that exists.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            Go to the homepage
          </Link>
          <Link href="/reviews" className="btn">
            Read reviews
          </Link>
        </div>
      </div>
    </main>
  );
}
