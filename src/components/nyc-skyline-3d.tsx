"use client";

import { useRef, useEffect, useCallback } from "react";
import * as THREE from "three";

// ── Building definition ─────────────────────────────────────────────────
interface BuildingDef {
  x: number;
  w: number;
  h: number;
  type?: string;
  windowRows?: number;
  windowCols?: number;
}

// ── Skyline section (~30 units wide, tiles seamlessly) ──────────────────
function createSkylineSection(offset: number): BuildingDef[] {
  return [
    // Low-rise cluster
    { x: offset + 0, w: 1.2, h: 2.0, type: "basic", windowRows: 5, windowCols: 3 },
    { x: offset + 1.4, w: 0.7, h: 1.4, type: "basic", windowRows: 3, windowCols: 2 },
    { x: offset + 2.3, w: 1.0, h: 2.8, type: "basic", windowRows: 6, windowCols: 3 },

    // 432 Park Avenue - ultra-slim supertall
    { x: offset + 3.5, w: 0.5, h: 5.2, type: "park432", windowRows: 16, windowCols: 2 },

    { x: offset + 4.3, w: 0.9, h: 2.2, type: "basic", windowRows: 5, windowCols: 2 },

    // Empire State Building - iconic Art Deco setbacks
    { x: offset + 5.8, w: 1.8, h: 6.0, type: "empire", windowRows: 12, windowCols: 4 },

    { x: offset + 7.6, w: 0.8, h: 1.8, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 8.5, w: 1.0, h: 3.0, type: "basic", windowRows: 7, windowCols: 3 },

    // Chrysler Building - Art Deco crown
    { x: offset + 9.8, w: 1.3, h: 5.2, type: "chrysler", windowRows: 11, windowCols: 3 },

    { x: offset + 11.3, w: 0.6, h: 1.5, type: "basic", windowRows: 3, windowCols: 2 },
    { x: offset + 12.0, w: 1.1, h: 3.5, type: "basic", windowRows: 7, windowCols: 3 },

    // One Vanderbilt
    { x: offset + 13.3, w: 1.2, h: 4.8, type: "vanderbilt", windowRows: 10, windowCols: 3 },

    // One World Trade Center - tall tapered glass
    { x: offset + 15.0, w: 1.5, h: 7.5, type: "wtc", windowRows: 16, windowCols: 4 },

    { x: offset + 16.7, w: 0.7, h: 2.0, type: "basic", windowRows: 4, windowCols: 2 },

    // Hudson Yards - 30 Hudson Yards observation deck
    { x: offset + 17.8, w: 1.5, h: 5.5, type: "hudson", windowRows: 11, windowCols: 3 },

    { x: offset + 19.5, w: 0.8, h: 2.5, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 20.5, w: 1.0, h: 3.2, type: "basic", windowRows: 7, windowCols: 3 },

    // Citigroup Center - angled top
    { x: offset + 21.8, w: 1.3, h: 4.2, type: "citigroup", windowRows: 9, windowCols: 3 },

    { x: offset + 23.3, w: 0.7, h: 1.6, type: "basic", windowRows: 3, windowCols: 2 },

    // MetLife / Pan Am style
    { x: offset + 24.2, w: 1.4, h: 3.8, type: "basic", windowRows: 8, windowCols: 4 },

    { x: offset + 25.8, w: 0.6, h: 2.0, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 26.6, w: 1.0, h: 3.0, type: "basic", windowRows: 6, windowCols: 3 },
    { x: offset + 27.8, w: 0.8, h: 1.8, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 28.8, w: 1.0, h: 2.4, type: "basic", windowRows: 5, windowCols: 3 },
  ];
}

const SECTION_WIDTH = 30;

// ── Colors ──────────────────────────────────────────────────────────────
const COLORS = {
  buildingDark: 0x4338ca,
  buildingMid: 0x5b4fd9,
  buildingLight: 0x7c6fe8,
  spire: 0xa5b4fc,
  spireGold: 0xfde68a,
  glass: 0x6366f1,
};

