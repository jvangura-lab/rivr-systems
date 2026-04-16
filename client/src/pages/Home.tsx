/*
 * RIVR Systems — Home Page v5
 * Design: "Signal" Light — White bg, Barlow Condensed display, Electric Indigo accent
 * Mobile-first: all 3D objects centered/scaled for mobile, enhanced for desktop
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "wouter";
import * as THREE from "three";
import ParticleField from "@/components/three/ParticleField";
import WireframeGrid from "@/components/three/WireframeGrid";
import FloatingOrb from "@/components/three/FloatingOrb";
import FluidMesh from "@/components/three/FluidMesh";
import RivrLogo3D from "@/components/three/RivrLogo3D";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { useIsMobile } from "@/hooks/useMobile";
import { ArrowRight, ChevronDown, TrendingUp, Search, Globe, Zap, Shield, Eye, Code2, Layers } from "lucide-react";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663380625231/TBJwZVmhumQGWNn9Rqz7yD";

// Work preview items — matched to Our Work page
const workItems = [
  {
    title: "The Meridian Hotel",
    cat: "Web Design / Development",
    year: "2024",
    metric: "-40% OTA dependency",
    industry: "Hospitality",
    img: `${CDN}/proto-hospitality_b43db4d3.jpg`,
    url: "meridianhotel.com",
  },
  {
    title: "Solaris Health",
    cat: "Development / Web Design",
    year: "2024",
    metric: "2.1s load time",
    industry: "Healthcare",
    img: `${CDN}/proto-healthcare_2d1e2ce9.jpg`,
    url: "solarishealth.io",
  },
  {
    title: "Crest Commerce",
    cat: "E-Commerce / Development",
    year: "2024",
    metric: "+220% conversion",
    industry: "E-Commerce",
    img: `${CDN}/proto-ecommerce_f4e15f32.jpg`,
    url: "crestcommerce.co",
  },
  {
    title: "Vantage Law Group",
    cat: "Web Design / Branding",
    year: "2023",
    metric: "+95% consultations",
    industry: "Legal",
    img: `${CDN}/proto-legal_57acf2c4.jpg`,
    url: "vantagelaw.com",
  },
];

const stats = [
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 12, suffix: "", label: "Industries Served" },
  { value: 4.9, suffix: "★", label: "Average Rating" },
];

const services = [
  { num: "01", title: "Web Design", desc: "Interfaces that feel inevitable — every pixel placed with intention, every interaction considered.", icon: Layers },
  { num: "02", title: "Development", desc: "Code that performs. Fast, accessible, and built to scale with your ambitions.", icon: Code2 },
  { num: "03", title: "Branding", desc: "Identity systems that communicate who you are before you say a word.", icon: Eye },
  { num: "04", title: "Motion & 3D", desc: "Experiences that breathe. Animation and spatial design that set you apart.", icon: Zap },
];

const painPoints = [
  {
    icon: TrendingUp,
    problem: "Your website isn't generating leads",
    solution: "We engineer conversion-first experiences — every layout decision is backed by user psychology and tested against real behavior.",
  },
  {
    icon: Search,
    problem: "You're invisible on Google & AI search",
    solution: "We build with SEO and GEO baked in — structured data, Core Web Vitals, and AI-optimized content architecture that gets you found.",
  },
  {
    icon: Eye,
    problem: "Your site looks outdated next to competitors",
    solution: "We benchmark against the best in your industry and design to exceed it — not match it. Your site becomes the new standard.",
  },
  {
    icon: Zap,
    problem: "Slow load times are killing your conversions",
    solution: "Performance is non-negotiable. We deliver sub-2s load times with optimized assets, edge delivery, and lean code.",
  },
  {
    icon: Shield,
    problem: "You've been burned by agencies before",
    solution: "No black boxes. You see every decision, every iteration. We work transparently with weekly updates and shared project boards.",
  },
];

const clients = ["Meridian Capital", "Apex Ventures", "Solaris Health", "Forge Studio", "Nexus Labs", "Crest Financial", "Orbit Media", "Pinnacle Group"];

/* ── Animated counter ── */
function AnimatedStat({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayed, setDisplayed] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const isFloat = !Number.isInteger(value);
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayed(isFloat ? parseFloat((eased * value).toFixed(1)) : Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center fade-up" style={{ transitionDelay: `${delay}s` }}>
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2.25rem)", color: "#4F46E5" }}>
        {displayed}{suffix}
      </div>
      <div className="rivr-label mt-1" style={{ color: "#6B7280", fontSize: "0.65rem" }}>{label}</div>
    </div>
  );
}

