/**
 * Tiny deterministic "drawn by hand" path generator.
 * Runs on the server at build time, so the doodles cost zero client JS.
 * Same seed in, same wobble out (no hydration mismatches).
 */

export type Pt = [number, number];

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

export function sketch(seed = 1, roughness = 1) {
  const rand = rng(seed);
  const jitter = (amount: number) => (rand() - 0.5) * 2 * amount * roughness;

  /** One slightly bowed stroke from a to b, drawn `passes` times. */
  function line(a: Pt, b: Pt, passes = 2): string {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const bow = Math.min(len * 0.035, 2.6);
    let d = "";
    for (let i = 0; i < passes; i++) {
      const x1 = a[0] + jitter(1.1);
      const y1 = a[1] + jitter(1.1);
      const x2 = b[0] + jitter(1.1);
      const y2 = b[1] + jitter(1.1);
      const mx = (x1 + x2) / 2 + jitter(bow + 0.5);
      const my = (y1 + y2) / 2 + jitter(bow + 0.5);
      d += `M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
    }
    return d;
  }

  function poly(points: Pt[], closed = false, passes = 2): string {
    let d = "";
    for (let i = 0; i < points.length - 1; i++) d += line(points[i], points[i + 1], passes);
    if (closed && points.length > 2) d += line(points[points.length - 1], points[0], passes);
    return d;
  }

  function rect(x: number, y: number, w: number, h: number, passes = 2): string {
    return poly(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
      true,
      passes
    );
  }

  /** Smooth wobbly curve through the given points (Catmull-Rom to Bezier). */
  function curve(points: Pt[], amount = 0): string {
    const p = points.map(([x, y]) => [x + jitter(amount), y + jitter(amount)] as Pt);
    if (p.length < 2) return "";
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] ?? p[i];
      const p1 = p[i];
      const p2 = p[i + 1];
      const p3 = p[i + 2] ?? p2;
      const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d;
  }

  /** A loop that doesn't quite close, like a circle drawn with a marker. */
  function ellipse(cx: number, cy: number, rx: number, ry: number, passes = 2): string {
    let d = "";
    for (let pass = 0; pass < passes; pass++) {
      const steps = 12;
      const start = rand() * Math.PI * 2;
      const pts: Pt[] = [];
      for (let i = 0; i <= steps + 1; i++) {
        const t = start + (i / steps) * Math.PI * 2;
        pts.push([
          cx + Math.cos(t) * (rx + jitter(rx * 0.045 + 0.5)),
          cy + Math.sin(t) * (ry + jitter(ry * 0.045 + 0.5)),
        ]);
      }
      d += curve(pts);
    }
    return d;
  }

  // ── Fillable shapes (one closed path each), used by the sticker drawings ──

  /** Closed polygon with slightly bowed, hand-cut edges. */
  function shape(points: Pt[], amount = 0.9): string {
    const p = points.map(([x, y]) => [x + jitter(amount), y + jitter(amount)] as Pt);
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 1; i <= p.length; i++) {
      const a = p[i - 1];
      const b = p[i % p.length];
      const bow = Math.min(Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.03, 1.8);
      d += `Q${f((a[0] + b[0]) / 2 + jitter(bow))} ${f((a[1] + b[1]) / 2 + jitter(bow))} ${f(b[0])} ${f(b[1])}`;
    }
    return d + "Z";
  }

  /** Closed smooth blob through the given points. */
  function blob(points: Pt[], amount = 0.7): string {
    const p = points.map(([x, y]) => [x + jitter(amount), y + jitter(amount)] as Pt);
    const n = p.length;
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = p[(i - 1 + n) % n];
      const p1 = p[i];
      const p2 = p[(i + 1) % n];
      const p3 = p[(i + 2) % n];
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d + "Z";
  }

  /** A closed, slightly lumpy circle or oval. */
  function oval(cx: number, cy: number, rx: number, ry: number, amount = 0.5): string {
    const steps = 10;
    const start = rand() * Math.PI * 2;
    const pts: Pt[] = [];
    for (let i = 0; i < steps; i++) {
      const t = start + (i / steps) * Math.PI * 2;
      pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
    }
    return blob(pts, amount);
  }

  /** Rounded rectangle with soft, uneven corners. */
  function rrect(x: number, y: number, w: number, h: number, r = 4, amount = 0.6): string {
    const k = Math.min(r, w / 2, h / 2);
    const j = () => jitter(amount);
    const x2 = x + w;
    const y2 = y + h;
    return (
      `M${f(x + k + j())} ${f(y + j())}L${f(x2 - k + j())} ${f(y + j())}Q${f(x2)} ${f(y)} ${f(x2 + j())} ${f(y + k + j())}` +
      `L${f(x2 + j())} ${f(y2 - k + j())}Q${f(x2)} ${f(y2)} ${f(x2 - k + j())} ${f(y2 + j())}` +
      `L${f(x + k + j())} ${f(y2 + j())}Q${f(x)} ${f(y2)} ${f(x + j())} ${f(y2 - k + j())}` +
      `L${f(x + j())} ${f(y + k + j())}Q${f(x)} ${f(y)} ${f(x + k)} ${f(y)}Z`
    );
  }

  return { line, poly, rect, curve, ellipse, jitter, rand, shape, blob, oval, rrect };
}