// ── Window texture ──────────────────────────────────────────────────────
function createWindowTexture(rows: number, cols: number, litProb = 0.35): THREE.CanvasTexture {
  const cw = 16, ch = 12;
  const canvas = document.createElement("canvas");
  canvas.width = cols * cw;
  canvas.height = rows * ch;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = Math.random() < litProb;
      if (lit) {
        const b = 0.5 + Math.random() * 0.5;
        ctx.fillStyle = `rgb(${Math.floor(253 * b)},${Math.floor(230 * b)},${Math.floor(138 * b)})`;
      } else {
        ctx.fillStyle = "rgba(20, 20, 60, 0.4)";
      }
      ctx.fillRect(c * cw + 3, r * ch + 2, cw - 6, ch - 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  return tex;
}

// ── Build a single building as a THREE.Group ────────────────────────────
function buildBuilding(def: BuildingDef, color: number, litProb: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color });
  const depth = 0.6;

  // Main body
  const geo = new THREE.BoxGeometry(def.w, def.h, depth);
  const body = new THREE.Mesh(geo, mat);
  body.position.set(def.x, def.h / 2, 0);
  group.add(body);

  // Windows on front face
  const rows = def.windowRows || 4;
  const cols = def.windowCols || 2;
  const winTex = createWindowTexture(rows, cols, litProb);
  const winMat = new THREE.MeshBasicMaterial({ map: winTex, transparent: true });
  const winGeo = new THREE.PlaneGeometry(def.w * 0.88, def.h * 0.92);
  const winMesh = new THREE.Mesh(winGeo, winMat);
  winMesh.position.set(def.x, def.h / 2, depth / 2 + 0.01);
  (winMesh as unknown as { _winTex: THREE.CanvasTexture })._winTex = winTex;
  (winMesh as unknown as { _rows: number })._rows = rows;
  (winMesh as unknown as { _cols: number })._cols = cols;
  group.add(winMesh);

  const spireMat = new THREE.MeshBasicMaterial({ color: COLORS.spire });
  const goldMat = new THREE.MeshBasicMaterial({ color: COLORS.spireGold });

  // ── Empire State Building ─────────────────────────────────────────
  // Multiple Art Deco setbacks narrowing to a spire
  if (def.type === "empire") {
    // Setback 1 (widest)
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.82, 0.5, depth * 0.82), mat);
    s1.position.set(def.x, def.h + 0.25, 0);
    group.add(s1);
    // Setback 2
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.6, 0.5, depth * 0.6), mat);
    s2.position.set(def.x, def.h + 0.75, 0);
    group.add(s2);
    // Setback 3 (narrow tower)
    const s3 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.35, 0.8, depth * 0.35), mat);
    s3.position.set(def.x, def.h + 1.4, 0);
    group.add(s3);
    // Observation deck bulge
    const obs = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.42, 0.15, depth * 0.42), spireMat);
    obs.position.set(def.x, def.h + 1.85, 0);
    group.add(obs);
    // Art Deco mast/antenna
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 0.06), spireMat);
    mast.position.set(def.x, def.h + 2.85, 0);
    group.add(mast);
    // Antenna tip light
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), goldMat);
    tip.position.set(def.x, def.h + 3.8, 0);
    group.add(tip);
  }

  // ── Chrysler Building ─────────────────────────────────────────────
  // Distinctive terraced Art Deco crown with triangular arches
  if (def.type === "chrysler") {
    // Crown base
    const crownW = def.w * 0.85;
    const cb = new THREE.Mesh(new THREE.BoxGeometry(crownW, 0.3, depth * 0.85), spireMat);
    cb.position.set(def.x, def.h + 0.15, 0);
    group.add(cb);
    // Terraced arches (each successively narrower and taller)
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const frac = 1 - (i + 1) / (tiers + 1);
      const tw = crownW * frac;
      const th = 0.25;
      const ty = def.h + 0.3 + i * 0.22 + 0.12;
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(tw, th, depth * frac),
        spireMat
      );
      tier.position.set(def.x, ty, 0);
      group.add(tier);
    }
    // Needle spire
    const spire = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.2, 0.05), spireMat);
    spire.position.set(def.x, def.h + 1.9, 0);
    group.add(spire);
    // Spire tip
    const stip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), goldMat);
    stip.position.set(def.x, def.h + 2.5, 0);
    group.add(stip);
  }

  // ── One World Trade Center ────────────────────────────────────────
  // Sleek tapering glass tower with antenna
  if (def.type === "wtc") {
    // Chamfered top section (slightly narrower)
    const top1 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.8, 0.6, depth * 0.8), mat);
    top1.position.set(def.x, def.h + 0.3, 0);
    group.add(top1);
    // Parapet / mechanical floor
    const par = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.6, 0.3, depth * 0.6), mat);
    par.position.set(def.x, def.h + 0.75, 0);
    group.add(par);
    // Antenna mast (tall, reaching symbolic 1,776 ft)
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.5, 0.07), spireMat);
    mast.position.set(def.x, def.h + 2.15, 0);
    group.add(mast);
    // Beacon light
    const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 0.15), goldMat);
    beacon.position.set(def.x, def.h + 3.4, 0);
    group.add(beacon);
  }

  // ── 30 Hudson Yards ───────────────────────────────────────────────
  // Triangular observation deck at top
  if (def.type === "hudson") {
    // Observation deck - angled platform
    const deck = new THREE.Mesh(new THREE.BoxGeometry(def.w * 1.1, 0.15, depth * 1.2), spireMat);
    deck.position.set(def.x, def.h + 0.08, 0);
    group.add(deck);
    // Upper tower narrows
    const upper = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.7, 0.8, depth * 0.7), mat);
    upper.position.set(def.x, def.h + 0.5, 0);
    group.add(upper);
    // Triangular crown shape (approximated with rotated box)
    const crown = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.5, 0.5, depth * 0.5), mat);
    crown.position.set(def.x, def.h + 1.15, 0);
    group.add(crown);
  }

  // ── 432 Park Avenue ───────────────────────────────────────────────
  // Ultra-slim, perfectly square cross-section, grid windows
  if (def.type === "park432") {
    // The building itself is already very slim (w=0.5)
    // Mechanical floor voids (darker bands)
    const voidMat = new THREE.MeshBasicMaterial({ color: 0x1e1b4b });
    for (let i = 1; i <= 3; i++) {
      const vy = def.h * (i / 4);
      const v = new THREE.Mesh(new THREE.BoxGeometry(def.w + 0.02, 0.12, depth + 0.02), voidMat);
      v.position.set(def.x, vy, 0);
      group.add(v);
    }
    // Flat top (no spire - 432 Park has no antenna)
    const cap = new THREE.Mesh(new THREE.BoxGeometry(def.w, 0.08, depth), spireMat);
    cap.position.set(def.x, def.h + 0.04, 0);
    group.add(cap);
  }

  // ── One Vanderbilt ────────────────────────────────────────────────
  // Tapered top with angled setbacks
  if (def.type === "vanderbilt") {
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.75, 0.5, depth * 0.75), mat);
    s1.position.set(def.x, def.h + 0.25, 0);
    group.add(s1);
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.5, 0.5, depth * 0.5), mat);
    s2.position.set(def.x, def.h + 0.75, 0);
    group.add(s2);
    const s3 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.25, 0.4, depth * 0.25), mat);
    s3.position.set(def.x, def.h + 1.2, 0);
    group.add(s3);
    // Short spire
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.06), spireMat);
    sp.position.set(def.x, def.h + 1.7, 0);
    group.add(sp);
  }

  // ── Citigroup Center ──────────────────────────────────────────────
  // Famous 45° angled roof
  if (def.type === "citigroup") {
    // Angled roof (approximated with a rotated box)
    const roofGeo = new THREE.BoxGeometry(def.w, 0.9, depth);
    const roof = new THREE.Mesh(roofGeo, spireMat);
    roof.position.set(def.x, def.h + 0.3, 0);
    roof.rotation.z = -Math.PI / 6; // ~30 degree angle
    group.add(roof);
  }

  return group;
}

