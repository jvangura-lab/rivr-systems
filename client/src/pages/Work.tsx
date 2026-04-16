/*
 * RIVR Systems — Work / Portfolio Page
 * Design: "Signal" — Precision Noir Minimalism
 * Filterable project grid with 3D canvas accents per card
 */

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight, ExternalLink } from "lucide-react";

const categories = ["All", "Web Design", "Development", "Branding", "Motion & 3D"];

const projects = [
  {
    title: "Meridian Capital",
    category: "Web Design",
    tags: ["Web Design", "Development"],
    year: "2024",
    desc: "A complete digital overhaul for a mid-market investment firm. Elevated their online presence to match their portfolio quality.",
    result: "+340% qualified leads",
    bg: "#0a1628",
    featured: true,
  },
  {
    title: "Solaris Health",
    category: "Development",
    tags: ["Development", "Web Design"],
    year: "2024",
    desc: "Patient-facing web platform for a telehealth startup. Designed for trust, optimized for conversion.",
    result: "2.1s load time",
    bg: "#0d1a0d",
    featured: true,
  },
  {
    title: "Forge Studio",
    category: "Branding",
    tags: ["Branding", "Web Design"],
    year: "2023",
    desc: "Brand identity and website for a boutique creative studio. Bold, confident, and unmistakably theirs.",
    result: "Full brand system",
    bg: "#1a0d0d",
    featured: false,
  },
  {
    title: "Nexus Labs",
    category: "Motion & 3D",
    tags: ["Motion & 3D", "Development"],
    year: "2023",
    desc: "Interactive 3D product showcase for a deep-tech startup. WebGL-powered, scroll-driven storytelling.",
    result: "4.8★ client rating",
    bg: "#0d0d1a",
    featured: false,
  },
  {
    title: "Apex Ventures",
    category: "Web Design",
    tags: ["Web Design"],
    year: "2023",
    desc: "Venture capital firm website with a focus on portfolio storytelling and deal flow generation.",
    result: "+220% site traffic",
    bg: "#0a1420",
    featured: false,
  },
  {
    title: "Crest Financial",
    category: "Development",
    tags: ["Development", "Web Design"],
    year: "2022",
    desc: "Custom financial dashboard and marketing site for a wealth management firm.",
    result: "99 Lighthouse score",
    bg: "#141020",
    featured: false,
  },
  {
    title: "Orbit Media",
    category: "Branding",
    tags: ["Branding"],
    year: "2022",
    desc: "Complete rebrand for a digital media company entering a new market segment.",
    result: "3-week turnaround",
    bg: "#0d1a14",
    featured: false,
  },
  {
    title: "Pinnacle Group",
    category: "Motion & 3D",
    tags: ["Motion & 3D", "Web Design"],
    year: "2022",
    desc: "Cinematic hero experience for a real estate development group. Immersive, premium, unforgettable.",
    result: "Featured on Awwwards",
    bg: "#1a1408",
    featured: false,
  },
];

export default function Work() {
  useScrollReveal();
  useRevealOnMount(300);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter(p => p.tags.includes(activeFilter));

  return (
    <div>
      {/* ─── PAGE HERO ─── */}
      <section className="relative min-h-[50vh] flex flex-col justify-end overflow-hidden pb-16 md:pb-20" style={{ background: "#FFFFFF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
            dpr={Math.min(window.devicePixelRatio, 1.5)}
            style={{ background: "transparent" }}
          >
            <ParticleField count={350} size={0.01} mouseInfluence={0.2} />
            <FloatingOrb radius={1.5} detail={2} position={[3.5, 0, -2]} speed={0.3} amplitude={0.15} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 30%, rgba(248,249,250,0.6) 100%)",
          }}
        />

        <div className="container relative z-10 py-20">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Selected Work</div>
          <h1
            className="rivr-display mb-6 fade-up"
            style={{ color: "#111118", transitionDelay: "0.1s", maxWidth: "680px" }}
          >
            Work that<br />
            <span style={{ color: "#4F46E5" }}>speaks first.</span>
          </h1>
          <p
            className="rivr-body max-w-xl fade-up"
            style={{ transitionDelay: "0.2s", color: "#4B5563" }}
          >
            A curated selection of projects across industries. Every one of these
            started with a conversation — and ended with results.
          </p>
        </div>
      </section>

      {/* ─── FILTER BAR ─── */}
      <section
        className="relative z-10 py-6 sticky top-16 md:top-20"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
          zIndex: 30,
        }}
      >
        <div className="container">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="flex-shrink-0 px-4 py-2 text-sm transition-all duration-300"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: activeFilter === cat ? 500 : 400,
                  color: activeFilter === cat ? "#FFFFFF" : "#6B7280",
                  background: activeFilter === cat ? "#4F46E5" : "transparent",
                  border: `1px solid ${activeFilter === cat ? "#4F46E5" : "rgba(0,0,0,0.1)"}`,
                  letterSpacing: "0.02em",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJECT GRID ─── */}
      <section className="relative z-10 py-16" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project, i) => (
              <div
                key={project.title}
                className={`rivr-card group relative overflow-hidden cursor-pointer fade-up ${project.featured ? "md:col-span-2" : ""}`}
                style={{
                  height: project.featured ? "480px" : "320px",
                  transitionDelay: `${(i % 4) * 0.1}s`,
                  background: project.bg,
                }}
              >
                {/* Mini 3D canvas */}
                <div className="absolute inset-0 opacity-30">
                  <Canvas
                    camera={{ position: [0, 0, 3], fov: 50 }}
                    gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
                    dpr={1}
                    style={{ background: "transparent" }}
                  >
                    <ParticleField count={100} size={0.025} mouseInfluence={0} />
                  </Canvas>
                </div>

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${project.bg}99 0%, rgba(3,3,5,0.8) 100%)`,
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="rivr-label" style={{ fontSize: "0.6rem" }}>
                      {project.tags.join(" / ")}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "0.7rem",
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      {project.year}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="rivr-heading mb-3 transition-colors duration-300 group-hover:text-[#4F46E5]"
                      style={{
                        fontSize: project.featured ? "clamp(2rem, 4vw, 3rem)" : "1.5rem",
                        color: "#111118",
                      }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="rivr-body text-sm mb-4"
                      style={{ maxWidth: project.featured ? "500px" : "100%" }}
                    >
                      {project.desc}
                    </p>

                    <div className="flex items-center justify-between">
                      <div
                        className="inline-flex items-center gap-2 px-3 py-1"
                        style={{
                          background: "rgba(79,70,229,0.1)",
                          border: "1px solid rgba(79,70,229,0.2)",
                        }}
                      >
                        <span className="rivr-label" style={{ fontSize: "0.6rem" }}>
                          {project.result}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="rivr-label" style={{ fontSize: "0.6rem" }}>View Case Study</span>
                        <ExternalLink size={12} style={{ color: "#4F46E5" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at bottom left, rgba(79,70,229,0.08) 0%, transparent 70%)",
                  }}
                />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="rivr-body">No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        className="relative z-10 py-24"
        style={{
          borderTop: "1px solid rgba(0,0,0,0.08)",
          background: "#F8F9FA",
        }}
      >
        <div className="container text-center">
          <h2
            className="rivr-heading mb-6 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Your project could be next.
          </h2>
          <p className="rivr-body mb-8 fade-up" style={{ transitionDelay: "0.1s" }}>
            We're selective about the work we take on. If you're reading this, you're probably a good fit.
          </p>
          <Link href="/contact">
            <button className="rivr-btn-primary fade-up" style={{ transitionDelay: "0.2s" }}>
              Start a Project
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
