/*
 * RIVR Systems — Home Page
 * Design: "Signal" — Precision Noir Minimalism
 * Cinematic hero with 3D particle field + fluid mesh + wireframe grid
 * Scroll-driven reveals, stats counter, services preview, CTA
 */

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FluidMesh from "@/components/three/FluidMesh";
import WireframeGrid from "@/components/three/WireframeGrid";
import FloatingOrb from "@/components/three/FloatingOrb";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight, ChevronDown } from "lucide-react";

const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention" },
  { value: "12", label: "Industries Served" },
  { value: "4.9★", label: "Average Rating" },
];

const services = [
  {
    num: "01",
    title: "Web Design",
    desc: "Interfaces that feel inevitable — every pixel placed with intention, every interaction considered.",
  },
  {
    num: "02",
    title: "Development",
    desc: "Code that performs. Fast, accessible, and built to scale with your ambitions.",
  },
  {
    num: "03",
    title: "Branding",
    desc: "Identity systems that communicate who you are before you say a word.",
  },
  {
    num: "04",
    title: "Motion & 3D",
    desc: "Experiences that breathe. Animation and spatial design that set you apart.",
  },
];

const clients = [
  "Meridian Capital", "Apex Ventures", "Solaris Health", "Forge Studio",
  "Nexus Labs", "Crest Financial", "Orbit Media", "Pinnacle Group",
];