// ── Build a full layer ──────────────────────────────────────────────────
function buildLayer(color: number, litProb: number): THREE.Group {
  const layer = new THREE.Group();
  // Place sections from -SECTION_WIDTH to +3*SECTION_WIDTH so buildings
  // exist on both sides of the camera from the very first frame
  const sections = [
    ...createSkylineSection(-SECTION_WIDTH),
    ...createSkylineSection(0),
    ...createSkylineSection(SECTION_WIDTH),
    ...createSkylineSection(SECTION_WIDTH * 2),
    ...createSkylineSection(SECTION_WIDTH * 3),
  ];
  for (const def of sections) {
    layer.add(buildBuilding(def, color, litProb));
  }
  return layer;
}

// ── Stars ───────────────────────────────────────────────────────────────
function createStars(): THREE.Points {
  const positions = new Float32Array(150 * 3);
  for (let i = 0; i < 150; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 1] = Math.random() * 10 + 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 5;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ size: 0.08, color: 0xc7d2fe, transparent: true, opacity: 0.6, sizeAttenuation: true });
  return new THREE.Points(geo, mat);
}

// ── Twinkle random windows across a layer ───────────────────────────────
function twinkleWindows(layer: THREE.Group) {
  layer.traverse((child) => {
    const obj = child as unknown as { _winTex?: THREE.CanvasTexture; _rows?: number; _cols?: number };
    if (!obj._winTex) return;
    if (Math.random() > 0.005) return;

    const tex = obj._winTex;
    const canvas = tex.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d")!;
    const rows = obj._rows!;
    const cols = obj._cols!;
    const cw = 16, ch = 12;
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const lit = Math.random() < 0.5;

    if (lit) {
      const b = 0.5 + Math.random() * 0.5;
      ctx.fillStyle = `rgb(${Math.floor(253 * b)},${Math.floor(230 * b)},${Math.floor(138 * b)})`;
    } else {
      ctx.fillStyle = "rgba(20, 20, 60, 0.4)";
    }
    ctx.fillRect(c * cw + 3, r * ch + 2, cw - 6, ch - 4);
    tex.needsUpdate = true;
  });
}

