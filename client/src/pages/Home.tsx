/*
 * RIVR Systems — Home Page v2
 * Design: "Signal" Light — White bg, Electric Indigo accent, refined type scale
 * Mobile-first: base styles for 375px, scale up
 * Hero: dark section with 3D canvas; rest of page is white/light
 */

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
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
  "Meridian Capital", "Apex Ventures", "Solaris Health", "Forge Studio",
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

      {/* ─── HERO (dark section) ─── */}
      <section
        ref={heroRef}
        className="rivr-dark-section relative min-h-screen flex flex-col justify-center overflow-hidden"
      >
        {/* 3D Canvas */}
        <div
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.25}px)` }}
        >
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <WireframeGrid color="#4F46E5" opacity={0.18} />
            <ParticleField count={800} size={0.01} color="#4F46E5" />
            <FloatingOrb radius={0.9} position={[2.2, 0.4, -1]} speed={0.3} amplitude={0.12} color="#4F46E5" />
            <FloatingOrb radius={0.45} position={[-2.5, -0.7, -0.5]} speed={0.5} amplitude={0.18} color="#818CF8" />
          </Canvas>
        </div>

        {/* Gradient overlays */}
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, #0F0F14 100%)" }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-40 z-1 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #0F0F14)" }}
        />

        {/* Hero Content */}
        <div className="container relative z-10 pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="rivr-label flex items-center gap-3 mb-6 fade-up" style={{ transitionDelay: "0.1s", color: "#818CF8" }}>
              <span className="glow-rule" style={{ background: "#4F46E5" }} />
              High-End Web Agency
              <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#4F46E5" }} />
              Est. 2021
            </div>

            {/* Headline — refined scale */}
            <h1
              className="rivr-display mb-6 fade-up"
              style={{
                color: "#F0F2F8",
                transitionDelay: "0.2s",
                fontSize: "clamp(2rem, 5vw, 4.5rem)",
                lineHeight: "1.0",
              }}
            >
              Your Website Is<br />
              Your Strongest<br />
              <span style={{ color: "#818CF8" }}>Argument.</span>
            </h1>

            {/* Sub */}
            <p
              className="rivr-body mb-10 fade-up max-w-lg"
              style={{ transitionDelay: "0.35s", color: "rgba(240,242,248,0.65)", fontSize: "1rem" }}
            >
              We build digital experiences that make your competition irrelevant.
              Precision-crafted, performance-obsessed, built to convert.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 fade-up" style={{ transitionDelay: "0.45s" }}>
              <Link href="/contact">
                <button className="rivr-btn-primary">
                  Start a Project <ArrowRight size={14} />
                </button>
              </Link>
              <Link href="/work">
                <button className="rivr-btn-ghost-light">
                  View Our Work
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          style={{ opacity: scrollY > 60 ? 0 : 1, transition: "opacity 0.5s" }}
        >
          <span className="rivr-label" style={{ fontSize: "0.58rem", color: "rgba(240,242,248,0.4)" }}>Scroll</span>
          <ChevronDown size={14} style={{ color: "#4F46E5", animation: "bounce 2s infinite" }} />
        </div>
      </section>

      {/* ─── STATS BAR (white) ─── */}
      <section className="py-8 border-b" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="rivr-counter mb-1">{stat.value}</div>
                <div className="rivr-label" style={{ fontSize: "0.62rem", color: "#9CA3AF" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW (white) ─── */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left: heading */}
            <div className="lg:w-5/12 lg:sticky lg:top-28 self-start">
              <div className="rivr-label mb-4 fade-up">What We Do</div>
              <h2 className="rivr-heading mb-4 fade-up" style={{ transitionDelay: "0.1s" }}>
                Every discipline,<br />
                <span className="rivr-accent">one studio.</span>
              </h2>
              <p className="rivr-body mb-6 fade-up" style={{ transitionDelay: "0.2s" }}>
                We don't outsource. Every project is handled in-house by specialists
                who care about the outcome as much as you do.
              </p>
              <Link href="/services">
                <button className="rivr-btn-ghost fade-up" style={{ transitionDelay: "0.3s" }}>
                  All Services <ArrowRight size={14} />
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
                    transitionDelay: `${i * 0.08}s`,
                    borderTop: "1px solid rgba(0,0,0,0.08)",
                    padding: "1.5rem 0",
                  }}
                >
                  <div className="flex items-start gap-5">
                    <span className="rivr-label pt-1 flex-shrink-0" style={{ color: "rgba(79,70,229,0.4)" }}>
                      {service.num}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3
                          className="font-semibold transition-colors duration-300 group-hover:text-[#4F46E5]"
                          style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.05rem", color: "#111118" }}
                        >
                          {service.title}
                        </h3>
                        <ArrowRight
                          size={15}
                          className="transition-all duration-300 group-hover:translate-x-1"
                          style={{ color: "#9CA3AF" }}
                        />
                      </div>
                      <p className="rivr-body" style={{ fontSize: "0.9rem" }}>{service.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CLIENT MARQUEE (light gray) ─── */}
      <section
        className="py-6 overflow-hidden"
        style={{ background: "#F8F9FA", borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}
      >
        <div className="flex items-center gap-2 mb-2 container">
          <span className="rivr-label" style={{ color: "#9CA3AF" }}>Trusted by</span>
        </div>
        <div
          className="flex gap-12 items-center"
          style={{
            animation: "marquee 30s linear infinite",
            whiteSpace: "nowrap",
            width: "max-content",
          }}
        >
          {[...clients, ...clients].map((client, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 600,
                fontSize: "0.85rem",
                letterSpacing: "0.05em",
                color: "#9CA3AF",
                textTransform: "uppercase",
              }}
            >
              {client}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ─── WORK PREVIEW (white) ─── */}
      <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="rivr-label mb-3 fade-up">Selected Work</div>
              <h2 className="rivr-heading fade-up" style={{ transitionDelay: "0.1s" }}>
                Work that<br />speaks first.
              </h2>
            </div>
            <Link href="/work">
              <button className="rivr-btn-ghost fade-up self-start md:self-auto" style={{ transitionDelay: "0.2s" }}>
                View All Work <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          {/* Work grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {[
              { title: "Meridian Capital", cat: "Web Design / Development", year: "2024", metric: "+340% qualified leads", bg: "#1a1a2e" },
              { title: "Nexus Labs", cat: "Motion & 3D / Development", year: "2023", metric: "4.8★ client rating", bg: "#0d1117" },
              { title: "Forge Studio", cat: "Branding / Web Design", year: "2023", metric: "Full brand system", bg: "#1c1c1c" },
              { title: "Solaris Health", cat: "Development / Web Design", year: "2024", metric: "2.1s load time", bg: "#0a1628" },
            ].map((project, i) => (
              <div
                key={i}
                className="group relative overflow-hidden fade-up"
                style={{
                  transitionDelay: `${i * 0.08}s`,
                  borderRadius: "4px",
                  border: "1px solid rgba(0,0,0,0.08)",
                  cursor: "pointer",
                }}
              >
                {/* Visual */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    height: i === 0 || i === 3 ? "280px" : "220px",
                    background: project.bg,
                  }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ opacity: 0.15 }}
                  >
                    <div style={{
                      width: "60%", height: "60%",
                      border: "1px solid rgba(79,70,229,0.4)",
                      borderRadius: "2px",
                      background: "linear-gradient(135deg, rgba(79,70,229,0.1), transparent)",
                    }} />
                  </div>
                  <div
                    className="absolute inset-0 flex items-end p-5"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }}
                  >
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "0.7rem",
                        color: "#818CF8",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {project.metric}
                    </span>
                  </div>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "rgba(79,70,229,0.08)" }}
                  />
                </div>

                {/* Info */}
                <div className="p-5" style={{ background: "#FFFFFF" }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="rivr-label mb-1" style={{ color: "#9CA3AF", fontSize: "0.6rem" }}>
                        {project.cat} · {project.year}
                      </div>
                      <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#111118" }}>
                        {project.title}
                      </h3>
                    </div>
                    <ArrowRight
                      size={15}
                      className="transition-all duration-300 group-hover:translate-x-1"
                      style={{ color: "#4F46E5" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER (dark) ─── */}
      <section className="rivr-dark-section relative overflow-hidden py-20 md:py-28">
        {/* Subtle 3D background */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 3], fov: 50 }} gl={{ antialias: true, alpha: true }}>
            <WireframeGrid color="#4F46E5" opacity={0.12} />
            <ParticleField count={400} size={0.008} color="#4F46E5" />
          </Canvas>
        </div>
        <div className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, #0F0F14 100%)" }}
        />

        <div className="container relative z-10 text-center">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#818CF8" }}>Ready to Begin</div>
          <h2
            className="rivr-heading mb-5 fade-up mx-auto"
            style={{
              transitionDelay: "0.1s",
              color: "#F0F2F8",
              maxWidth: "600px",
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
            }}
          >
            Your next project<br />starts with a conversation.
          </h2>
          <p
            className="rivr-body mb-8 fade-up mx-auto"
            style={{ transitionDelay: "0.2s", color: "rgba(240,242,248,0.55)", maxWidth: "440px" }}
          >
            No pitch decks. No pressure. Just an honest conversation about what
            you're building and how we can help.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 fade-up" style={{ transitionDelay: "0.3s" }}>
            <Link href="/contact">
              <button className="rivr-btn-primary">
                Start a Project <ArrowRight size={14} />
              </button>
            </Link>
            <Link href="/pricing">
              <button className="rivr-btn-ghost-light">
                View Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
