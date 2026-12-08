import { sketch, type Pt } from "@/lib/sketch";

/**
 * A hand-drawn NYC skyline: Brooklyn Bridge on the left, then a wobbly row of
 * buildings (Empire State, Chrysler, One WTC, a few water tanks).
 * Generated from a seed and served as a static file at /skyline.svg.
 * Replaces the old WebGL skyline, which shipped three.js for a decoration.
 */

const BASE = 250; // ground line
const W = 1440;

type Kind = "box" | "empire" | "chrysler" | "wtc" | "slant" | "tank" | "slim";
type Building = { x: number; w: number; h: number; kind?: Kind };

const BUILDINGS: Building[] = [
  { x: 356, w: 44, h: 62 },
  { x: 404, w: 38, h: 104, kind: "tank" },
  { x: 446, w: 52, h: 78 },
  { x: 504, w: 20, h: 198, kind: "slim" },
  { x: 530, w: 56, h: 112 },
  { x: 594, w: 96, h: 196, kind: "empire" },
  { x: 698, w: 46, h: 92, kind: "tank" },
  { x: 750, w: 44, h: 132, kind: "slant" },
  { x: 802, w: 58, h: 190, kind: "chrysler" },
  { x: 868, w: 52, h: 86 },
  { x: 926, w: 46, h: 120, kind: "tank" },
  { x: 982, w: 76, h: 186, kind: "wtc" },
  { x: 1066, w: 48, h: 98 },
  { x: 1120, w: 58, h: 148, kind: "slant" },
  { x: 1186, w: 44, h: 82, kind: "tank" },
  { x: 1236, w: 54, h: 122 },
  { x: 1296, w: 40, h: 70 },
  { x: 1342, w: 60, h: 104, kind: "tank" },
  { x: 1408, w: 44, h: 76 },
];

