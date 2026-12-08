"use client";

import { useEffect } from "react";
import Script from "next/script";

/**
 * Optional Google Analytics 4.
 *
 * Does nothing until NEXT_PUBLIC_GA_ID (a "G-XXXXXXX" measurement ID) is set
 * in the Vercel project's environment variables. Once it is, page views are
 * recorded, plus one event per click on anything marked with `data-track`,
 * so you can see which buttons actually turn visitors into DMs and emails:
 *
 *   open_contact       someone pressed a "Book a tour" button
 *   contact_instagram  someone clicked through to Instagram DMs  (mark as key event)
 *   contact_email      someone clicked the email link            (mark as key event)
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", event, params);
}

export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    function onClick(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      if (!el) return;
      track(el.getAttribute("data-track") ?? "click", {
        source: el.getAttribute("data-track-source") ?? "",
        page: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
