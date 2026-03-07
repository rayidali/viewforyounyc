"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ── Building data for recognizable NYC skyline ──────────────────────────
// Each building: [x, width, depth, height, special?]
// Heights are relative — tallest building (One WTC) = 1.0

interface BuildingDef {
  x: number;
  w: number;
  d: number;
  h: number;
  type?: "wtc" | "empire" | "chrysler" | "hudson" | "tower" | "basic";
  windowRows?: number;
  windowCols?: number;
}

// A section of NYC skyline (~30 units wide, will tile)
function createSkylineSection(offset: number): BuildingDef[] {
  return [
    // Far left - basic buildings
    { x: offset + 0, w: 1.2, d: 0.8, h: 2.0, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 1.5, w: 0.8, d: 0.6, h: 1.5, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 2.5, w: 1.5, d: 1.0, h: 3.2, type: "tower", windowRows: 6, windowCols: 3 },
    { x: offset + 4.2, w: 0.6, d: 0.5, h: 1.8, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 5.0, w: 1.0, d: 0.8, h: 2.5, type: "basic", windowRows: 5, windowCols: 2 },

    // Empire State Building area
    { x: offset + 6.5, w: 1.4, d: 1.0, h: 5.5, type: "empire", windowRows: 10, windowCols: 3 },
    { x: offset + 8.0, w: 0.9, d: 0.7, h: 2.0, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 9.0, w: 1.1, d: 0.8, h: 2.8, type: "basic", windowRows: 5, windowCols: 2 },

    // Chrysler Building area
    { x: offset + 10.5, w: 1.2, d: 0.9, h: 4.8, type: "chrysler", windowRows: 9, windowCols: 2 },
    { x: offset + 11.8, w: 0.7, d: 0.5, h: 1.6, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 12.5, w: 1.3, d: 0.9, h: 3.0, type: "tower", windowRows: 6, windowCols: 3 },

    // One WTC area
    { x: offset + 14.0, w: 0.8, d: 0.6, h: 2.2, type: "basic", windowRows: 4, windowCols: 1 },
    { x: offset + 15.0, w: 1.6, d: 1.2, h: 7.0, type: "wtc", windowRows: 14, windowCols: 3 },
    { x: offset + 16.8, w: 1.0, d: 0.8, h: 3.5, type: "tower", windowRows: 7, windowCols: 2 },

    // Hudson Yards
    { x: offset + 18.2, w: 1.4, d: 1.0, h: 5.0, type: "hudson", windowRows: 10, windowCols: 3 },
    { x: offset + 19.8, w: 0.9, d: 0.7, h: 2.3, type: "basic", windowRows: 4, windowCols: 2 },
    { x: offset + 20.8, w: 1.1, d: 0.8, h: 3.8, type: "tower", windowRows: 7, windowCols: 2 },

    // More fill buildings
    { x: offset + 22.2, w: 0.7, d: 0.5, h: 1.4, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 23.0, w: 1.5, d: 1.0, h: 4.2, type: "tower", windowRows: 8, windowCols: 3 },
    { x: offset + 24.8, w: 0.8, d: 0.6, h: 2.6, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 25.8, w: 1.2, d: 0.9, h: 3.4, type: "tower", windowRows: 6, windowCols: 2 },
    { x: offset + 27.2, w: 0.6, d: 0.5, h: 1.8, type: "basic", windowRows: 3, windowCols: 1 },
    { x: offset + 28.0, w: 1.0, d: 0.8, h: 2.9, type: "basic", windowRows: 5, windowCols: 2 },
    { x: offset + 29.2, w: 0.7, d: 0.5, h: 1.2, type: "basic", windowRows: 2, windowCols: 1 },
  ];
}

// ── Color palette matching site theme ───────────────────────────────────
const COLORS = {
  buildingDark: "#4338CA",    // Darkest - silhouette buildings
  buildingMid: "#5B4FD9",     // Mid buildings
  buildingLight: "#7C6FE8",   // Lighter buildings (back layer)
  windowLit: "#FDE68A",       // Warm yellow lit windows
  windowDim: "#3730A3",       // Darker unlit windows
  sky: "transparent",
  antenna: "#312E81",
  spire: "#A5B4FC",           // Light spire tip
};

