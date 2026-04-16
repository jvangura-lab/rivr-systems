/*
 * RIVR Systems — Wireframe Grid 3D Component v3
 * Seamless infinite-scroll grid with no visible loop restart.
 * Uses window.innerWidth (not R3F viewport) for true full-screen coverage.
 * Works identically on mobile and desktop — same quality, scaled to fit.
 */

import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WireframeGridProps {
  size?: number;
  divisions?: number;
  speed?: number;
  color?: string;
  opacity?: number;
}

export default function WireframeGrid({
  size = 20,
  divisions = 30,
  speed = 0.3,
  color = "#4F46E5",
  opacity = 0.08,
}: WireframeGridProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Use actual window dimensions for coverage — not R3F viewport units
  // R3F viewport is in Three.js world units and depends on camera FOV/distance,
  // so it doesn't reliably map to CSS pixels on wide monitors.
  const [winWidth, setWinWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const onResize = () => setWinWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Convert window pixel width to approximate Three.js world units.
  // Camera is at z=4, fov=60 → visible width at z=0 ≈ 2 * tan(30°) * 4 ≈ 4.62 units per 100% viewport.
  // We use a generous multiplier to ensure coverage at any camera distance.
  const worldUnitsPerPixel = 0.0055; // empirically tuned for fov=60, z=4
  const minWorldWidth = winWidth * worldUnitsPerPixel;

  // Grid size: always wider than the viewport with extra margin, never smaller than prop
  const gridSize = useMemo(() => {
    return Math.max(size, minWorldWidth * 1.4, 28);
  }, [size, minWorldWidth]);

  // Cell spacing — one full cell is the seamless repeat unit
  const cellSpacing = gridSize / divisions;

  // Primary grid (fine)
  const grid1 = useMemo(() => {
    const grid = new THREE.GridHelper(gridSize, divisions, color, color);
    const mat = grid.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = opacity;
    mat.blending = THREE.AdditiveBlending;
    mat.depthWrite = false;
    return grid;
  }, [gridSize, divisions, color, opacity]);

  // Secondary grid (coarse overlay for depth)
  const grid2 = useMemo(() => {
    const coarseDivs = Math.max(4, Math.floor(divisions / 3));
    const grid = new THREE.GridHelper(gridSize, coarseDivs, color, color);
    const mat = grid.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = opacity * 2.2;
    mat.blending = THREE.AdditiveBlending;
    mat.depthWrite = false;
    return grid;
  }, [gridSize, divisions, color, opacity]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime * speed;

    // Smooth continuous scroll: position moves forward, wraps at cellSpacing
    // Since the grid is periodic at cellSpacing intervals, the wrap is invisible
    const offset = ((time % cellSpacing) + cellSpacing) % cellSpacing;
    groupRef.current.position.z = offset;
  });

  return (
    <group
      ref={groupRef}
      rotation={[Math.PI * 0.04, 0, 0]}
      position={[0, -1.2, -2]}
    >
      <primitive object={grid1} />
      <primitive object={grid2} />
    </group>
  );
}
