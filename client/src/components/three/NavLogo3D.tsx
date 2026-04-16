/*
 * RIVR Systems — Navbar 3D Logo
 * Small inline Canvas that renders "RIVR." as a solid 3D element
 * Gentle Y-axis rotation for a premium, alive feel
 */

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ── Letter shape builders (same geometry as RivrLogo3D) ── */

function letterR(): THREE.Shape[] {
  const stem = new THREE.Shape();
  stem.moveTo(0, 0); stem.lineTo(0.14, 0); stem.lineTo(0.14, 1); stem.lineTo(0, 1); stem.closePath();

  const bowl = new THREE.Shape();
  bowl.moveTo(0.14, 0.52); bowl.lineTo(0.42, 0.52);
  bowl.quadraticCurveTo(0.6, 0.52, 0.6, 0.76);
  bowl.quadraticCurveTo(0.6, 1, 0.42, 1);
  bowl.lineTo(0.14, 1); bowl.lineTo(0.14, 0.86); bowl.lineTo(0.38, 0.86);
  bowl.quadraticCurveTo(0.46, 0.86, 0.46, 0.76);
  bowl.quadraticCurveTo(0.46, 0.66, 0.38, 0.66);
  bowl.lineTo(0.14, 0.66); bowl.closePath();

  const leg = new THREE.Shape();
  leg.moveTo(0.28, 0); leg.lineTo(0.56, 0); leg.lineTo(0.38, 0.52); leg.lineTo(0.22, 0.52); leg.closePath();

  return [stem, bowl, leg];
}

function letterI(): THREE.Shape[] {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(0.14, 0); s.lineTo(0.14, 1); s.lineTo(0, 1); s.closePath();
  return [s];
}

function letterV(): THREE.Shape[] {
  const s = new THREE.Shape();
  s.moveTo(0, 1); s.lineTo(0.16, 1); s.lineTo(0.32, 0.14); s.lineTo(0.48, 1);
  s.lineTo(0.64, 1); s.lineTo(0.39, 0); s.lineTo(0.25, 0); s.closePath();
  return [s];
}

function letterDot(): THREE.Shape[] {
  const s = new THREE.Shape();
  const r = 0.07, cx = 0.07, cy = 0.07, segs = 16;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    if (i === 0) s.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    else s.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  return [s];
}

/* ── Inner 3D scene ── */

function LogoMesh() {
  const groupRef = useRef<THREE.Group>(null);

  const extrudeSettings = useMemo(() => ({
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: 10,
  }), []);

  const letters = useMemo(() => {
    type Part = { shape: THREE.Shape; x: number };
    const parts: Part[] = [];
    letterR().forEach(s => parts.push({ shape: s, x: 0 }));
    letterI().forEach(s => parts.push({ shape: s, x: 0.72 }));
    letterV().forEach(s => parts.push({ shape: s, x: 0.98 }));
    letterR().forEach(s => parts.push({ shape: s, x: 1.72 }));
    letterDot().forEach(s => parts.push({ shape: s, x: 2.42 }));
    return parts;
  }, []);

  const material = useMemo(() => new THREE.MeshPhongMaterial({
    color: new THREE.Color("#4F46E5"),
    specular: new THREE.Color("#FFFFFF"),
    shininess: 90,
    emissive: new THREE.Color("#4F46E5").multiplyScalar(0.12),
    flatShading: false,
  }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Gentle continuous Y rotation
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.35;
    // Very subtle X tilt
    groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.04;
  });

  // Total text width is ~2.56 units, center it
  const offsetX = -1.28;
  const offsetY = -0.5;

  return (
    <group ref={groupRef}>
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#FFFFFF" />
      <directionalLight position={[-2, -1, 3]} intensity={0.5} color="#C7D2FE" />
      <ambientLight intensity={0.4} />
      <group position={[offsetX, offsetY, 0]}>
        {letters.map((l, i) => (
          <mesh key={i} position={[l.x, 0, 0]} material={material}>
            <extrudeGeometry args={[l.shape, extrudeSettings]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ── Exported component ── */

interface NavLogo3DProps {
  width?: number;
  height?: number;
}

export default function NavLogo3D({ width = 100, height = 36 }: NavLogo3DProps) {
  return (
    <div style={{ width, height, display: "inline-block" }}>
      <Canvas
        camera={{ position: [0, 0, 2.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <LogoMesh />
      </Canvas>
    </div>
  );
}
