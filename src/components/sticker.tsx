import type { CSSProperties } from "react";
import { sketch, type Pt } from "@/lib/sketch";
import { stickerInfo } from "@/lib/stickers";
import { cn } from "@/lib/utils";

/**
 * One hand-drawn sticker or desk prop (see src/lib/stickers.ts for the list).
 * Decorative by default: pass `alt` only when the picture carries meaning.
 */
export default function Sticker({
  name,
  className,
  style,
  alt = "",
  eager = false,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
  alt?: string;
  eager?: boolean;
}) {
  const info = stickerInfo(name);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={info.src}
      width={info.width}
      height={info.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={cn(info.kind, className)}
      style={style}
    />
  );
}

/**
 * A sticker placed on the desk as decoration: absolutely positioned,
 * pops in when scrolled to, and can gently bob.
 * Three nested elements on purpose, one transform each:
 *   outer  = position + scroll reveal
 *   middle = looping movement
 *   inner  = the angle a desk object is lying at (props only)
 */
export function Deco({
  name,
  className,
  motion,
  angle,
  i = 0,
  reveal = "pop",
}: {
  name: string;
  /** position and width, e.g. "left-4 top-10 w-24" */
  className?: string;
  motion?: "bob" | "peck";
  /** degrees; for desk objects like scissors, never for cards or text */
  angle?: number;
  i?: number;
  reveal?: "pop" | "up" | false;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("deco", className)}
      style={{ "--i": i } as CSSProperties}
      {...(reveal ? { "data-reveal": reveal === "up" ? "" : reveal } : {})}
    >
      <span className={cn("block", motion)} style={{ "--i": i } as CSSProperties}>
        <Sticker name={name} className="w-full" style={angle ? { transform: `rotate(${angle}deg)` } : undefined} />
      </span>
    </span>
  );
}

/** Paper starburst with the price on it, cut out by hand. */
export function PriceBurst({ price, label, className }: { price: string; label: string; className?: string }) {
  const s = sketch(60, 1);
  const points: Pt[] = [];
  const spikes = 16;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 96 : 79;
    const t = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    points.push([100 + Math.cos(t) * r, 100 + Math.sin(t) * r]);
  }
  const d = s.shape(points, 1.3);
  return (
    <div className={cn("relative aspect-square", className)}>
      <svg viewBox="-10 -10 220 226" className="absolute inset-0 h-full w-full" aria-hidden="true" style={{ filter: "drop-shadow(0 7px 5px rgba(0,0,0,.3))" }}>
        <path d={d} fill="#bdb6a4" stroke="#bdb6a4" strokeWidth={15} strokeLinejoin="round" transform="translate(0 6)" />
        <path d={d} fill="#fffdf6" stroke="#fffdf6" strokeWidth={15} strokeLinejoin="round" />
        <path d={d} fill="var(--mustard)" stroke="var(--ink)" strokeWidth={3.4} strokeLinejoin="round" />
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center pb-[4%] text-center leading-none text-ink">
        <span className="display text-[2.6em]">{price}</span>
        <span className="mt-[0.3em] text-[0.66em] font-extrabold uppercase">{label}</span>
      </p>
    </div>
  );
}

/** A mouse pointer, as in a design mock-up. Add className="tap" to make it click. */
export function Cursor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 50" aria-hidden="true" className={className} style={{ filter: "drop-shadow(2px 4px 2px rgba(0,0,0,.35))" }}>
      <path d="M6 4l30 19-13 3 8 16-7 4-8-16-10 9Z" fill="#fffdf6" stroke="var(--ink)" strokeWidth={3} strokeLinejoin="round" />
    </svg>
  );
}
