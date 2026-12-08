import { sketch } from "@/lib/sketch";

/**
 * Hand-drawn stickers and desk props.
 *
 * Every drawing is built from wobbly marker shapes (src/lib/sketch.ts) and
 * served as its own small SVG file at /stickers/<name>.svg, so the browser
 * caches them and they never bloat the page HTML.
 *
 * "sticker" drawings get a thick white die-cut border and a raised edge so
 * they read as 3D vinyl stickers. "prop" drawings are desk objects (scissors,
 * glasses...) and are left as they are.
 */

const INK = "#1e1a15";
const WHITE = "#fffdf6";

type Pen = ReturnType<typeof sketch>;
type Kind = "sticker" | "prop";

export type StickerDef = {
  w: number;
  h: number;
  kind: Kind;
  /** Extra CSS for moving parts (steam, blinking light). */
  css?: string;
  art: (s: Pen) => string;
};

const p = (d: string, fill: string, extra = "") => `<path d="${d}" fill="${fill}"${extra ? ` ${extra}` : ""}/>`;
const ln = (d: string, extra = "") => `<path d="${d}" fill="none"${extra ? ` ${extra}` : ""}/>`;
/** A soft white highlight stroke: what makes a flat drawing look glossy. */
const hi = (d: string, o = 0.55, w = 4) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${w}"/>`;
const txt = (x: number, y: number, size: number, fill: string, text: string) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Arial Black','Helvetica Neue',Arial,sans-serif" font-weight="900" font-size="${size}" fill="${fill}" stroke="none">${text}</text>`;

