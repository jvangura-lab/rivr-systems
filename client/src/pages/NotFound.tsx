/*
 * RIVR Systems — 404 Not Found Page
 * Design: "Signal" — Precision Noir Minimalism
 */

import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#030305" }}
    >
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 4], fov: 60 }}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          dpr={Math.min(window.devicePixelRatio, 1.5)}
          style={{ background: "transparent" }}
        >
          <ParticleField count={300} size={0.012} mouseInfluence={0.3} />
          <FloatingOrb radius={1.5} detail={2} position={[0, 0, -2]} speed={0.3} amplitude={0.15} />
        </Canvas>
      </div>
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 0%, #030305 80%)",
        }}
      />

      <div className="container relative z-10 text-center">
        <span
          className="rivr-display block mb-4"
          style={{
            fontSize: "clamp(8rem, 20vw, 20rem)",
            color: "rgba(255,255,255,0.04)",
            lineHeight: 1,
          }}
        >
          404
        </span>
        <div className="rivr-label mb-4 flex items-center justify-center gap-3">
          <span className="glow-rule" style={{ width: "30px" }} />
          Page Not Found
          <span className="glow-rule" style={{ width: "30px" }} />
        </div>
        <h1
          className="rivr-heading mb-6"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", color: "#F0F2F8" }}
        >
          This page doesn't exist.
          <br />
          <span className="rivr-accent">But your project can.</span>
        </h1>
        <p className="rivr-body mb-10 max-w-md mx-auto">
          You've wandered into the void. Let's get you back to something real.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/">
            <button className="rivr-btn-primary">
              Back to Home
              <ArrowRight size={14} />
            </button>
          </Link>
          <Link href="/contact">
            <button className="rivr-btn-ghost">
              Start a Project
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
