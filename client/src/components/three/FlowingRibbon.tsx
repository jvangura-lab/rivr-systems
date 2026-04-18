/*
 * RIVR Systems — Flowing Ribbon 3D Component v2
 * Smooth, wide ribbon tubes that flow and morph organically.
 * Uses TubeGeometry for real width + MeshBasicMaterial for glow on light bg.
 */

import { useRef, useMemo, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FlowingRibbonProps {
  strands?: number;
  color?: string;
  speed?: number;
  spread?: number;
  opacity?: number;
  position?: [number, number, number];
  tubeRadius?: number;
}

/* Helper: build a smooth CatmullRom curve from control points */
function buildCurve(
  points: THREE.Vector3[],
): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
}

export default function FlowingRibbon({
  strands = 5,
  color = "#4F46E5",
  speed = 0.3,
  spread = 2.5,
  opacity = 0.35,
  position = [0, 0, 0],
  tubeRadius = 0.018,
}: FlowingRibbonProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<THREE.Mesh[]>([]);

  // Strand configuration — deterministic per strand
  const strandConfigs = useMemo(() => {
    const configs = [];
    for (let s = 0; s < strands; s++) {
      const t = strands > 1 ? s / (strands - 1) : 0.5;
      configs.push({
        yBase: (t - 0.5) * spread,
        phaseA: s * 1.47 + 0.3,
        phaseB: s * 0.83 + 1.1,
        phaseC: s * 2.19 + 0.7,
        amplitude: 0.5 + t * 0.6,
        speedMult: 0.75 + t * 0.5,
        radius: tubeRadius * (0.7 + t * 0.6),
        strandOpacity: opacity * (0.4 + t * 0.6),
      });
    }
    return configs;
  }, [strands, spread, opacity, tubeRadius]);

  // Create initial geometries and materials
  const strandData = useMemo(() => {
    return strandConfigs.map((cfg) => {
      // Create initial curve
      const pts: THREE.Vector3[] = [];
      const numPts = 24;
      for (let i = 0; i < numPts; i++) {
        const frac = i / (numPts - 1);
        const x = (frac - 0.5) * 10;
        pts.push(new THREE.Vector3(x, cfg.yBase, 0));
      }
      const curve = buildCurve(pts);
      const geometry = new THREE.TubeGeometry(curve, 64, cfg.radius, 8, false);

      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: cfg.strandOpacity,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      return { geometry, material, curve, pts };
    });
  }, [strandConfigs, color]);

  // Animate curve control points and rebuild tube geometry each frame
  useFrame((state) => {
    const time = state.clock.elapsedTime * speed;

    strandConfigs.forEach((cfg, s) => {
      const mesh = meshRefs.current[s];
      if (!mesh) return;

      const data = strandData[s];
      const numPts = data.pts.length;
      const t = time * cfg.speedMult;

      // Update control points
      for (let i = 0; i < numPts; i++) {
        const frac = i / (numPts - 1);
        const x = (frac - 0.5) * 10;

        const y =
          cfg.yBase +
          Math.sin(x * 0.5 + t + cfg.phaseA) * cfg.amplitude * 0.55 +
          Math.sin(x * 0.25 + t * 0.65 + cfg.phaseB) * cfg.amplitude * 0.35 +
          Math.cos(x * 0.12 + t * 1.1 + cfg.phaseC) * cfg.amplitude * 0.2;

        const z =
          Math.sin(x * 0.35 + t * 0.45 + cfg.phaseC) * 0.4 +
          Math.cos(x * 0.18 + t * 0.3 + cfg.phaseA) * 0.2;

        data.pts[i].set(x, y, z);
      }

      // Rebuild curve and geometry
      const newCurve = buildCurve(data.pts);
      const newGeo = new THREE.TubeGeometry(newCurve, 64, cfg.radius, 8, false);

      // Dispose old geometry and swap
      mesh.geometry.dispose();
      mesh.geometry = newGeo;
    });

    // Gentle group breathing
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(time * 0.12) * 0.015;
      groupRef.current.rotation.x = Math.sin(time * 0.08) * 0.008;
    }
  });

  const setRef = useCallback(
    (index: number) => (el: THREE.Mesh | null) => {
      if (el) meshRefs.current[index] = el;
    },
    [],
  );

  return (
    <group ref={groupRef} position={position}>
      {strandData.map((data, i) => (
        <mesh
          key={i}
          ref={setRef(i)}
          geometry={data.geometry}
          material={data.material}
        />
      ))}
    </group>
  );
}
