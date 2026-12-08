"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Turns on the scroll animations: anything marked data-reveal gets
 * data-inview the first time it scrolls into view, and the CSS does the rest
 * (see "Scroll reveals" in globals.css). One observer for the whole page.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-inview])"));
    const showAll = () => pending.forEach((el) => el.setAttribute("data-inview", ""));

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showAll();
      root.classList.add("motion-ready");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.1 }
    );
    pending.forEach((el) => observer.observe(el));
    root.classList.add("motion-ready");

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
