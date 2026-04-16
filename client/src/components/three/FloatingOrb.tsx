/*
 * RIVR Systems — Floating Orb / Morphing Sphere 3D Component v2
 * Performance: default detail lowered to 2, no computeVertexNormals
 */

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingOrbProps {
  radius?: number;
  detail?: number;
  color?: string;
  position?: [number, number, number];
  speed?: number;
  amplitude?: number;
}

export default function FloatingOrb({
  radius = 1.2,
  detail = 2,
  color = "#4DFFBF",
  position = [0, 0, 0],
  speed = 0.4,
  amplitude = 0.15,
}: FloatingOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const originalPositions = useRef<Float32Array | null>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(radius, detail);
    originalPositions.current = geo.attributes.position.array.slice() as Float32Array;
    return geo;
  }, [radius, detail]);

  const material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      wireframe: true,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [color]);

  const innerMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.03,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [color]);

  useFrame((state) => {
    if (!meshRef.current || !originalPositions.current) return;
    const time = state.clock.elapsedTime * speed;
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    const orig = originalPositions.current;
    const vertCount = arr.length / 3;

    for (let i = 0; i < vertCount; i++) {
      const i3 = i * 3;
      const ox = orig[i3];
      const oy = orig[i3 + 1];
      const oz = orig[i3 + 2];

      const noise =
        Math.sin(ox * 3 + time) * Math.cos(oy * 2 + time * 0.7) * amplitude +
        Math.sin(oz * 2.5 + time * 1.3) * amplitude * 0.5;

      const len = Math.sqrt(ox * ox + oy * oy + oz * oz);
      const scale = (len + noise) / len;

      arr[i3] = ox * scale;
      arr[i3 + 1] = oy * scale;
      arr[i3 + 2] = oz * scale;
    }

    posAttr.needsUpdate = true;
    meshRef.current.rotation.y = time * 0.15;
    meshRef.current.rotation.x = time * 0.08;
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1;
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} geometry={geometry} material={material} />
      <mesh geometry={geometry} material={innerMaterial} scale={0.98} />
    </group>
  );
}
