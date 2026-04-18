/*
 * RIVR Systems — Soft Glow Particles v2
 * Ambient floating glow circles that pulse and drift gently.
 * Uses a canvas-generated circular texture for smooth round particles.
 */

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SoftGlowProps {
  count?: number;
  color?: string;
  size?: number;
  spread?: number;
  speed?: number;
  position?: [number, number, number];
}

/* Generate a soft circular glow texture */
function createGlowTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const center = 32;
  const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.3, "rgba(255,255,255,0.6)");
  gradient.addColorStop(0.7, "rgba(255,255,255,0.15)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function SoftGlow({
  count = 30,
  color = "#4F46E5",
  size = 0.08,
  spread = 3,
  speed = 0.2,
  position = [0, 0, 0],
}: SoftGlowProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.4;
      ph[i] = Math.random() * Math.PI * 2;
    }

    return [pos, ph];
  }, [count, spread]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions.slice(), 3));
    return geo;
  }, [positions]);

  const glowTexture = useMemo(() => createGlowTexture(), []);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size,
      map: glowTexture,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });
  }, [color, size, glowTexture]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime * speed;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const phase = phases[i];

      // Gentle floating motion
      arr[ix] += Math.sin(time + phase) * 0.001;
      arr[ix + 1] += Math.cos(time * 0.7 + phase * 1.3) * 0.0008;
      arr[ix + 2] += Math.sin(time * 0.5 + phase * 0.7) * 0.0004;

      // Wrap around
      if (arr[ix] > spread) arr[ix] = -spread;
      if (arr[ix] < -spread) arr[ix] = spread;
      if (arr[ix + 1] > spread * 0.5) arr[ix + 1] = -spread * 0.5;
      if (arr[ix + 1] < -spread * 0.5) arr[ix + 1] = spread * 0.5;
    }

    posAttr.needsUpdate = true;

    // Pulse opacity gently
    material.opacity = 0.35 + Math.sin(time * 0.6) * 0.15;
  });

  return (
    <points ref={pointsRef} geometry={geometry} material={material} position={position} />
  );
}
