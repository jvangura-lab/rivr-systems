/*
 * RIVR Systems — Services Page
 * Design: "Signal" — Precision Noir Minimalism
 * Detailed service offerings with 3D accents and scroll animations
 */

import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import FluidMesh from "@/components/three/FluidMesh";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight, Check } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Web Design",
    tagline: "Interfaces that feel inevitable.",
    desc: "We design digital experiences that are as functional as they are beautiful. Every layout, every interaction, every micro-animation is considered from the perspective of your user — and your business goals.",
    deliverables: [
      "UX Research & Strategy",
      "Wireframing & Prototyping",
      "Visual Design System",
      "Responsive UI Design",
      "Interaction Design",
      "Design Handoff",
    ],
    accent: "#4DFFBF",
  },
  {
    num: "02",
    title: "Development",
    tagline: "Code that performs at every level.",
    desc: "We build with modern frameworks and obsess over performance. Fast load times, clean architecture, and scalable codebases that your team can actually maintain. We don't just ship — we engineer.",
    deliverables: [
      "React / Next.js Development",
      "Three.js & WebGL",
      "API Integration",
      "Performance Optimization",
      "CMS Integration",
      "Deployment & DevOps",
    ],
    accent: "#4DFFBF",
  },
  {
    num: "03",
    title: "Branding",
    tagline: "Identity that communicates before you speak.",
    desc: "A brand is more than a logo. It's the sum of every impression you make. We build cohesive identity systems — from mark to motion — that give your brand a consistent, memorable presence across every touchpoint.",
    deliverables: [
      "Brand Strategy",
      "Logo & Mark Design",
      "Color & Typography Systems",
      "Brand Guidelines",
      "Marketing Collateral",
      "Brand Voice & Messaging",
    ],
    accent: "#4DFFBF",
  },
  {
    num: "04",
    title: "Motion & 3D",
    tagline: "Experiences that breathe.",
    desc: "Static is forgettable. We use animation and spatial design to create experiences that feel alive — particle systems, fluid meshes, scroll-driven storytelling, and cinematic transitions that make your brand unforgettable.",
    deliverables: [
      "Three.js / WebGL Scenes",
      "GSAP Animations",
      "Scroll-Driven Storytelling",
      "Lottie Animations",
      "Video Production",
      "Interactive 3D Models",
    ],
    accent: "#4DFFBF",
  },
];

const process = [
  { step: "01", label: "Discovery" },
  { step: "02", label: "Strategy" },
  { step: "03", label: "Design" },
  { step: "04", label: "Build" },
  { step: "05", label: "Launch" },
];

export default function Services() {
  useScrollReveal();
  useRevealOnMount(300);

  return (
    <div className="relative pt-20" style={{ background: "#030305" }}>
      {/* ─── PAGE HERO ─── */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <FluidMesh wireframe={true} width={10} height={7} segments={50} amplitude={0.2} />
            <ParticleField count={800} size={0.01} mouseInfluence={0.1} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 0%, #030305 80%)",
          }}
        />

        <div className="container relative z-10 py-20">
          <div className="rivr-label mb-6 fade-up flex items-center gap-3">
            <span className="glow-rule" style={{ width: "30px" }} />
            Services
          </div>
          <h1
            className="rivr-display mb-8 fade-up"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", lineHeight: "0.95", transitionDelay: "0.1s" }}
          >
            <span style={{ color: "#F0F2F8" }}>Full-spectrum</span>
            <br />
            <span className="gradient-text">digital craft.</span>
          </h1>
          <p
            className="rivr-body text-lg max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            From brand identity to live 3D experiences — everything under one roof,
            executed by specialists who care about the outcome.
          </p>
        </div>
      </section>

      {/* ─── PROCESS STRIP ─── */}
      <section
        className="relative z-10 py-8"
        style={{
          background: "rgba(14,14,26,0.8)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between overflow-x-auto gap-4">
            {process.map((p, i) => (
              <div key={i} className="flex items-center gap-4 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <span className="rivr-label" style={{ fontSize: "0.6rem", color: "rgba(77,255,191,0.4)" }}>
                    {p.step}
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      color: "rgba(240,242,248,0.5)",
                    }}
                  >
                    {p.label}
                  </span>
                </div>
                {i < process.length - 1 && (
                  <div className="w-8 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICE DETAILS ─── */}
      <section className="relative z-10 py-24" style={{ background: "#030305" }}>
        <div className="container">
          <div className="space-y-0">
            {services.map((service, i) => (
              <div
                key={i}
                className="group fade-up"
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                  padding: "4rem 0",
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                  {/* Number + title */}
                  <div className="lg:col-span-4">
                    <span
                      className="rivr-label mb-4 block"
                      style={{ fontSize: "0.65rem", color: "rgba(77,255,191,0.4)" }}
                    >
                      {service.num}
                    </span>
                    <h2
                      className="rivr-heading mb-3 transition-colors duration-300 group-hover:text-[#4DFFBF]"
                      style={{
                        fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                        color: "#F0F2F8",
                      }}
                    >
                      {service.title}
                    </h2>
                    <p
                      className="rivr-label"
                      style={{ fontSize: "0.7rem", color: "rgba(77,255,191,0.6)" }}
                    >
                      {service.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-4">
                    <p className="rivr-body">{service.desc}</p>
                  </div>

                  {/* Deliverables */}
                  <div className="lg:col-span-4">
                    <p className="rivr-label mb-4" style={{ fontSize: "0.6rem", color: "rgba(240,242,248,0.3)" }}>
                      Deliverables
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, j) => (
                        <li key={j} className="flex items-center gap-3">
                          <Check size={12} style={{ color: "#4DFFBF", flexShrink: 0 }} />
                          <span
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: "0.875rem",
                              color: "rgba(240,242,248,0.6)",
                            }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />
          </div>
        </div>
      </section>

      {/* ─── 3D ACCENT SECTION ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#080810" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 5], fov: 55 }}
            gl={{ antialias: false, alpha: true }}
            style={{ background: "transparent" }}
          >
            <FloatingOrb radius={2} position={[3, 0, -2]} speed={0.2} amplitude={0.18} />
            <FloatingOrb radius={0.8} position={[-3, 1, -1]} speed={0.4} amplitude={0.15} color="#ffffff" />
            <ParticleField count={600} size={0.01} mouseInfluence={0.3} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 0%, #080810 75%)",
          }}
        />

        <div className="container relative z-10 text-center">
          <div className="rivr-label mb-6 fade-up flex items-center justify-center gap-3">
            <span className="glow-rule" style={{ width: "30px" }} />
            Not sure where to start?
            <span className="glow-rule" style={{ width: "30px" }} />
          </div>
          <h2
            className="rivr-heading mb-6 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", transitionDelay: "0.1s" }}
          >
            Let's figure it out together.
          </h2>
          <p
            className="rivr-body max-w-md mx-auto mb-10 fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            We'll listen to what you're trying to achieve and recommend the right approach —
            no pressure, no pitch.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 fade-up" style={{ transitionDelay: "0.3s" }}>
            <Link href="/contact">
              <button className="rivr-btn-primary">
                Start a Conversation
                <ArrowRight size={14} />
              </button>
            </Link>
            <Link href="/pricing">
              <button className="rivr-btn-ghost">
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
