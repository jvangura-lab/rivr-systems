/*
 * RIVR Systems — 3D Logo Component
 * Renders "RIVR." as a solid 3D extruded logo with professional lighting
 * Glossy purple material with specular highlights and depth
 */

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ── Letter shape builders ── */

function createLetterR(): THREE.Shape[] {
  // Vertical stem
  const stem = new THREE.Shape();
  stem.moveTo(0, 0);
  stem.lineTo(0.14, 0);
  stem.lineTo(0.14, 1);
  stem.lineTo(0, 1);
  stem.lineTo(0, 0);

  // Bowl (top curve)
  const bowl = new THREE.Shape();
  bowl.moveTo(0.14, 0.52);
  bowl.lineTo(0.42, 0.52);
  bowl.quadraticCurveTo(0.6, 0.52, 0.6, 0.76);
  bowl.quadraticCurveTo(0.6, 1, 0.42, 1);
  bowl.lineTo(0.14, 1);
  bowl.lineTo(0.14, 0.86);
  bowl.lineTo(0.38, 0.86);
  bowl.quadraticCurveTo(0.46, 0.86, 0.46, 0.76);
  bowl.quadraticCurveTo(0.46, 0.66, 0.38, 0.66);
  bowl.lineTo(0.14, 0.66);
  bowl.lineTo(0.14, 0.52);

  // Diagonal leg
  const leg = new THREE.Shape();
  leg.moveTo(0.28, 0);
  leg.lineTo(0.56, 0);
  leg.lineTo(0.38, 0.52);
  leg.lineTo(0.22, 0.52);
  leg.lineTo(0.28, 0);

  return [stem, bowl, leg];
}

function createLetterI(): THREE.Shape[] {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(0.14, 0);
  s.lineTo(0.14, 1);
  s.lineTo(0, 1);
  s.lineTo(0, 0);
  return [s];
}

function createLetterV(): THREE.Shape[] {
  const s = new THREE.Shape();
  s.moveTo(0, 1);
  s.lineTo(0.16, 1);
  s.lineTo(0.32, 0.14);
  s.lineTo(0.48, 1);
  s.lineTo(0.64, 1);
  s.lineTo(0.39, 0);
  s.lineTo(0.25, 0);
  s.lineTo(0, 1);
  return [s];
}

function createDot(): THREE.Shape[] {
  // Circular dot for the period
  const s = new THREE.Shape();
  const r = 0.07;
  const cx = 0.07;
  const cy = 0.07;
  const segs = 16;
  for (let i = 0; i <= segs; i++) {
    const angle = (i / segs) * Math.PI * 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  return [s];
}

/* ── Props ── */

interface RivrLogo3DProps {
  color?: string;
  position?: [number, number, number];
  scale?: number;
  rotationSpeed?: number;
}

/* ── Component ── */

export default function RivrLogo3D({
  color = "#4F46E5",
  position = [0, 0, 0],
  scale = 1,
  rotationSpeed = 0.3,
}: RivrLogo3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 12,
    }),
    []
  );

  const letters = useMemo(() => {
    const r1 = createLetterR();
    const i = createLetterI();
    const v = createLetterV();
    const r2 = createLetterR();
    const dot = createDot();

    type LetterPart = { shape: THREE.Shape; x: number };
    const parts: LetterPart[] = [];

    // R1
    r1.forEach((s) => parts.push({ shape: s, x: 0 }));
    // I
    i.forEach((s) => parts.push({ shape: s, x: 0.72 }));
    // V
    v.forEach((s) => parts.push({ shape: s, x: 0.98 }));
    // R2
    r2.forEach((s) => parts.push({ shape: s, x: 1.72 }));
    // Dot
    dot.forEach((s) => parts.push({ shape: s, x: 2.42 }));

    return parts;
  }, []);

  // Solid material with glossy specular highlights
  const material = useMemo(() => {
    return new THREE.MeshPhongMaterial({
      color: new THREE.Color(color),
      specular: new THREE.Color("#FFFFFF"),
      shininess: 80,
      emissive: new THREE.Color(color).multiplyScalar(0.15),
      flatShading: false,
      transparent: false,
    });
  }, [color]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Gentle rotation — professional, not frantic
    groupRef.current.rotation.y = Math.sin(t * rotationSpeed) * 0.3;
    groupRef.current.rotation.x = Math.sin(t * rotationSpeed * 0.6) * 0.06;
    // Subtle float
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.06 + position[1];
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Lighting for solid material — key, fill, rim */}
      <directionalLight position={[3, 4, 5]} intensity={1.8} color="#FFFFFF" />
      <directionalLight position={[-2, -1, 3]} intensity={0.6} color="#C7D2FE" />
      <directionalLight position={[0, -3, -2]} intensity={0.4} color="#818CF8" />
      <ambientLight intensity={0.35} />

      {/* Center the logo group */}
      <group position={[-1.25, -0.5, 0]}>
        {letters.map((letter, i) => (
          <mesh key={i} position={[letter.x, 0, 0]} material={material}>
            <extrudeGeometry args={[letter.shape, extrudeSettings]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