// ── Window texture generator ────────────────────────────────────────────
function createWindowTexture(rows: number, cols: number, litProbability = 0.35): THREE.CanvasTexture {
  const cellW = 16;
  const cellH = 12;
  const canvas = document.createElement("canvas");
  canvas.width = cols * cellW;
  canvas.height = rows * cellH;
  const ctx = canvas.getContext("2d")!;

  // Building face color
  ctx.fillStyle = "#00000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = Math.random() < litProbability;
      const px = c * cellW + 3;
      const py = r * cellH + 2;
      const ww = cellW - 6;
      const wh = cellH - 4;

      if (lit) {
        const brightness = 0.5 + Math.random() * 0.5;
        const r_val = Math.floor(253 * brightness);
        const g_val = Math.floor(230 * brightness);
        const b_val = Math.floor(138 * brightness);
        ctx.fillStyle = `rgb(${r_val},${g_val},${b_val})`;
      } else {
        ctx.fillStyle = "rgba(20, 20, 60, 0.4)";
      }
      ctx.fillRect(px, py, ww, wh);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return texture;
}

// ── Single Building Component ───────────────────────────────────────────
function Building({ def, layerZ, colorOverride }: { def: BuildingDef; layerZ: number; colorOverride: string }) {
  const meshRef = useRef<THREE.Group>(null);
  const windowsRef = useRef<THREE.Mesh>(null);

  const windowTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    return createWindowTexture(
      def.windowRows || 4,
      def.windowCols || 2,
      layerZ < 0 ? 0.25 : 0.4
    );
  }, [def.windowRows, def.windowCols, layerZ]);

  // Twinkling windows
  useFrame(({ clock }) => {
    if (windowsRef.current && windowTexture) {
      // Every ~3 seconds, randomly flip a window
      const t = clock.getElapsedTime();
      if (Math.floor(t * 2) % 3 === 0 && Math.random() < 0.01) {
        const canvas = windowTexture.image as HTMLCanvasElement;
        const ctx = canvas.getContext("2d")!;
        const cols = def.windowCols || 2;
        const rows = def.windowRows || 4;
        const cellW = 16;
        const cellH = 12;
        const rc = Math.floor(Math.random() * rows);
        const cc = Math.floor(Math.random() * cols);
        const lit = Math.random() < 0.5;
        const px = cc * cellW + 3;
        const py = rc * cellH + 2;

        if (lit) {
          const brightness = 0.5 + Math.random() * 0.5;
          ctx.fillStyle = `rgb(${Math.floor(253 * brightness)},${Math.floor(230 * brightness)},${Math.floor(138 * brightness)})`;
        } else {
          ctx.fillStyle = "rgba(20, 20, 60, 0.4)";
        }
        ctx.fillRect(px, py, cellW - 6, cellH - 4);
        windowTexture.needsUpdate = true;
      }
    }
  });

  const antennaHeight = def.type === "empire" ? 1.2 : def.type === "chrysler" ? 0.8 : def.type === "wtc" ? 1.5 : 0;

  return (
    <group ref={meshRef} position={[def.x, def.h / 2, layerZ]}>
      {/* Main building body */}
      <mesh>
        <boxGeometry args={[def.w, def.h, def.d]} />
        <meshStandardMaterial color={colorOverride} />
      </mesh>

      {/* Windows overlay on front face */}
      {windowTexture && (
        <mesh ref={windowsRef} position={[0, 0, def.d / 2 + 0.01]}>
          <planeGeometry args={[def.w * 0.9, def.h * 0.9]} />
          <meshBasicMaterial map={windowTexture} transparent />
        </mesh>
      )}

      {/* Antenna/spire for special buildings */}
      {antennaHeight > 0 && (
        <mesh position={[0, def.h / 2 + antennaHeight / 2, 0]}>
          <boxGeometry args={[0.08, antennaHeight, 0.08]} />
          <meshStandardMaterial color={COLORS.spire} emissive={COLORS.spire} emissiveIntensity={0.3} />
        </mesh>
      )}

      {/* Empire State: stepped top */}
      {def.type === "empire" && (
        <>
          <mesh position={[0, def.h / 2 + 0.3, 0]}>
            <boxGeometry args={[def.w * 0.7, 0.6, def.d * 0.7]} />
            <meshStandardMaterial color={colorOverride} />
          </mesh>
          <mesh position={[0, def.h / 2 + 0.7, 0]}>
            <boxGeometry args={[def.w * 0.4, 0.4, def.d * 0.4]} />
            <meshStandardMaterial color={colorOverride} />
          </mesh>
        </>
      )}

      {/* Chrysler: triangular top detail */}
      {def.type === "chrysler" && (
        <>
          <mesh position={[0, def.h / 2 + 0.25, 0]}>
            <boxGeometry args={[def.w * 0.8, 0.5, def.d * 0.8]} />
            <meshStandardMaterial color={COLORS.spire} />
          </mesh>
          <mesh position={[0, def.h / 2 + 0.6, 0]}>
            <boxGeometry args={[def.w * 0.5, 0.4, def.d * 0.5]} />
            <meshStandardMaterial color={COLORS.spire} />
          </mesh>
        </>
      )}

      {/* WTC: tapered look */}
      {def.type === "wtc" && (
        <mesh position={[0, def.h / 2 + 0.2, 0]}>
          <boxGeometry args={[def.w * 0.6, 0.4, def.d * 0.6]} />
          <meshStandardMaterial color={colorOverride} />
        </mesh>
      )}
    </group>
  );
}