export const STICKERS: Record<string, StickerDef> = {
  /* ── NYC stickers ─────────────────────────────────────────────────── */

  taxi: {
    w: 160,
    h: 100,
    kind: "sticker",
    art: (s) => {
      let checks = "";
      for (let i = 0; i < 12; i++) checks += `<rect x="${17 + i * 10.6}" y="${i % 2 ? 62 : 67}" width="5.3" height="5" fill="${INK}" stroke="none"/>`;
      return (
        p(s.shape([[8, 56], [32, 52], [47, 25], [105, 25], [123, 52], [150, 58], [152, 80], [8, 80]]), "#f6c927") +
        p(s.shape([[53, 31], [75, 31], [75, 51], [41, 51]]), "#bfe1ec") +
        p(s.shape([[81, 31], [102, 31], [114, 51], [81, 51]]), "#bfe1ec") +
        p(s.rrect(64, 12, 30, 13, 3), WHITE) +
        txt(79, 22.5, 8.5, INK, "TAXI") +
        checks +
        ln(s.line([78, 52], [78, 78], 1)) +
        p(s.rrect(144, 60, 8, 9, 2), "#fff2a8") +
        p(s.rrect(6, 60, 6, 8, 2), "#e0382c") +
        hi("M50 28h52", 0.6, 3) +
        p(s.oval(40, 82, 14, 14), INK) +
        p(s.oval(40, 82, 5.5, 5.5), "#d9dde1") +
        p(s.oval(118, 82, 14, 14), INK) +
        p(s.oval(118, 82, 5.5, 5.5), "#d9dde1")
      );
    },
  },

  pizza: {
    w: 140,
    h: 140,
    kind: "sticker",
    art: (s) =>
      p(s.blob([[40, 74], [47, 73], [48, 92], [44, 99], [39, 92]]), "#f8c93a") +
      p(s.shape([[24, 40], [70, 34], [116, 40], [72, 130]], 1.2), "#f8c93a") +
      p(s.blob([[14, 33], [40, 20], [70, 15], [100, 20], [126, 33], [115, 46], [70, 40], [25, 46]]), "#d9933d") +
      hi("M34 28c22-8 50-8 72 0", 0.5, 3.5) +
      p(s.oval(52, 62, 10, 9), "#c13f27") +
      p(s.oval(88, 61, 9, 9), "#c13f27") +
      p(s.oval(70, 90, 8, 8), "#c13f27") +
      hi("M47 58c2-3 6-4 9-2", 0.6, 2.5) +
      hi("M84 57c2-3 5-3 8-1", 0.6, 2.5) +
      p(s.blob([[66, 68], [73, 64], [78, 70], [72, 75]]), "#3f9b4a") +
      p(s.blob([[58, 100], [64, 96], [68, 102], [62, 106]]), "#3f9b4a"),
  },

  coffee: {
    w: 120,
    h: 146,
    kind: "sticker",
    css: "@keyframes st{0%{transform:translateY(7px);opacity:0}35%{opacity:.95}100%{transform:translateY(-9px);opacity:0}}.steam path{animation:st 2.8s ease-in-out infinite}.steam path+path{animation-delay:1.2s}",
    art: (s) =>
      `<g class="x steam" fill="none" stroke="${WHITE}" stroke-width="4.5"><path d="M48 27c-7-9 7-13 0-22"/><path d="M72 27c-7-9 7-13 0-22"/></g>` +
      p(s.shape([[26, 52], [94, 52], [86, 140], [34, 140]]), "#1f63cf") +
      p(s.shape([[29, 78], [91, 78], [88.5, 108], [31.5, 108]]), WHITE) +
      ln("M35 94l6-7 6 7 6-7 6 7 6-7 6 7 6-7 6 7 5-6", `stroke="#1f63cf" stroke-width="2.8"`) +
      hi("M37 60l5 72", 0.35, 5) +
      p(s.shape([[30, 31], [90, 31], [95, 42], [25, 42]]), "#f1e7cc") +
      p(s.rrect(20, 40, 80, 14, 5), WHITE),
  },

  pigeon: {
    w: 150,
    h: 126,
    kind: "sticker",
    art: (s) =>
      ln("M62 94l-3 22M59 116l-8 4M59 116l5 6M80 94l3 22M83 116l-7 5M83 116l7 4", `stroke="#e0382c" stroke-width="4"`) +
      p(s.shape([[102, 56], [140, 52], [136, 68], [112, 76]]), "#6f7b88") +
      p(s.blob([[28, 68], [42, 44], [74, 42], [106, 56], [126, 62], [112, 78], [92, 94], [60, 100], [38, 92]]), "#9aa7b5") +
      p(s.blob([[56, 62], [84, 55], [106, 70], [86, 86], [60, 82]]), "#6f7b88") +
      ln("M68 66l22 10M66 74l18 8", `stroke-width="2.4"`) +
      p(s.oval(40, 38, 18, 17), "#8793a1") +
      p(s.blob([[30, 52], [44, 56], [56, 50], [54, 62], [40, 66], [28, 62]]), "#5fa88a") +
      p(s.shape([[24, 37], [6, 43], [24, 47]]), "#f2a53a") +
      p(s.oval(35, 34, 4.6, 4.6), "#f08a1c") +
      `<circle cx="35" cy="34" r="1.8" fill="${INK}" stroke="none"/>` +
      hi("M46 26c5 1 9 5 10 10", 0.5, 3),
  },

  box: {
    w: 140,
    h: 138,
    kind: "sticker",
    art: (s) =>
      p(s.blob([[62, 44], [50, 20], [59, 6], [70, 24], [72, 44]]), "#3f9b4a") +
      p(s.blob([[74, 44], [84, 16], [99, 10], [93, 32], [82, 46]]), "#4d8a2f") +
      p(s.blob([[66, 46], [40, 28], [33, 37], [52, 50]]), "#62ab4c") +
      p(s.shape([[30, 56], [110, 56], [102, 42], [38, 42]]), "#a87b45") +
      p(s.shape([[22, 56], [4, 50], [12, 38], [31, 44]]), "#e0b97f") +
      p(s.shape([[118, 56], [136, 50], [128, 38], [109, 44]]), "#e0b97f") +
      p(s.shape([[22, 56], [118, 56], [118, 130], [22, 130]]), "#d2a56a") +
      p(s.shape([[62, 56], [78, 56], [78, 86], [62, 86]]), "#f1e7cc") +
      p(s.rrect(32, 98, 42, 21, 2), WHITE) +
      ln("M38 105h28M38 112h18", `stroke-width="2.2"`) +
      ln("M97 120V101M90 108l7-8 7 8", `stroke-width="3"`) +
      hi("M28 62v62", 0.3, 4),
  },

  keys: {
    w: 140,
    h: 132,
    kind: "sticker",
    art: (s) =>
      ln("M36 40C28 18 58 6 86 16", `stroke-width="2.6"`) +
      p(s.rrect(82, 6, 48, 25, 4), "#c13f27") +
      txt(106, 24, 12, WHITE, "HOME") +
      p(s.shape([[56, 58], [122, 110], [114, 120], [105, 113], [98, 122], [89, 115], [96, 106], [86, 98], [79, 107], [70, 100], [77, 91], [46, 68]]), "#f3d54e") +
      p(s.oval(40, 46, 27, 27), "#f3d54e") +
      p(s.oval(36, 40, 8, 8), WHITE) +
      hi("M22 52c2 10 12 18 22 18", 0.6, 4),
  },

  brownstone: {
    w: 130,
    h: 150,
    kind: "sticker",
    art: (s) => {
      let windows = "";
      const lit = [true, false, true, false, true, true];
      let i = 0;
      for (const y of [40, 70]) {
        for (const x of [31, 57, 83]) {
          windows += p(s.rrect(x, y, 16, 22, 2), lit[i++] ? "#fde68a" : "#bfe1ec") + ln(`M${x - 2} ${y + 23.5}h20`, `stroke-width="2.4"`);
        }
      }
      return (
        p(s.shape([[40, 136], [90, 136], [96, 147], [34, 147]]), "#d9d3c3") +
        p(s.shape([[22, 26], [108, 26], [108, 136], [22, 136]]), "#b5533a") +
        p(s.shape([[15, 15], [115, 15], [115, 30], [15, 30]]), "#8a3a26") +
        windows +
        p(s.rrect(31, 104, 16, 22, 2), "#bfe1ec") +
        p(s.rrect(83, 104, 16, 22, 2), "#fde68a") +
        p(s.rrect(54, 100, 22, 36, 9), "#2f7049") +
        `<circle cx="70" cy="120" r="1.8" fill="#f3d54e" stroke="none"/>` +
        ln("M78 66h30M78 96h30M82 66l22 30M82 60v6M104 60v6", `stroke-width="2.3"`) +
        hi("M27 34v96", 0.22, 4)
      );
    },
  },

  subway: {
    w: 140,
    h: 142,
    kind: "sticker",
    art: (s) =>
      ln("M8 137h124M30 132v9M70 132v9M110 132v9", `stroke-width="3"`) +
      p(s.rrect(30, 118, 80, 12, 3), "#55606b") +
      p(s.rrect(22, 14, 96, 110, 18), "#c9ced3") +
      p(s.rrect(38, 24, 64, 15, 3), INK) +
      txt(70, 35.5, 9.5, "#f08a1c", "BKLYN") +
      p(s.rrect(31, 47, 33, 32, 5), "#bfe1ec") +
      p(s.rrect(76, 47, 33, 32, 5), "#bfe1ec") +
      hi("M37 72l14-20", 0.7, 3) +
      hi("M82 72l14-20", 0.7, 3) +
      p(s.shape([[22, 87], [118, 87], [118, 98], [22, 98]]), "#1f63cf") +
      ln(s.line([70, 44], [70, 118], 1), `stroke-width="2.4"`) +
      p(s.oval(40, 109, 6, 6), "#fff2a8") +
      p(s.oval(100, 109, 6, 6), "#fff2a8") +
      p(s.oval(54, 109, 3.5, 3.5), "#e0382c") +
      p(s.oval(86, 109, 3.5, 3.5), "#e0382c"),
  },

  phone: {
    w: 112,
    h: 150,
    kind: "sticker",
    css: "@keyframes bl{0%,55%{opacity:1}56%,100%{opacity:.15}}.rec{animation:bl 1.3s steps(1) infinite}",
    art: (s) =>
      p(s.rrect(22, 8, 68, 134, 13), INK) +
      p(s.rrect(28, 18, 56, 110, 6), "#bfe1ec") +
      p(s.rrect(40, 44, 32, 30, 2), WHITE) +
      ln("M56 44v30M40 59h32", `stroke-width="2.2"`) +
      p(s.rrect(35, 92, 42, 19, 6), "#f6b9c4") +
      ln("M30 112h52", `stroke-width="2.4"`) +
      `<circle class="x rec" cx="37" cy="28" r="4.2" fill="#e0382c" stroke="none"/>` +
      `<text x="45" y="31.5" font-family="'Arial Black',Arial,sans-serif" font-weight="900" font-size="8.5" fill="${INK}" stroke="none">REC</text>` +
      ln("M47 135h18", `stroke="${WHITE}" stroke-width="3"`),
  },

  hydrant: {
    w: 110,
    h: 142,
    kind: "sticker",
    art: (s) =>
      p(s.rrect(24, 122, 62, 13, 3), "#a82a1f") +
      p(s.rrect(16, 70, 18, 19, 4), "#a82a1f") +
      p(s.rrect(76, 70, 18, 19, 4), "#a82a1f") +
      p(s.shape([[36, 52], [74, 52], [78, 123], [32, 123]]), "#e0382c") +
      p(s.rrect(49, 9, 12, 12, 2), "#a82a1f") +
      p(s.blob([[35, 48], [39, 28], [55, 19], [71, 28], [75, 48]]), "#e0382c") +
      p(s.rrect(29, 45, 52, 11, 3), "#a82a1f") +
      p(s.oval(55, 86, 12, 12), "#a82a1f") +
      p(s.oval(55, 86, 4.5, 4.5), "#f3d54e") +
      hi("M43 62l-2 54", 0.4, 4.5),
  },

  bagel: {
    w: 140,
    h: 118,
    kind: "sticker",
    art: (s) => {
      let seeds = "";
      const spots = [[36, 46], [52, 32], [74, 26], [98, 34], [110, 52], [104, 76], [84, 90], [58, 92], [36, 78], [46, 62], [94, 60]];
      spots.forEach(([x, y], i) => {
        seeds += `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="1.7" transform="rotate(${(i * 47) % 180} ${x} ${y})" fill="${i % 3 ? WHITE : INK}" stroke="${INK}" stroke-width="1"/>`;
      });
      return p(s.oval(70, 60, 58, 46), "#d9933d") + hi("M28 46c12-20 52-28 80-10", 0.45, 4) + p(s.oval(70, 58, 17, 12), "#7a4f1e") + seeds;
    },
  },

  rainbow: {
    w: 156,
    h: 104,
    kind: "sticker",
    art: (s) => {
      const colors = ["#e0382c", "#f08a1c", "#f2cf3a", "#3f9b4a", "#1f63cf", "#7a3fa3"];
      let arcs = "";
      colors.forEach((c, i) => {
        const r = 64 - i * 9;
        arcs += `<path d="M${78 - r} 86a${r} ${r} 0 0 1 ${r * 2} 0Z" fill="${c}" stroke-width="2.4"/>`;
      });
      arcs += `<path d="M68 86a10 10 0 0 1 20 0Z" fill="${WHITE}" stroke-width="2.4"/>`;
      const cloud = (x: number) => p(s.blob([[x - 20, 92], [x - 22, 80], [x - 10, 74], [x - 2, 66], [x + 10, 70], [x + 20, 78], [x + 22, 90], [x + 10, 96], [x - 8, 97]]), WHITE);
      return arcs + cloud(24) + cloud(132);
    },
  },

  chat: {
    w: 140,
    h: 122,
    kind: "sticker",
    art: (s) =>
      p(s.shape([[12, 12], [128, 12], [128, 84], [62, 84], [36, 112], [40, 84], [12, 84]], 1), "#bfe1ec") +
      p("M46 27c-11 0-16 11-8 21l8 11 8-11c8-10 3-21-8-21Z", "#c13f27") +
      `<circle cx="46" cy="41" r="3.6" fill="${WHITE}" stroke="none"/>` +
      ln("M70 36h42M70 50h34M70 64h22", `stroke-width="3.6"`),
  },

  video: {
    w: 150,
    h: 120,
    kind: "sticker",
    art: (s) =>
      p(s.shape([[58, 96], [92, 96], [99, 113], [51, 113]]), "#55606b") +
      p(s.rrect(8, 8, 134, 92, 11), INK) +
      p(s.rrect(15, 15, 120, 66, 5), "#bfe1ec") +
      hi("M24 60l22-36", 0.7, 3.5) +
      p(s.shape([[62, 29], [62, 67], [97, 48]], 0.8), "#c13f27") +
      ln("M20 90.5h110", `stroke="${WHITE}" stroke-width="3"`) +
      `<circle cx="64" cy="90.5" r="4.4" fill="#e0382c" stroke="none"/>`,
  },

  /* ── Desk props (top-down, no sticker border) ─────────────────────── */

  scissors: {
    w: 210,
    h: 190,
    kind: "prop",
    art: (s) => {
      const loopA = s.oval(52, 128, 27, 19, 0.4);
      const loopB = s.oval(84, 158, 19, 25, 0.4);
      const ring = (d: string) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="18"/><path d="${d}" fill="none" stroke="#1f63cf" stroke-width="12"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" transform="translate(-2 -3)"/>`;
      return (
        p(s.shape([[92, 110], [190, 22], [198, 30], [110, 124]]), "#d9dde1") +
        p(s.shape([[90, 104], [200, 76], [202, 86], [100, 122]]), "#c5ccd3") +
        hi("M104 106l84-76", 0.7, 2.5) +
        p(s.shape([[98, 100], [112, 116], [96, 134], [74, 124]]), "#1f63cf") +
        p(s.shape([[90, 108], [108, 120], [102, 142], [82, 136]]), "#1a55b3") +
        ring(loopA) +
        ring(loopB) +
        p(s.oval(104, 112, 5, 5), "#7b8590")
      );
    },
  },

  glasses: {
    w: 230,
    h: 120,
    kind: "prop",
    art: (s) => {
      const l = s.oval(62, 56, 40, 36, 0.4);
      const r = s.oval(164, 58, 40, 36, 0.4);
      const frame = (d: string) =>
        `<path d="${d}" fill="#fff" fill-opacity=".14" stroke="${INK}" stroke-width="13"/><path d="${d}" fill="none" stroke="#7a4a22" stroke-width="8"/><path d="${d}" fill="none" stroke="#d99a4e" stroke-width="8" stroke-dasharray="9 22"/>`;
      return (
        ln("M100 50c8-9 20-9 28 1", `stroke="${INK}" stroke-width="10"`) +
        ln("M100 50c8-9 20-9 28 1", `stroke="#7a4a22" stroke-width="5"`) +
        ln("M24 46C14 62 8 86 14 110", `stroke="${INK}" stroke-width="9"`) +
        ln("M24 46C14 62 8 86 14 110", `stroke="#7a4a22" stroke-width="4.5"`) +
        ln("M204 50c10 16 16 38 10 62", `stroke="${INK}" stroke-width="9"`) +
        ln("M204 50c10 16 16 38 10 62", `stroke="#7a4a22" stroke-width="4.5"`) +
        frame(l) +
        frame(r) +
        hi("M42 42c6-8 16-12 26-11", 0.6, 3) +
        hi("M144 44c6-8 16-12 26-11", 0.6, 3)
      );
    },
  },

  earbuds: {
    w: 220,
    h: 240,
    kind: "prop",
    art: (s) => {
      const cable = "M150 26c40 30 44 84 4 104-44 22-104-6-98-56 4-34 60-44 92-14 34 32 26 92-24 122-22 14-50 22-74 40";
      const bud = (x: number, y: number) => p(s.blob([[x - 9, y - 12], [x + 6, y - 14], [x + 13, y - 2], [x + 8, y + 12], [x - 6, y + 13], [x - 13, y + 2]]), WHITE, `stroke-width="2.4"`);
      return (
        ln(cable, `stroke="${INK}" stroke-opacity=".55" stroke-width="7"`) +
        ln(cable, `stroke="${WHITE}" stroke-width="4.5"`) +
        ln("M150 26c-12-10-30-12-46-4", `stroke="${INK}" stroke-opacity=".55" stroke-width="7"`) +
        ln("M150 26c-12-10-30-12-46-4", `stroke="${WHITE}" stroke-width="4.5"`) +
        bud(160, 18) +
        bud(96, 20) +
        p(s.rrect(40, 214, 14, 22, 3), "#d9dde1", `stroke-width="2.4"`)
      );
    },
  },

  stickypad: {
    w: 160,
    h: 160,
    kind: "prop",
    art: (s) =>
      p(s.shape([[20, 22], [150, 22], [150, 152], [20, 152]], 0.5), "#d9b62e") +
      p(s.shape([[15, 17], [145, 17], [145, 147], [15, 147]], 0.5), "#e9c93f") +
      p(s.shape([[10, 12], [140, 12], [140, 120], [118, 142], [10, 142]], 0.5), "#f7dd63") +
      p(s.shape([[140, 120], [118, 142], [120, 124]], 0.4), "#fff0a3") +
      ln("M28 42h74M28 60h92M28 78h60", `stroke-opacity=".5" stroke-width="2.6"`),
  },

  folders: {
    w: 330,
    h: 220,
    kind: "prop",
    art: (s) =>
      p(s.shape([[40, 46], [150, 46], [166, 26], [250, 26], [262, 46], [318, 46], [318, 214], [40, 214]], 0.8), "#e58c9c") +
      p(s.shape([[10, 78], [90, 78], [104, 58], [184, 58], [196, 78], [300, 78], [300, 214], [10, 214]], 0.8), "#f2a7b5") +
      hi("M18 86h274", 0.35, 4) +
      p(s.rrect(112, 64, 62, 14, 2), WHITE, `stroke-width="2.2"`) +
      ln("M120 71h44", `stroke-width="2.2"`),
  },

  paperball: {
    w: 130,
    h: 120,
    kind: "prop",
    art: (s) =>
      p(s.shape([[18, 58], [28, 26], [54, 10], [74, 20], [96, 12], [114, 40], [108, 62], [120, 84], [96, 106], [66, 100], [44, 112], [22, 92]], 1.6), WHITE, `stroke-width="2.6"`) +
      ln("M28 28l26 26 20-34M54 54l-10 56M54 54l54 8M74 20l34 42-12 44M22 92l32-38", `stroke-opacity=".32" stroke-width="2.2"`) +
      p(s.shape([[54, 54], [74, 20], [108, 62]], 1), "#e6dfcf", `stroke="none"`),
  },

  binderclip: {
    w: 110,
    h: 104,
    kind: "prop",
    art: (s) =>
      ln("M34 60C20 30 26 8 44 8s20 26 8 54", `stroke="${INK}" stroke-width="7"`) +
      ln("M34 60C20 30 26 8 44 8s20 26 8 54", `stroke="#c5ccd3" stroke-width="3.5"`) +
      ln("M60 60C48 30 54 8 70 8s22 22 8 52", `stroke="${INK}" stroke-width="7"`) +
      ln("M60 60C48 30 54 8 70 8s22 22 8 52", `stroke="#c5ccd3" stroke-width="3.5"`) +
      p(s.shape([[22, 54], [90, 54], [98, 96], [14, 96]]), "#26221d") +
      hi("M28 62h56", 0.25, 4),
  },

  pencil: {
    w: 270,
    h: 34,
    kind: "prop",
    art: (s) =>
      p(s.rrect(3, 6, 24, 22, 5), "#f6b9c4") +
      p(s.shape([[27, 5], [44, 5], [44, 29], [27, 29]], 0.4), "#c9ced3") +
      ln("M33 6v22M38 6v22", `stroke-width="1.6"`) +
      p(s.shape([[44, 5], [220, 5], [220, 29], [44, 29]], 0.4), "#f3d54e") +
      hi("M48 12h168", 0.5, 3) +
      p(s.shape([[220, 5], [256, 17], [220, 29]], 0.4), "#e9c9a0") +
      p(s.shape([[246, 13.5], [262, 17], [246, 20.5]], 0.3), INK),
  },

  pen: {
    w: 280,
    h: 30,
    kind: "prop",
    art: (s) =>
      p(s.rrect(4, 5, 196, 20, 8), "#d6342a") +
      hi("M14 11h178", 0.45, 3) +
      p(s.shape([[200, 6], [238, 6], [238, 24], [200, 24]], 0.4), "#a82a1f") +
      p(s.shape([[238, 7], [266, 13], [266, 17], [238, 23]], 0.4), "#c5ccd3") +
      ln("M266 15h10", `stroke-width="3.5"`) +
      p(s.rrect(20, 1, 78, 7, 3), "#a82a1f"),
  },

  star: {
    w: 110,
    h: 106,
    kind: "prop",
    art: (s) => p(s.shape([[55, 6], [67, 38], [102, 40], [74, 62], [84, 96], [55, 76], [26, 96], [36, 62], [8, 40], [43, 38]], 1), WHITE, `stroke-width="2.6"`),
  },

  pin: {
    w: 60,
    h: 66,
    kind: "prop",
    art: (s) =>
      `<ellipse cx="34" cy="50" rx="18" ry="9" fill="#000" fill-opacity=".28" stroke="none"/>` +
      p(s.oval(28, 28, 20, 20, 0.4), "#c13f27") +
      p(s.oval(27, 26, 9, 9, 0.3), "#e25a41", `stroke-width="2"`) +
      hi("M16 22c2-6 8-10 14-10", 0.75, 3.5),
  },
};