export function skylineSvg(color = "#fbf5e4"): string {
  const { outline, detail, water, ground } = build();
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 284" preserveAspectRatio="xMinYMax slice" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${outline}${ground}" stroke-width="2.4" vector-effect="non-scaling-stroke"/>` +
    `<path d="${detail}" stroke-width="1.6" opacity="0.75" vector-effect="non-scaling-stroke"/>` +
    `<path d="${water}" stroke-width="2" opacity="0.6" vector-effect="non-scaling-stroke"/>` +
    `</svg>`
  );
}

function build() {
  const s = sketch(2026, 1);
  let outline = "";
  let detail = "";

  // ── Brooklyn Bridge ──────────────────────────────────────────────────
  const deck = BASE - 40;
  const towerTop = BASE - 152;
  const towers = [70, 250];
  outline += s.line([-12, deck], [348, deck], 2) + s.line([-12, deck + 7], [348, deck + 7], 1);
  for (const tx of towers) {
    outline += s.poly([[tx, BASE + 4], [tx, towerTop], [tx + 36, towerTop], [tx + 36, BASE + 4]], false, 2);
    outline += s.line([tx - 3, towerTop + 12], [tx + 39, towerTop + 12], 1);
    // two pointed arches
    for (const ax of [tx + 5, tx + 20]) {
      detail += `M${ax} ${deck - 6}V${towerTop + 52}q1-16 5.5-22q4.5 6 5.5 22V${deck - 6}`;
    }
  }
  const mid = towers[0] + 18;
  const end = towers[1] + 18;
  // main cable between the towers, and the two side spans
  outline += `M${mid} ${towerTop}Q${(mid + end) / 2} ${towerTop + 190} ${end} ${towerTop}`;
  outline += `M-12 ${deck - 52}Q44 ${deck - 44} ${mid} ${towerTop}`;
  outline += `M${end} ${towerTop}Q${end + 44} ${deck - 38} 348 ${deck - 4}`;
  // suspenders
  for (let i = 1; i < 13; i++) {
    const t = i / 13;
    const x = mid + (end - mid) * t;
    const y = towerTop + 380 * t * (1 - t);
    if (y < deck - 4) detail += s.line([x, y], [x + s.jitter(0.8), deck], 1);
  }
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const x = -12 + (mid + 12) * t;
    // quadratic from (-12, deck-52) via (44, deck-44) to (mid, towerTop)
    const y = (1 - t) * (1 - t) * (deck - 52) + 2 * t * (1 - t) * (deck - 44) + t * t * towerTop;
    detail += s.line([x, y], [x, deck], 1);
  }

  // ── Buildings ────────────────────────────────────────────────────────
  for (const b of BUILDINGS) {
    const { x, w, h } = b;
    const top = BASE - h;
    const cx = x + w / 2;
    const ground = BASE + 3;
    switch (b.kind) {
      case "empire": {
        const step = (fx: number, fy: number): Pt => [x + w * fx, BASE - h * fy];
        const pts: Pt[] = [
          [x, ground], step(0, 0.52), step(0.13, 0.52), step(0.13, 0.72), step(0.28, 0.72), step(0.28, 0.88),
          step(0.41, 0.88), step(0.41, 1), step(0.59, 1), step(0.59, 0.88), step(0.72, 0.88), step(0.72, 0.72),
          step(0.87, 0.72), step(0.87, 0.52), step(1, 0.52), [x + w, ground],
        ];
        outline += s.poly(pts, false, 2);
        outline += s.line([cx, top], [cx, top - 20], 2) + s.line([cx, top - 20], [cx, top - 44], 1);
        for (let yy = top + 34; yy < BASE - 10; yy += 15) detail += s.line([cx - 9, yy], [cx - 9, yy + 7], 1) + s.line([cx, yy], [cx, yy + 7], 1) + s.line([cx + 9, yy], [cx + 9, yy + 7], 1);
        break;
      }
      case "chrysler": {
        const shoulder = BASE - h * 0.66;
        outline += s.poly([[x, ground], [x, shoulder]], false, 2) + s.poly([[x + w, shoulder], [x + w, ground]], false, 2);
        outline += s.curve([[x, shoulder], [x + w * 0.16, shoulder - h * 0.15], [x + w * 0.36, top + 12], [cx, top - 2]], 0.6);
        outline += s.curve([[x + w, shoulder], [x + w * 0.84, shoulder - h * 0.15], [x + w * 0.64, top + 12], [cx, top - 2]], 0.6);
        outline += s.line([cx, top - 2], [cx, top - 40], 1);
        // the sunburst arches
        for (let i = 0; i < 4; i++) {
          const yy = shoulder - 4 - i * 15;
          const half = (w / 2) * (0.74 - i * 0.17);
          detail += `M${(cx - half).toFixed(1)} ${yy}q${half.toFixed(1)} ${(-half * 1.5).toFixed(1)} ${(half * 2).toFixed(1)} 0`;
        }
        for (let yy = shoulder + 14; yy < BASE - 10; yy += 15) detail += s.line([cx - 12, yy], [cx - 12, yy + 7], 1) + s.line([cx, yy], [cx, yy + 7], 1) + s.line([cx + 12, yy], [cx + 12, yy + 7], 1);
        break;
      }
      case "wtc": {
        outline += s.poly([[x, ground], [x + w * 0.2, top], [x + w * 0.8, top], [x + w, ground]], false, 2);
        outline += s.line([cx, top], [cx, top - 52], 1) + s.line([cx - 4, top], [cx - 4, top - 12], 1) + s.line([cx + 4, top], [cx + 4, top - 12], 1);
        detail += s.line([x + w * 0.2, top], [cx, BASE - 6], 1) + s.line([x + w * 0.8, top], [cx, BASE - 6], 1);
        break;
      }
      case "slant": {
        outline += s.poly([[x, ground], [x, top + h * 0.2], [x + w, top], [x + w, ground]], false, 2);
        break;
      }
      case "slim": {
        outline += s.poly([[x, ground], [x, top], [x + w, top], [x + w, ground]], false, 2);
        for (let yy = top + 10; yy < BASE - 8; yy += 12) detail += s.line([x + 6, yy], [x + 6, yy + 5], 1) + s.line([x + 14, yy], [x + 14, yy + 5], 1);
        break;
      }
      default: {
        outline += s.poly([[x, ground], [x, top], [x + w, top], [x + w, ground]], false, 2);
        if (b.kind === "tank") {
          // rooftop water tank, the most New York thing there is
          const tx = x + w * 0.32;
          outline += s.line([tx, top], [tx + 2, top - 10], 1) + s.line([tx + 16, top], [tx + 14, top - 10], 1);
          outline += s.rect(tx - 1, top - 24, 18, 14, 1);
          outline += s.poly([[tx - 3, top - 24], [tx + 8, top - 34], [tx + 19, top - 24]], false, 1);
        }
      }
    }
    // scattered lit windows
    if (!b.kind || b.kind === "box" || b.kind === "tank" || b.kind === "slant") {
      const cols = Math.max(2, Math.floor(w / 15));
      const startY = top + (b.kind === "slant" ? h * 0.2 + 12 : 12);
      for (let yy = startY; yy < BASE - 10; yy += 17) {
        for (let c = 0; c < cols; c++) {
          if (s.rand() < 0.42) continue;
          const wx = x + ((c + 0.5) * w) / cols;
          detail += s.line([wx - 2.5, yy], [wx + 2.5, yy], 1);
        }
      }
    }
  }

  // ── Water ────────────────────────────────────────────────────────────
  let water = "";
  const waves: [number, number, number][] = [
    [10, 26, BASE + 16], [118, 22, BASE + 24], [196, 30, BASE + 14], [300, 24, BASE + 22],
    [470, 26, BASE + 18], [720, 22, BASE + 24], [905, 28, BASE + 17], [1150, 24, BASE + 23], [1330, 28, BASE + 16],
  ];
  for (const [wx, len, wy] of waves) {
    water += `M${wx} ${wy}q${len / 4} -6 ${len / 2} 0t${len / 2} 0t${len / 2} 0`;
  }
  const ground = s.line([340, BASE + 4], [W + 10, BASE + 4], 2);

  return { outline, detail, water, ground };
}