// ── Main Component ──────────────────────────────────────────────────────
export default function NYCSkyline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const init = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Scene + Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(15, 3.5, 12);
    camera.lookAt(15, 3, 0);

    // Layers at different z-depths and speeds
    // Buildings extend from -SECTION_WIDTH to +3*SECTION_WIDTH, so
    // the camera (centered at x=15) always sees buildings on both sides
    const backLayer = buildLayer(COLORS.buildingLight, 0.2);
    backLayer.position.z = -3;
    scene.add(backLayer);

    const midLayer = buildLayer(COLORS.buildingMid, 0.3);
    midLayer.position.z = -1;
    scene.add(midLayer);

    const frontLayer = buildLayer(COLORS.buildingDark, 0.4);
    frontLayer.position.z = 1;
    scene.add(frontLayer);

    // Stars
    const stars = createStars();
    scene.add(stars);

    // Animation
    let animId = 0;
    let lastTime = performance.now();

    const layers = [
      { group: backLayer, speed: 0.5 },
      { group: midLayer, speed: 1.0 },
      { group: frontLayer, speed: 1.5 },
    ];

    function animate() {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      for (const l of layers) {
        l.group.position.x -= l.speed * delta;
        if (l.group.position.x <= -SECTION_WIDTH) {
          l.group.position.x += SECTION_WIDTH;
        }
        twinkleWindows(l.group);
      }

      // Pulse stars
      const starMat = stars.material as THREE.PointsMaterial;
      starMat.opacity = 0.4 + Math.sin(now * 0.0005) * 0.2;

      renderer.render(scene, camera);
    }

    animate();

    // Resize handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Cleanup
    cleanupRef.current = () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    init();
    return () => {
      cleanupRef.current?.();
    };
  }, [init]);

  return (
    <div
      ref={containerRef}
      className="absolute bottom-0 left-0 right-0 h-40 md:h-52"
    />
  );
}