export default function Home() {
  useScrollReveal();
  useRevealOnMount(400);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTitleVisible(true), 300);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative">
      {/* ─── HERO ─── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: "#030305" }}
      >
        {/* 3D Canvas Background */}
        <div
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <WireframeGrid />
            <FluidMesh wireframe={true} width={8} height={6} segments={60} amplitude={0.25} />
            <ParticleField count={1500} size={0.012} />
            <FloatingOrb radius={1.0} position={[2.5, 0.5, -1]} speed={0.3} amplitude={0.12} />
            <FloatingOrb radius={0.5} position={[-2.8, -0.8, -0.5]} speed={0.5} amplitude={0.2} color="#ffffff" />
          </Canvas>
        </div>

        {/* Gradient overlays */}
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, #030305 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48 z-1 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #030305)",
          }}
        />

        {/* Hero Content */}
        <div className="container relative z-10 pt-32 pb-20">
          <div className="max-w-5xl">
            {/* Label */}
            <div
              className="rivr-label flex items-center gap-3 mb-8 fade-up"
              style={{ transitionDelay: "0.1s" }}
            >
              <span className="glow-rule" style={{ width: "30px" }} />
              High-End Web Agency
              <span
                className="inline-block w-1.5 h-1.5 rounded-full"
                style={{ background: "#4DFFBF", boxShadow: "0 0 6px #4DFFBF" }}
              />
              Est. 2021
            </div>

            {/* Main headline */}
            <h1
              className="rivr-display mb-8 fade-up"
              style={{
                fontSize: "clamp(3.5rem, 9vw, 9rem)",
                lineHeight: "0.92",
                transitionDelay: "0.2s",
                opacity: titleVisible ? undefined : 0,
              }}
            >
              <span style={{ color: "#F0F2F8" }}>Your Website</span>
              <br />
              <span style={{ color: "#F0F2F8" }}>Is Your</span>
              <br />
              <span className="gradient-text">Strongest</span>
              <br />
              <span style={{ color: "#F0F2F8" }}>Argument.</span>
            </h1>

            {/* Subheadline */}
            <p
              className="rivr-body text-lg max-w-xl mb-12 fade-up"
              style={{ transitionDelay: "0.35s" }}
            >
              We build digital experiences that make your competition irrelevant.
              Precision-crafted, performance-obsessed, and built to convert.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap items-center gap-4 fade-up"
              style={{ transitionDelay: "0.45s" }}
            >
              <Link href="/contact">
                <button className="rivr-btn-primary">
                  Start a Project
                  <ArrowRight size={14} />
                </button>
              </Link>
              <Link href="/work">
                <button className="rivr-btn-ghost">
                  View Our Work
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          style={{ opacity: scrollY > 50 ? 0 : 1, transition: "opacity 0.5s" }}
        >
          <span className="rivr-label" style={{ fontSize: "0.6rem" }}>Scroll</span>
          <ChevronDown
            size={16}
            style={{ color: "#4DFFBF", animation: "bounce 2s infinite" }}
          />
        </div>

        {/* Horizontal rule */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px z-10"
          style={{ background: "rgba(255,255,255,0.06)" }}
        />
      </section>

      {/* ─── STATS TICKER ─── */}
      <section
        className="relative z-10 py-6"
        style={{
          background: "rgba(14,14,26,0.6)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center fade-up" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="rivr-counter mb-1">{stat.value}</div>
                <div className="rivr-label" style={{ fontSize: "0.65rem", color: "rgba(240,242,248,0.4)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#030305" }}>
        {/* Ghost number */}
        <span className="rivr-section-num" style={{ top: "-2rem", left: "-2rem" }}>01</span>

        <div className="container">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left: heading */}
            <div className="lg:w-5/12 lg:sticky lg:top-32 self-start">
              <div className="rivr-label mb-6 fade-up">What We Do</div>
              <h2
                className="rivr-heading mb-6 fade-up"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", transitionDelay: "0.1s" }}
              >
                Every discipline,
                <br />
                <span className="rivr-accent">one studio.</span>
              </h2>
              <p className="rivr-body mb-8 fade-up" style={{ transitionDelay: "0.2s" }}>
                We don't outsource. Every project is handled in-house by specialists
                who care about the outcome as much as you do.
              </p>
              <Link href="/services">
                <button className="rivr-btn-ghost fade-up" style={{ transitionDelay: "0.3s" }}>
                  All Services
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>

            {/* Right: service list */}
            <div className="lg:w-7/12 space-y-0">
              {services.map((service, i) => (
                <div
                  key={i}
                  className="group fade-up"
                  style={{
                    transitionDelay: `${i * 0.1}s`,
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                    padding: "2rem 0",
                  }}
                >
                  <div className="flex items-start gap-6">
                    <span
                      className="rivr-label pt-1 flex-shrink-0"
                      style={{ fontSize: "0.65rem", color: "rgba(77,255,191,0.4)" }}
                    >
                      {service.num}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <h3
                          className="rivr-heading text-xl transition-colors duration-300 group-hover:text-[#4DFFBF]"
                          style={{ color: "#F0F2F8" }}
                        >
                          {service.title}
                        </h3>
                        <ArrowRight
                          size={16}
                          className="transition-all duration-300 group-hover:translate-x-1"
                          style={{ color: "rgba(77,255,191,0)", transition: "color 0.3s, transform 0.3s" }}
                        />
                      </div>
                      <p className="rivr-body text-sm">{service.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED WORK TEASER ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#080810" }}>
        <span className="rivr-section-num" style={{ top: "-2rem", right: "-1rem" }}>02</span>

        <div className="container">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div>
              <div className="rivr-label mb-6 fade-up">Selected Work</div>
              <h2
                className="rivr-heading fade-up"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", transitionDelay: "0.1s" }}
              >
                Proof, not promises.
              </h2>
            </div>
            <Link href="/work">
              <button className="rivr-btn-ghost fade-up" style={{ transitionDelay: "0.2s" }}>
                View All Work
                <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          {/* Work grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Meridian Capital",
                category: "Finance / Web Design",
                year: "2024",
                bgFrom: "#0a1628",
              },
              {
                title: "Solaris Health",
                category: "Healthcare / Development",
                year: "2024",
                bgFrom: "#0d1a0d",
              },
              {
                title: "Forge Studio",
                category: "Creative / Branding",
                year: "2023",
                bgFrom: "#1a0d0d",
              },
              {
                title: "Nexus Labs",
                category: "Tech / Motion & 3D",
                year: "2023",
                bgFrom: "#0d0d1a",
              },
            ].map((project, i) => (
              <Link key={i} href="/work">
                <div
                  className="rivr-card group relative overflow-hidden cursor-pointer fade-up"
                  style={{
                    height: "320px",
                    transitionDelay: `${i * 0.1}s`,
                    background: `linear-gradient(135deg, ${project.bgFrom}, #030305)`,
                  }}
                >
                  {/* Mini 3D canvas per card */}
                  <div className="absolute inset-0 opacity-40">
                    <Canvas
                      camera={{ position: [0, 0, 3], fov: 50 }}
                      gl={{ antialias: false, alpha: true }}
                      style={{ background: "transparent" }}
                    >
                      <ParticleField count={300} size={0.02} mouseInfluence={0} />
                    </Canvas>
                  </div>

                  {/* Card content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="rivr-label" style={{ fontSize: "0.6rem" }}>
                        {project.category}
                      </span>
                      <span
                        className="text-xs"
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          color: "rgba(240,242,248,0.3)",
                        }}
                      >
                        {project.year}
                      </span>
                    </div>
                    <div>
                      <h3
                        className="rivr-heading text-2xl mb-2 transition-colors duration-300 group-hover:text-[#4DFFBF]"
                        style={{ color: "#F0F2F8" }}
                      >
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="rivr-label" style={{ fontSize: "0.6rem" }}>View Project</span>
                        <ArrowRight size={12} style={{ color: "#4DFFBF" }} />
                      </div>
                    </div>
                  </div>

                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at bottom left, rgba(77,255,191,0.08) 0%, transparent 70%)",
                    }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLIENTS TICKER ─── */}
      <section
        className="relative z-10 py-10 overflow-hidden"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(8,8,16,0.8)",
        }}
      >
        <div className="container mb-6">
          <p className="rivr-label text-center" style={{ fontSize: "0.6rem", color: "rgba(240,242,248,0.25)" }}>
            Trusted by forward-thinking brands
          </p>
        </div>
        <div className="flex gap-16 overflow-hidden">
          <div
            className="flex gap-16 flex-shrink-0"
            style={{ animation: "ticker 25s linear infinite" }}
          >
            {[...clients, ...clients].map((client, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  color: "rgba(240,242,248,0.2)",
                  whiteSpace: "nowrap",
                  letterSpacing: "0.05em",
                }}
              >
                {client}
              </span>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(6px); }
          }
        `}</style>
      </section>

      {/* ─── CTA SECTION ─── */}
      <section className="relative z-10 py-40 overflow-hidden" style={{ background: "#030305" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: false, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ParticleField count={800} size={0.01} mouseInfluence={0.5} />
            <FloatingOrb radius={1.5} position={[0, 0, -1]} speed={0.2} amplitude={0.2} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, #030305 80%)",
          }}
        />

        <div className="container relative z-10 text-center">
          <div className="rivr-label mb-8 fade-up flex items-center justify-center gap-3">
            <span className="glow-rule" style={{ width: "30px" }} />
            Ready to Begin?
            <span className="glow-rule" style={{ width: "30px" }} />
          </div>
          <h2
            className="rivr-display mb-8 fade-up"
            style={{
              fontSize: "clamp(3rem, 8vw, 7rem)",
              lineHeight: "0.95",
              transitionDelay: "0.1s",
            }}
          >
            <span style={{ color: "#F0F2F8" }}>Let's build</span>
            <br />
            <span className="gradient-text">something</span>
            <br />
            <span style={{ color: "#F0F2F8" }}>remarkable.</span>
          </h2>
          <p
            className="rivr-body text-lg max-w-md mx-auto mb-12 fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            Tell us about your project. We'll tell you how we'd approach it.
          </p>
          <div
            className="flex flex-wrap items-center justify-center gap-4 fade-up"
            style={{ transitionDelay: "0.3s" }}
          >
            <Link href="/contact">
              <button className="rivr-btn-primary">
                Start a Project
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
