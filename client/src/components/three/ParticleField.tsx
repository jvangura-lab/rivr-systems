/*
 * RIVR Systems — Particle Field 3D Component v2
 * Performance: Simplified per-frame math, removed sqrt in hot loop,
 * reduced mouse influence computation, no vertex normal recalc
 */

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count?: number;
  mouseInfluence?: number;
  color?: string;
  size?: number;
}

export default function ParticleField({
  count = 2000,
  mouseInfluence = 0.3,
  color = "#4DFFBF",
  size = 0.015,
}: ParticleFieldProps) {
  const meshRef = useRef<THREE.Points>(null);
  const { mouse, viewport } = useThree();

  const [positions, velocities, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const ph = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const spread = 3;
      pos[i * 3] = (Math.random() - 0.5) * spread * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5;

      vel[i * 3] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.001;
      vel[i * 3 + 2] = 0;

      ph[i] = Math.random() * Math.PI * 2;
    }

    return [pos, vel, ph];
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions.slice(), 3));
    return geo;
  }, [positions]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [color, size]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    const mx = mouse.x * viewport.width * 0.5 * mouseInfluence;
    const my = mouse.y * viewport.height * 0.5 * mouseInfluence;
    const mouseDistSq = 1.5 * 1.5; // squared threshold

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const iy = ix + 1;
      const iz = ix + 2;
      const phase = phases[i];

      // Flow animation — continuous sine-based drift
      arr[ix] += velocities[ix] + Math.sin(time * 0.3 + phase) * 0.001;
      arr[iy] += velocities[iy] + Math.cos(time * 0.2 + phase * 1.3) * 0.0008;
      arr[iz] += Math.sin(time * 0.15 + phase * 0.7) * 0.0005;

      // Mouse influence (squared distance, no sqrt)
      const dx = arr[ix] - mx;
      const dy = arr[iy] - my;
      const dSq = dx * dx + dy * dy;
      if (dSq < mouseDistSq) {
        arr[ix] += dx * 0.002;
        arr[iy] += dy * 0.002;
      }

      // Wrap around bounds
      if (arr[ix] > 3.5) arr[ix] = -3.5;
      else if (arr[ix] < -3.5) arr[ix] = 3.5;
      if (arr[iy] > 2.5) arr[iy] = -2.5;
      else if (arr[iy] < -2.5) arr[iy] = 2.5;
      if (arr[iz] > 1.5) arr[iz] = -1.5;
      else if (arr[iz] < -1.5) arr[iz] = 1.5;
    }

    posAttr.needsUpdate = true;
    meshRef.current.rotation.y = time * 0.02;
  });

  return <points ref={meshRef} geometry={geometry} material={material} />;
}
