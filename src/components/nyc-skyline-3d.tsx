"use client";

import { useRef, useEffect, useCallback } from "react";
import * as THREE from "three";

// ── Building definition ─────────────────────────────────────────────────
interface BuildingDef {
  x: number;
  w: number;
  h: number;
  type?: "wtc" | "empire" | "chrysler" | "hudson" | "tower" | "basic";
  windowRows?: number;
  windowCols?: number;
}

// ── Skyline section (~30 units wide, tiles seamlessly) ──────────────────
function createSkylineSection(offset: number): BuildingDef[] {
  return [
    { x: offset + 0, w: 1.2, h: 2.0, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 1.5, w: 0.8, h: 1.5, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 2.5, w: 1.5, h: 3.2, type: "tower", windowRows: 6, windowCols: 3 },
    { x: offset + 4.2, w: 0.6, h: 1.8, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 5.0, w: 1.0, h: 2.5, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 6.5, w: 1.4, h: 5.5, type: "empire", windowRows: 10, windowCols: 3 },
    { x: offset + 8.0, w: 0.9, h: 2.0, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 9.0, w: 1.1, h: 2.8, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 10.5, w: 1.2, h: 4.8, type: "chrysler", windowRows: 9, windowCols: 2 },
    { x: offset + 11.8, w: 0.7, h: 1.6, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 12.5, w: 1.3, h: 3.0, type: "tower", windowRows: 6, windowCols: 3 },
    { x: offset + 14.0, w: 0.8, h: 2.2, type: "basic", windowRows: 4, windowCols: 1 },
    { x: offset + 15.0, w: 1.6, h: 7.0, type: "wtc", windowRows: 14, windowCols: 3 },
    { x: offset + 16.8, w: 1.0, h: 3.5, type: "tower", windowRows: 7, windowCols: 2 },
    { x: offset + 18.2, w: 1.4, h: 5.0, type: "hudson", windowRows: 10, windowCols: 3 },
    { x: offset + 19.8, w: 0.9, h: 2.3, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 20.8, w: 1.1, h: 3.8, type: "tower", windowRows: 7, windowCols: 2 },
    { x: offset + 22.2, w: 0.7, h: 1.4, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 23.0, w: 1.5, h: 4.2, type: "tower", windowRows: 8, windowCols: 3 },
    { x: offset + 24.8, w: 0.8, h: 2.6, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 25.8, w: 1.2, h: 3.4, type: "tower", windowRows: 6, windowCols: 2 },
    { x: offset + 27.2, w: 0.6, h: 1.8, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 28.0, w: 1.0, h: 2.9, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 29.2, w: 0.7, h: 1.2, type: "basic", windowRows: 2, windowCols: 1 },
  ];
}

const SECTION_WIDTH = 30;

// ── Colors ──────────────────────────────────────────────────────────────
const COLORS = {
  buildingDark: 0x4338ca,
  buildingMid: 0x5b4fd9,
  buildingLight: 0x7c6fe8,
  spire: 0xa5b4fc,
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
  const winGeo = new THREE.PlaneGeometry(def.w * 0.85, def.h * 0.9);
  const winMesh = new THREE.Mesh(winGeo, winMat);
  winMesh.position.set(def.x, def.h / 2, depth / 2 + 0.01);
  (winMesh as unknown as { _winTex: THREE.CanvasTexture })._winTex = winTex;
  (winMesh as unknown as { _rows: number })._rows = rows;
  (winMesh as unknown as { _cols: number })._cols = cols;
  group.add(winMesh);

  // Antenna / spire
  const antennaH =
    def.type === "wtc" ? 1.5 :
    def.type === "empire" ? 1.2 :
    def.type === "chrysler" ? 0.8 : 0;

  if (antennaH > 0) {
    const aMat = new THREE.MeshBasicMaterial({ color: COLORS.spire });
    const aGeo = new THREE.BoxGeometry(0.08, antennaH, 0.08);
    const antenna = new THREE.Mesh(aGeo, aMat);
    antenna.position.set(def.x, def.h + antennaH / 2, 0);
    group.add(antenna);
  }

  // Empire State stepped top
  if (def.type === "empire") {
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.7, 0.6, depth * 0.7), mat);
    s1.position.set(def.x, def.h + 0.3, 0);
    group.add(s1);
    const s2 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.4, 0.4, depth * 0.4), mat);
    s2.position.set(def.x, def.h + 0.7, 0);
    group.add(s2);
  }

  // Chrysler tiered crown
  if (def.type === "chrysler") {
    const spireMat = new THREE.MeshBasicMaterial({ color: COLORS.spire });
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.8, 0.5, depth * 0.8), spireMat);
    c1.position.set(def.x, def.h + 0.25, 0);
    group.add(c1);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.5, 0.4, depth * 0.5), spireMat);
    c2.position.set(def.x, def.h + 0.6, 0);
    group.add(c2);
  }

  // WTC tapered top
  if (def.type === "wtc") {
    const t1 = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.6, 0.4, depth * 0.6), mat);
    t1.position.set(def.x, def.h + 0.2, 0);
    group.add(t1);
  }

  return group;
}

// ── Build a full layer ──────────────────────────────────────────────────
function buildLayer(color: number, litProb: number): THREE.Group {
  const layer = new THREE.Group();
  const sections = [
    ...createSkylineSection(0),
    ...createSkylineSection(SECTION_WIDTH),
    ...createSkylineSection(SECTION_WIDTH * 2),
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
    if (Math.random() > 0.005) return; // rare per frame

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