// ── Skyline Layer (scrolls at different speeds for parallax) ────────────
function SkylineLayer({ speed, zPos, color, opacity }: { speed: number; zPos: number; color: string; opacity: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const SECTION_WIDTH = 30;

  const buildings = useMemo(() => {
    // Create 3 sections for seamless tiling
    return [
      ...createSkylineSection(0),
      ...createSkylineSection(SECTION_WIDTH),
      ...createSkylineSection(SECTION_WIDTH * 2),
    ];
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.x -= speed * delta;
    // Reset when a full section has scrolled by
    if (groupRef.current.position.x <= -SECTION_WIDTH) {
      groupRef.current.position.x += SECTION_WIDTH;
    }
  });

  return (
    <group ref={groupRef}>
      {buildings.map((def, i) => (
        <Building key={i} def={def} layerZ={zPos} colorOverride={color} />
      ))}
    </group>
  );
}

// ── Stars/particles ─────────────────────────────────────────────────────
function Stars() {
  const points = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = Math.random() * 12 + 4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return positions;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      const mat = ref.current.material as THREE.PointsMaterial;
      mat.opacity = 0.4 + Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[points, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#C7D2FE"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// ── Camera controller ───────────────────────────────────────────────────
function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(15, 3.5, 12);
    camera.lookAt(15, 3, 0);
  }, [camera]);
  return null;
}

// ── Main Scene ──────────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      <CameraSetup />
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 15, 5]} intensity={0.4} color="#818CF8" />
      <directionalLight position={[-5, 10, -5]} intensity={0.2} color="#A5B4FC" />

      <Stars />

      {/* Background layer - lighter, slower */}
      <SkylineLayer speed={0.5} zPos={-3} color={COLORS.buildingLight} opacity={0.6} />

      {/* Mid layer */}
      <SkylineLayer speed={1.0} zPos={-1} color={COLORS.buildingMid} opacity={0.8} />

      {/* Foreground layer - darkest, fastest */}
      <SkylineLayer speed={1.5} zPos={1} color={COLORS.buildingDark} opacity={1} />
    </>
  );
}

// ── Exported Component ──────────────────────────────────────────────────
export default function NYCSkyline3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Fallback to the old SVG during SSR / initial load
    return (
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-repeat-x bg-[url('/cityscape.svg')] animate-[pan_20s_linear_infinite]"
        style={{ backgroundSize: "auto 100%" }}
      />
    );
  }

  return (
    <div className="absolute bottom-0 left-0 right-0 h-40 md:h-52">
      <Canvas
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