const cache = new Map<string, string>();

/** The complete SVG file for one sticker or prop. */
export function stickerSvg(name: string): string | null {
  const def = STICKERS[name];
  if (!def) return null;
  const hit = cache.get(name);
  if (hit) return hit;

  // one seed per drawing: the same name always wobbles the same way
  let seed = 7;
  for (const ch of name) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const art = def.art(sketch(seed, 0.9));

  const pad = def.kind === "sticker" ? 12 : 6;
  const viewBox = `${-pad} ${-pad} ${def.w + pad * 2} ${def.h + pad * 2 + (def.kind === "sticker" ? 5 : 0)}`;
  const base = `.a{stroke:${INK};stroke-width:3.2px;stroke-linejoin:round;stroke-linecap:round}`;

  const svg =
    def.kind === "sticker"
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><style>${base}` +
        // the same drawing, fattened and flattened to one colour, becomes the die-cut border
        `.c *{fill:${WHITE}!important;stroke:${WHITE}!important;stroke-width:17px!important;fill-opacity:1!important;stroke-opacity:1!important}` +
        `.e *{fill:#bdb6a4!important;stroke:#bdb6a4!important;stroke-width:17px!important;fill-opacity:1!important;stroke-opacity:1!important}` +
        `.c [fill=none],.e [fill=none]{fill:none!important}.c .x,.e .x{display:none}${def.css ?? ""}</style>` +
        `<g class="a e" transform="translate(0 5)">${art}</g><g class="a c">${art}</g><g class="a">${art}</g></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><style>${base}${def.css ?? ""}</style><g class="a">${art}</g></svg>`;

  cache.set(name, svg);
  return svg;
}

/** Width, height and URL for use in an <img>. */
export function stickerInfo(name: string) {
  const def = STICKERS[name];
  if (!def) throw new Error(`Unknown sticker "${name}"`);
  const pad = def.kind === "sticker" ? 12 : 6;
  return {
    src: `/stickers/${name}.svg`,
    width: def.w + pad * 2,
    height: def.h + pad * 2 + (def.kind === "sticker" ? 5 : 0),
    kind: def.kind,
  };
}
