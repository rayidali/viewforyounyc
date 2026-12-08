import type { SVGProps } from "react";
import { sketch } from "@/lib/sketch";

/**
 * Hand-drawn marker doodles. All decorative (aria-hidden), all inline SVG,
 * all rendered on the server. Colour comes from `currentColor`.
 */

type Props = SVGProps<SVGSVGElement>;

const pen = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* ── Arrows ───────────────────────────────────────────────────────────── */

/** Swoops from top-left down to the right. */
export function ArrowSwoop(props: Props) {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true" {...pen} strokeWidth={3.5} {...props}>
      <path pathLength={1} d="M6 16C36 3 84 8 103 52" />
      <path pathLength={1} d="M103 53 85 46M103 53l6-20" />
    </svg>
  );
}

/** Wobbly arrow pointing straight down. */
export function ArrowDown(props: Props) {
  return (
    <svg viewBox="0 0 50 110" aria-hidden="true" {...pen} strokeWidth={3.5} {...props}>
      <path pathLength={1} d="M22 5c10 16-12 30-2 48 8 14 10 26 5 46" />
      <path pathLength={1} d="M25 101 10 88M25 101l13-15" />
    </svg>
  );
}

/** Short straight-ish arrow pointing right (between steps). */
export function ArrowRight(props: Props) {
  return (
    <svg viewBox="0 0 110 44" aria-hidden="true" {...pen} strokeWidth={3.5} {...props}>
      <path pathLength={1} d="M5 26C30 14 62 16 100 22" />
      <path pathLength={1} d="M101 22 84 10M101 22 86 35" />
    </svg>
  );
}

/* ── Marks ────────────────────────────────────────────────────────────── */

export function Squiggle(props: Props) {
  return (
    <svg viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true" {...pen} strokeWidth={4} {...props}>
      <path d="M4 10C24 2 38 14 58 8s38-6 58 1 40 5 60-2 28-3 40 2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A marker oval that doesn't quite close. Stretch it over a word. */
export function Scribble(props: Props) {
  return (
    <svg viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true" {...pen} strokeWidth={3.5} {...props}>
      <path
        d="M28 50C14 24 70 7 124 8c52 1 88 18 80 43-8 26-76 36-132 30C26 76 5 60 30 37c20-18 88-27 142-18"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Sparkle(props: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" />
    </svg>
  );
}

export function StarDoodle({ filled = true, ...props }: Props & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true" {...props}>
      <path
        d="M17.3 3.2 21 12.6l10.1.5-7.8 6.6 2.7 9.8-8.9-5.4-8.5 5.7 2.4-10L3 13.4l10.2-.9Z"
        fill={filled ? "var(--mustard)" : "none"}
        stroke="var(--ink)"
        strokeWidth={2.4}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A hand-drawn checkbox with a big tick through it. */
export function BoxCheck({ seed = 3, ...props }: Props & { seed?: number }) {
  const s = sketch(seed, 0.9);
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true" {...pen} {...props}>
      <rect x="5" y="8" width="20" height="20" fill="#fffdf6" stroke="none" />
      <path d={s.rect(5, 8, 20, 20)} strokeWidth={2.2} stroke="var(--ink)" style={{ strokeDasharray: "none" }} />
      <path pathLength={1} d="M9 17c2 2 4 5 6 9 4-9 9-16 17-22" strokeWidth={4} />
    </svg>
  );
}

/** Big marker numeral in a wobbly circle, for the 1-2-3 steps. */
export function StepNumber({ n, seed = 5, ...props }: Props & { n: number; seed?: number }) {
  const s = sketch(seed + n * 13, 1.2);
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" {...props}>
      <circle cx="40" cy="40" r="31" fill="var(--mustard)" />
      <path d={s.ellipse(40, 40, 32, 31, 2)} {...pen} stroke="var(--ink)" strokeWidth={2.6} />
      <text
        x="40"
        y="55"
        textAnchor="middle"
        fontSize="44"
        fill="var(--ink)"
        style={{ fontFamily: "var(--font-display), 'Arial Black', sans-serif" }}
      >
        {n}
      </text>
    </svg>
  );
}
