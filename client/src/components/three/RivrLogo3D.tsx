/*
 * RIVR Systems — 3D Logo Component
 * Renders "RIVR." as a 3D wireframe text in the hero section
 * Uses @react-three/drei Text3D with a Google font JSON
 * Falls back to a custom shape-based approach if font loading fails
 */

import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Strategy: Build the RIVR. logo from individual 3D letter shapes
 * using ExtrudeGeometry on custom Shape paths. This avoids font loading
 * issues and gives us full control over the geometry.
 */

function createLetterR(): THREE.Shape {
  const s = new THREE.Shape();
  // Vertical bar
  s.moveTo(0, 0);
  s.lineTo(0.12, 0);
  s.lineTo(0.12, 1);
  s.lineTo(0, 1);
  s.lineTo(0, 0);
  // Top bump (simplified)
  const bump = new THREE.Shape();
  bump.moveTo(0.12, 0.55);
  bump.lineTo(0.45, 0.55);
  bump.quadraticCurveTo(0.58, 0.55, 0.58, 0.775);
  bump.quadraticCurveTo(0.58, 1, 0.45, 1);
  bump.lineTo(0.12, 1);
  bump.lineTo(0.12, 0.88);
  bump.lineTo(0.4, 0.88);
  bump.quadraticCurveTo(0.46, 0.88, 0.46, 0.775);
  bump.quadraticCurveTo(0.46, 0.67, 0.4, 0.67);
  bump.lineTo(0.12, 0.67);
  bump.lineTo(0.12, 0.55);
  // Leg
  const leg = new THREE.Shape();
  leg.moveTo(0.3, 0);
  leg.lineTo(0.55, 0);
  leg.lineTo(0.35, 0.55);
  leg.lineTo(0.2, 0.55);
  leg.lineTo(0.3, 0);
  return s;
}

function createLetterI(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(0.12, 0);
  s.lineTo(0.12, 1);
  s.lineTo(0, 1);
  s.lineTo(0, 0);
  return s;
}

function createLetterV(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 1);
  s.lineTo(0.14, 1);
  s.lineTo(0.3, 0.12);
  s.lineTo(0.46, 1);
  s.lineTo(0.6, 1);
  s.lineTo(0.36, 0);
  s.lineTo(0.24, 0);
  s.lineTo(0, 1);
  return s;
}

function createDot(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(0.12, 0);
  s.lineTo(0.12, 0.14);
  s.lineTo(0, 0.14);
  s.lineTo(0, 0);
  return s;
}

interface RivrLogo3DProps {
  color?: string;
  position?: [number, number, number];
  scale?: number;
  rotationSpeed?: number;
}

export default function RivrLogo3D({
  color = "#4F46E5",
  position = [0, 0, 0],
  scale = 1,
  rotationSpeed = 0.3,
}: RivrLogo3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  const extrudeSettings = useMemo(() => ({
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.01,
    bevelSegments: 2,
  }), []);

  const letters = useMemo(() => {
    // Build each letter shape and position
    const rShape1 = createLetterR();
    const iShape = createLetterI();
    const vShape = createLetterV();
    const rShape2 = createLetterR();
    const dotShape = createDot();

    // R bump and leg as separate geometries
    const rBump = new THREE.Shape();
    rBump.moveTo(0.12, 0.55);
    rBump.lineTo(0.45, 0.55);
    rBump.quadraticCurveTo(0.58, 0.55, 0.58, 0.775);
    rBump.quadraticCurveTo(0.58, 1, 0.45, 1);
    rBump.lineTo(0.12, 1);
    rBump.lineTo(0.12, 0.88);
    rBump.lineTo(0.4, 0.88);
    rBump.quadraticCurveTo(0.46, 0.88, 0.46, 0.775);
    rBump.quadraticCurveTo(0.46, 0.67, 0.4, 0.67);
    rBump.lineTo(0.12, 0.67);
    rBump.lineTo(0.12, 0.55);

    const rLeg = new THREE.Shape();
    rLeg.moveTo(0.3, 0);
    rLeg.lineTo(0.55, 0);
    rLeg.lineTo(0.35, 0.55);
    rLeg.lineTo(0.2, 0.55);
    rLeg.lineTo(0.3, 0);

    return [
      // First R (3 parts)
      { shape: rShape1, x: 0 },
      { shape: rBump, x: 0 },
      { shape: rLeg, x: 0 },
      // I
      { shape: iShape, x: 0.7 },
      // V
      { shape: vShape, x: 0.95 },
      // Second R (3 parts)
      { shape: rShape2, x: 1.65 },
      { shape: rBump, x: 1.65 },
      { shape: rLeg, x: 1.65 },
      // Dot
      { shape: dotShape, x: 2.35 },
    ];
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * rotationSpeed) * 0.35;
    groupRef.current.rotation.x = Math.sin(t * rotationSpeed * 0.7) * 0.08;
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.08 + position[1];
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Center the logo */}
      <group position={[-1.2, -0.5, 0]}>
        {letters.map((letter, i) => (
          <mesh key={i} position={[letter.x, 0, 0]}>
            <extrudeGeometry args={[letter.shape, extrudeSettings]} />
            <meshBasicMaterial color={color} wireframe transparent opacity={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