/* ── Morphing Icosahedron for SEO section ── */
function MorphingIco({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const originalPositions = useRef<Float32Array | null>(null);

  useEffect(() => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const pos = geo.attributes.position;
    originalPositions.current = new Float32Array(pos.array);
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !originalPositions.current) return;
    const t = state.clock.elapsedTime;
    const geo = meshRef.current.geometry;
    const pos = geo.attributes.position;
    const orig = originalPositions.current;
    for (let i = 0; i < pos.count; i++) {
      const ox = orig[i * 3];
      const oy = orig[i * 3 + 1];
      const oz = orig[i * 3 + 2];
      const noise = Math.sin(ox * 2 + t * 0.8) * Math.cos(oy * 2 + t * 0.6) * 0.12;
      pos.setXYZ(i, ox + noise, oy + noise * 0.8, oz + noise * 0.6);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    meshRef.current.rotation.y = t * 0.15;
    meshRef.current.rotation.x = t * 0.08;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.1, 3]} />
      <meshBasicMaterial color={color} wireframe />
    </mesh>
  );
}

/* ── Floating Ring for accent canvases ── */
function FloatingRing({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.2;
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.15;
  });
  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[1, 0.3, 16, 48]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={0.3} />
    </mesh>
  );
}

export default function Home() {
  useScrollReveal();
  useRevealOnMount(400);
  const isMobile = useIsMobile();
  const [scrollY, setScrollY] = useState(0);
  const [hoveredWork, setHoveredWork] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative" style={{ background: "#FFFFFF" }}>

      {/* ─── HERO ─── */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: "#FFFFFF" }}
      >
        {/* 3D Canvas — responsive positioning */}
        <div
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.18}px)` }}
        >
          <Canvas
            camera={{ position: [0, 0, isMobile ? 5 : 4], fov: isMobile ? 50 : 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <WireframeGrid color="#4F46E5" opacity={0.08} />
            <ParticleField count={isMobile ? 300 : 700} size={0.007} color="#4F46E5" />
            {/* RIVR logo — centered on mobile, right-shifted on desktop */}
            <RivrLogo3D
              color="#4F46E5"
              position={isMobile ? [0, -0.2, -0.5] : [1.6, 0, -1.2]}
              scale={isMobile ? 0.4 : 0.65}
              rotationSpeed={0.25}
            />
            {/* Orbs — centered on mobile */}
            <FloatingOrb
              radius={isMobile ? 0.6 : 1.0}
              position={isMobile ? [0, 1.2, -1] : [2.4, 0.3, -1]}
              speed={0.28}
              amplitude={0.1}
              color="#4F46E5"
            />
            {!isMobile && (
              <FloatingOrb radius={0.5} position={[-2.6, -0.8, -0.5]} speed={0.45} amplitude={0.16} color="#818CF8" />
            )}
          </Canvas>
        </div>

        {/* Edge fade */}
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 90% 70% at 50% 50%, transparent 40%, rgba(255,255,255,0.6) 100%)" }}
        />

        {/* Hero Content */}
        <div className="container relative z-10 pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="max-w-4xl">
            <div className="rivr-label flex items-center gap-3 mb-6 fade-up" style={{ transitionDelay: "0.1s", color: "#4F46E5" }}>
              <span className="glow-rule" />
              High-End Web Agency
              <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#4F46E5" }} />
              Est. 2021
            </div>

            <h1 className="rivr-display mb-6 fade-up" style={{ color: "#111118", transitionDelay: "0.2s" }}>
              Your Website Is<br />
              Your Strongest<br />
              <span style={{ color: "#4F46E5" }}>Argument.</span>
            </h1>

            <p className="rivr-body mb-10 fade-up max-w-lg" style={{ transitionDelay: "0.35s", fontSize: "1rem" }}>
              We build digital experiences that make your competition irrelevant.
              Precision-crafted, performance-obsessed, built to convert.
            </p>

            <div className="flex flex-wrap items-center gap-3 fade-up" style={{ transitionDelay: "0.45s" }}>
              <Link href="/contact">
                <button className="rivr-btn-primary">Start a Project <ArrowRight size={14} /></button>
              </Link>
              <Link href="/our-work">
                <button className="rivr-btn-ghost">View Our Work</button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          style={{ opacity: scrollY > 60 ? 0 : 1, transition: "opacity 0.5s" }}
        >
          <span className="rivr-label" style={{ fontSize: "0.58rem", color: "rgba(79,70,229,0.5)" }}>Scroll</span>
          <ChevronDown size={14} style={{ color: "#4F46E5", animation: "bounce 2s infinite" }} />
        </div>
      </section>

      {/* ─── ANIMATED STATS BAR ─── */}
      <section className="py-10 border-y" style={{ borderColor: "rgba(0,0,0,0.07)", background: "#FAFAFA" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <AnimatedStat key={i} value={stat.value} suffix={stat.suffix} label={stat.label} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── PAIN POINTS ─── */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#FFFFFF" }}>
        {/* Subtle 3D accent — hidden on mobile for cleanliness */}
        {!isMobile && (
          <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none" style={{ opacity: 0.35 }}>
            <Canvas camera={{ position: [0, 0, 3], fov: 50 }} gl={{ antialias: true, alpha: true }}>
              <FloatingOrb radius={1.2} position={[0, 0, 0]} speed={0.3} amplitude={0.1} color="#4F46E5" />
            </Canvas>
          </div>
        )}

        <div className="container relative z-10">
          <div className="max-w-2xl mb-14">
            <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Why Clients Choose Us</div>
            <h2 className="rivr-heading mb-4 fade-up" style={{ transitionDelay: "0.1s" }}>
              We solve the problems<br />
              <span className="rivr-accent">other agencies ignore.</span>
            </h2>
            <p className="rivr-body fade-up" style={{ transitionDelay: "0.2s" }}>
              Most websites look fine and do nothing. We build sites that are engineered
              to perform — for search engines, for AI discovery, and for the humans who actually buy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {painPoints.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group fade-up"
                  style={{
                    transitionDelay: `${i * 0.07}s`,
                    padding: "1.75rem",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: "6px",
                    background: "#FFFFFF",
                    transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(79,70,229,0.4)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(79,70,229,0.08)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,0,0,0.08)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-md flex items-center justify-center mb-4"
                    style={{ background: "rgba(79,70,229,0.08)" }}
                  >
                    <Icon size={18} style={{ color: "#4F46E5" }} />
                  </div>
                  <p
                    className="mb-2"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.7rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#EF4444",
                    }}
                  >
                    Problem
                  </p>
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      fontSize: "1.05rem",
                      letterSpacing: "0.02em",
                      color: "#111118",
                    }}
                  >
                    {item.problem}
                  </h3>
                  <div
                    className="h-px mb-3"
                    style={{ background: "rgba(79,70,229,0.15)" }}
                  />
                  <p className="rivr-body" style={{ fontSize: "0.875rem", color: "#4B5563" }}>
                    {item.solution}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SEO / GEO SECTION ─── */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#F5F4FF" }}>
        {/* Full 3D background — reduced on mobile */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, isMobile ? 4.5 : 3.5], fov: 55 }} gl={{ antialias: true, alpha: true }}>
            <ParticleField count={isMobile ? 200 : 400} size={0.006} color="#4F46E5" />
            <MorphingIco color="#4F46E5" />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(245,244,255,0.15) 0%, rgba(245,244,255,0.92) 100%)" }}
        />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Visibility & Discovery</div>
              <h2 className="rivr-heading mb-5 fade-up" style={{ transitionDelay: "0.1s" }}>
                Built to rank.<br />
                <span className="rivr-accent">Built to be found.</span>
              </h2>
              <p className="rivr-body mb-6 fade-up" style={{ transitionDelay: "0.2s" }}>
                Search has changed. Google rewards performance, structure, and authority.
                AI tools like ChatGPT and Perplexity pull answers from the web — and your
                site needs to be the source they cite.
              </p>
              <p className="rivr-body mb-8 fade-up" style={{ transitionDelay: "0.25s" }}>
                We build with both in mind. Every site we ship is optimized for
                traditional SEO <em>and</em> Generative Engine Optimization (GEO) —
                so you're visible wherever your customers are searching.
              </p>
              <Link href="/services">
                <button className="rivr-btn-ghost fade-up" style={{ transitionDelay: "0.3s" }}>
                  See How We Do It <ArrowRight size={14} />
                </button>
              </Link>
            </div>

            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Core Web Vitals", desc: "LCP, CLS, FID optimized to green — every time." },
                { label: "Semantic HTML", desc: "Structured markup that search engines and AI models understand." },
                { label: "Schema Markup", desc: "Rich results, knowledge panels, and AI citations built in." },
                { label: "GEO Optimization", desc: "Content architecture designed to be cited by AI search engines." },
                { label: "Page Speed", desc: "Sub-2s load times on mobile and desktop, globally." },
                { label: "Technical SEO", desc: "Sitemaps, canonicals, crawl budgets — all handled." },
              ].map((feat, i) => (
                <div
                  key={i}
                  className="fade-up"
                  style={{
                    transitionDelay: `${0.1 + i * 0.06}s`,
                    padding: "1.25rem",
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(79,70,229,0.15)",
                    borderRadius: "6px",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <div
                    className="mb-2"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      color: "#4F46E5",
                    }}
                  >
                    {feat.label}
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "#4B5563", lineHeight: 1.5 }}>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ─── */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "#FFFFFF" }}>
        {/* Subtle bottom-left 3D accent — hidden on mobile */}
        {!isMobile && (
          <div className="absolute bottom-0 left-0 w-56 h-56 pointer-events-none" style={{ opacity: 0.25 }}>
            <Canvas camera={{ position: [0, 0, 3], fov: 50 }} gl={{ antialias: true, alpha: true }}>
              <FloatingRing color="#818CF8" />
            </Canvas>
          </div>
        )}

        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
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

            <div className="lg:w-7/12 space-y-0">
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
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
                      <div
                        className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-300 group-hover:bg-[rgba(79,70,229,0.12)]"
                        style={{ background: "rgba(79,70,229,0.06)" }}
                      >
                        <Icon size={16} style={{ color: "#4F46E5" }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3
                            className="font-semibold transition-colors duration-300 group-hover:text-[#4F46E5]"
                            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "1.05rem", letterSpacing: "0.02em", textTransform: "uppercase", color: "#111118" }}
                          >
                            {service.title}
                          </h3>
                          <ArrowRight size={15} className="transition-all duration-300 group-hover:translate-x-1" style={{ color: "#9CA3AF" }} />
                        </div>
                        <p className="rivr-body" style={{ fontSize: "0.9rem" }}>{service.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CLIENT MARQUEE ─── */}
      <section
        className="py-6 overflow-hidden"
        style={{ background: "#F8F9FA", borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}
      >
        <div className="flex items-center gap-2 mb-2 container">
          <span className="rivr-label" style={{ color: "#9CA3AF" }}>Trusted by</span>
        </div>
        <div
          className="flex gap-12 items-center"
          style={{ animation: "marquee 30s linear infinite", whiteSpace: "nowrap", width: "max-content" }}
        >
          {[...clients, ...clients, ...clients].map((client, i) => (
            <span
              key={i}
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "0.9rem", letterSpacing: "0.08em", color: "#9CA3AF", textTransform: "uppercase" }}
            >
              {client}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }
        `}</style>
      </section>

      {/* ─── WORK PREVIEW (with real prototype images) ─── */}
      <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="rivr-label mb-3 fade-up">Selected Work</div>
              <h2 className="rivr-heading fade-up" style={{ transitionDelay: "0.1s" }}>
                Work that<br />
                <span className="rivr-accent">speaks first.</span>
              </h2>
            </div>
            <Link href="/our-work">
              <button className="rivr-btn-ghost fade-up self-start md:self-auto" style={{ transitionDelay: "0.2s" }}>
                View All Work <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          {/* Work grid with real images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {workItems.map((project, i) => (
              <Link key={i} href="/our-work">
                <div
                  className="group relative overflow-hidden fade-up"
                  style={{
                    transitionDelay: `${i * 0.08}s`,
                    borderRadius: "6px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    cursor: "pointer",
                    transition: "border-color 0.3s, box-shadow 0.3s",
                  }}
                  onMouseEnter={e => {
                    setHoveredWork(i);
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(79,70,229,0.35)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 40px rgba(79,70,229,0.1)";
                  }}
                  onMouseLeave={e => {
                    setHoveredWork(null);
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,0,0,0.08)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  }}
                >
                  {/* Browser mockup bar */}
                  <div
                    className="flex items-center gap-1.5 px-3 py-2"
                    style={{ background: "#F3F4F6", borderBottom: "1px solid rgba(0,0,0,0.07)" }}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
                    <span
                      className="ml-2 flex-1 text-center"
                      style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#9CA3AF", letterSpacing: "0.04em" }}
                    >
                      {project.url}
                    </span>
                  </div>

                  {/* Screenshot */}
                  <div
                    className="relative overflow-hidden"
                    style={{ height: isMobile ? "180px" : (i === 0 || i === 3 ? "260px" : "200px") }}
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top",
                        transition: "transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)",
                        transform: hoveredWork === i ? "scale(1.04)" : "scale(1)",
                      }}
                      loading="lazy"
                    />
                    {/* Metric badge */}
                    <div
                      className="absolute bottom-3 left-3"
                      style={{
                        background: "rgba(0,0,0,0.75)",
                        backdropFilter: "blur(8px)",
                        borderRadius: "4px",
                        padding: "4px 10px",
                      }}
                    >
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#818CF8", letterSpacing: "0.06em" }}>
                        {project.metric}
                      </span>
                    </div>
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-400"
                      style={{
                        background: "rgba(79,70,229,0.06)",
                        opacity: hoveredWork === i ? 1 : 0,
                      }}
                    />
                  </div>

                  {/* Card footer */}
                  <div className="p-4" style={{ background: "#FFFFFF" }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="rivr-label mb-1" style={{ color: "#9CA3AF", fontSize: "0.6rem" }}>
                          {project.cat} · {project.year}
                        </div>
                        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: "1rem", letterSpacing: "0.02em", textTransform: "uppercase", color: "#111118" }}>
                          {project.title}
                        </h3>
                      </div>
                      <ArrowRight size={15} className="transition-all duration-300 group-hover:translate-x-1" style={{ color: "#4F46E5" }} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS STRIP ─── */}
      <section className="py-16 md:py-20" style={{ background: "#F8F9FA", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div className="container">
          <div className="text-center mb-12">
            <div className="rivr-label mb-3 fade-up" style={{ color: "#4F46E5" }}>How We Work</div>
            <h2 className="rivr-heading fade-up" style={{ transitionDelay: "0.1s" }}>
              A process built for<br />
              <span className="rivr-accent">zero surprises.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { num: "01", label: "Discovery", desc: "We learn your business, goals, and audience." },
              { num: "02", label: "Strategy", desc: "Architecture, content, and technical planning." },
              { num: "03", label: "Design", desc: "High-fidelity design with real content from day one." },
              { num: "04", label: "Build", desc: "Precision engineering. No shortcuts." },
              { num: "05", label: "Launch", desc: "Deployed with confidence. 30-day support included." },
            ].map((step, i) => (
              <div
                key={i}
                className="fade-up"
                style={{ transitionDelay: `${i * 0.07}s`, textAlign: "center", padding: "1.5rem 1rem" }}
              >
                <div
                  className="mx-auto w-10 h-10 rounded-full flex items-center justify-center mb-3"
                  style={{ background: "rgba(79,70,229,0.1)", border: "1px solid rgba(79,70,229,0.2)" }}
                >
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#4F46E5", fontWeight: 700 }}>
                    {step.num}
                  </span>
                </div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.04em", textTransform: "uppercase", color: "#111118", marginBottom: "0.4rem" }}>
                  {step.label}
                </div>
                <p style={{ fontSize: "0.78rem", color: "#6B7280", lineHeight: 1.5 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 fade-up">
            <Link href="/process">
              <button className="rivr-btn-ghost">See Full Process <ArrowRight size={14} /></button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="relative overflow-hidden py-20 md:py-28" style={{ background: "#F5F4FF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, isMobile ? 4 : 3], fov: 50 }}
            gl={{ antialias: true, alpha: true }}
          >
            <WireframeGrid color="#4F46E5" opacity={0.07} />
            <ParticleField count={isMobile ? 150 : 350} size={0.007} color="#4F46E5" />
            <FloatingOrb
              radius={isMobile ? 0.5 : 0.7}
              position={isMobile ? [0, 0.5, -0.5] : [2.5, 0.5, -1]}
              speed={0.35}
              amplitude={0.12}
              color="#818CF8"
            />
            {!isMobile && (
              <FloatingOrb radius={0.4} position={[-2.2, -0.6, -0.5]} speed={0.55} amplitude={0.14} color="#4F46E5" />
            )}
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(245,244,255,0.2) 0%, rgba(245,244,255,0.94) 100%)" }}
        />

        <div className="container relative z-10 text-center">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Ready to Begin</div>
          <h2 className="rivr-heading mb-5 fade-up mx-auto" style={{ transitionDelay: "0.1s", color: "#111118", maxWidth: "600px" }}>
            Your next project<br />starts with a conversation.
          </h2>
          <p className="rivr-body mb-8 fade-up mx-auto" style={{ transitionDelay: "0.2s", maxWidth: "440px" }}>
            No pitch decks. No pressure. Just an honest conversation about what
            you're building and how we can help.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 fade-up" style={{ transitionDelay: "0.3s" }}>
            <Link href="/contact">
              <button className="rivr-btn-primary">Start a Project <ArrowRight size={14} /></button>
            </Link>
            <Link href="/pricing">
              <button className="rivr-btn-ghost">View Pricing</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
