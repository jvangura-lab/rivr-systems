/*
 * RIVR Systems — Wireframe Grid 3D Component
 * Design: "Signal" — Precision Noir Minimalism
 * Glowing wireframe grid landscape that recedes into the horizon
 */

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WireframeGridProps {
  size?: number;
  divisions?: number;
  speed?: number;
  color?: string;
}

export default function WireframeGrid({
  size = 20,
  divisions = 30,
  speed = 0.3,
  color = "#4DFFBF",
}: WireframeGridProps) {
  const groupRef = useRef<THREE.Group>(null);

  const gridHelper = useMemo(() => {
    const grid = new THREE.GridHelper(size, divisions, color, color);
    const mat = grid.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = 0.08;
    mat.blending = THREE.AdditiveBlending;
    mat.depthWrite = false;
    return grid;
  }, [size, divisions, color]);

  const gridHelper2 = useMemo(() => {
    const grid = new THREE.GridHelper(size, Math.floor(divisions / 3), color, color);
    const mat = grid.material as THREE.LineBasicMaterial;
    mat.transparent = true;
    mat.opacity = 0.2;
    mat.blending = THREE.AdditiveBlending;
    mat.depthWrite = false;
    return grid;
  }, [size, divisions, color]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime * speed;
    // Scroll the grid forward to create infinite tunnel effect
    groupRef.current.position.z = (time % (size / divisions)) * (size / divisions);
  });

  return (
    <group ref={groupRef} rotation={[Math.PI * 0.08, 0, 0]} position={[0, -1.5, -5]}>
      <primitive object={gridHelper} />
      <primitive object={gridHelper2} />
    </group>
  );
}
