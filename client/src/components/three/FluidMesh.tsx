/*
 * RIVR Systems — Fluid Mesh 3D Component
 * Design: "Signal" — Precision Noir Minimalism
 * Liquid metal animated surface that morphs and breathes
 */

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FluidMeshProps {
  width?: number;
  height?: number;
  segments?: number;
  amplitude?: number;
  speed?: number;
  color?: string;
  wireframe?: boolean;
}

export default function FluidMesh({
  width = 6,
  height = 4,
  segments = 80,
  amplitude = 0.3,
  speed = 0.5,
  color = "#4DFFBF",
  wireframe = false,
}: FluidMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(width, height, segments, segments);
  }, [width, height, segments]);

  const material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      wireframe,
      transparent: true,
      opacity: wireframe ? 0.12 : 0.08,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [color, wireframe]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * speed;
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < arr.length / 3; i++) {
      const x = arr[i * 3];
      const y = arr[i * 3 + 1];

      // Layered sine waves for organic fluid motion
      arr[i * 3 + 2] =
        Math.sin(x * 1.5 + time) * amplitude * 0.5 +
        Math.sin(y * 1.2 + time * 0.8) * amplitude * 0.4 +
        Math.sin((x + y) * 0.8 + time * 1.2) * amplitude * 0.3 +
        Math.cos(x * 0.5 - y * 0.7 + time * 0.6) * amplitude * 0.2;
    }

    posAttr.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      rotation={[-Math.PI * 0.1, 0, 0]}
    />
  );
}
