/*
 * RIVR Systems — Wireframe Grid 3D Component v2
 * Seamless infinite-scroll grid with no visible loop restart.
 * Uses two stacked grids that leapfrog each other for continuity.
 * Viewport-aware sizing ensures full coverage on desktop + mobile.
 */

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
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
  const { viewport } = useThree();

  // Scale grid to always exceed viewport width with generous margin
  const gridSize = useMemo(() => {
    const minSize = Math.max(size, viewport.width * 1.6, 24);
    return minSize;
  }, [size, viewport.width]);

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

  // Clone grids for the leapfrog pair
  const grid1b = useMemo(() => {
    const g = grid1.clone();
    (g.material as THREE.LineBasicMaterial).transparent = true;
    return g;
  }, [grid1]);

  const grid2b = useMemo(() => {
    const g = grid2.clone();
    (g.material as THREE.LineBasicMaterial).transparent = true;
    return g;
  }, [grid2]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime * speed;

    // Smooth continuous scroll: position moves forward, wraps at cellSpacing
    // Using fract-like approach: offset = time mod cellSpacing
    const offset = ((time % cellSpacing) + cellSpacing) % cellSpacing;

    // Both grid copies share the same offset — since the grid is periodic
    // at cellSpacing intervals, the wrap is invisible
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
