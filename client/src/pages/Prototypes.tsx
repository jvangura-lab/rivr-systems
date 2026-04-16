/*
 * RIVR Systems — Prototypes Page v2
 * Design: "Signal" Light — White bg, Electric Indigo accent, mobile-first
 * Cyberflow-style browser mockup cards with real generated website preview images
 */

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { useIsMobile } from "@/hooks/useMobile";
import { ArrowRight, ExternalLink } from "lucide-react";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663380625231/TBJwZVmhumQGWNn9Rqz7yD";

const industries = [
  {
    industry: "Finance",
    title: "Meridian Capital",
    tagline: "Wealth Management",
    desc: "A premium digital presence for a mid-market investment firm. Elevated trust signals, dark editorial aesthetic, and conversion-optimized layout.",
    tags: ["Web Design", "Development", "Branding"],
    img: `${CDN}/proto-finance_59211e3a.jpg`,
    url: "meridian-capital.com",
    result: "+340% qualified leads",
  },
  {
    industry: "Healthcare",
    title: "Solaris Health",
    tagline: "Telehealth Platform",
    desc: "Patient-facing web platform designed for trust and clarity. Clean information hierarchy, accessible design, and 2.1s load time.",
    tags: ["Development", "Web Design"],
    img: `${CDN}/proto-healthcare_2d1e2ce9.jpg`,
    url: "solarishealth.io",
    result: "2.1s load time",
  },
  {
    industry: "Technology",
    title: "Nexus Labs",
    tagline: "Deep Tech Startup",
    desc: "Interactive 3D product showcase for a deep-tech startup. WebGL-powered, scroll-driven storytelling that converts complex technology into compelling narrative.",
    tags: ["Motion & 3D", "Development"],
    img: `${CDN}/proto-tech_1e39762a.jpg`,
    url: "nexuslabs.dev",
    result: "4.8★ client rating",
  },
  {
    industry: "Real Estate",
    title: "Apex Properties",
    tagline: "Luxury Real Estate",
    desc: "High-end property showcase with immersive photography, interactive floor plans, and a lead capture system that converts serious buyers.",
    tags: ["Web Design", "Development"],
    img: `${CDN}/proto-realestate_1d20f1eb.jpg`,
    url: "apexproperties.com",
    result: "+180% inquiries",
  },
  {
    industry: "E-Commerce",
    title: "Crest Commerce",
    tagline: "Premium Retail",
    desc: "A luxury e-commerce experience with editorial photography, seamless checkout, and a brand identity system built for longevity.",
    tags: ["Web Design", "Development", "Branding"],
    img: `${CDN}/proto-ecommerce_f4e15f32.jpg`,
    url: "crestcommerce.co",
    result: "+220% conversion",
  },
  {
    industry: "Creative",
    title: "Forge Studio",
    tagline: "Creative & Branding",
    desc: "Bold, confident brand identity and website for a boutique creative studio. Unmistakably theirs — from mark to motion.",
    tags: ["Branding", "Web Design"],
    img: `${CDN}/proto-creative_dcb663ca.jpg`,
    url: "forgestudio.co",
    result: "Full brand system",
  },
  {
    industry: "Legal",
    title: "Vantage Law Group",
    tagline: "Corporate Law Firm",
    desc: "A modern legal website that balances authority with approachability. Clear practice area navigation and a consultation funnel that works.",
    tags: ["Web Design", "Development"],
    img: `${CDN}/proto-legal_57acf2c4.jpg`,
    url: "vantagelaw.com",
    result: "+95% consultations",
  },
  {
    industry: "Hospitality",
    title: "The Meridian Hotel",
    tagline: "Luxury Hotel & Resort",
    desc: "An immersive hotel website with cinematic visuals, room configurator, and direct booking integration that reduced OTA dependency by 40%.",
    tags: ["Web Design", "Development", "Motion & 3D"],
    img: `${CDN}/proto-hospitality_b43db4d3.jpg`,
    url: "meridianhotel.com",
    result: "-40% OTA dependency",
  },
];

const allFilters = ["All", "Web Design", "Development", "Branding", "Motion & 3D"];

export default function Prototypes() {
  useScrollReveal();
  useRevealOnMount(300);
  const isMobile = useIsMobile();
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? industries
    : industries.filter(p => p.tags.includes(activeFilter));

  return (
    <div>
      {/* ─── HERO (white with 3D) ─── */}
      <section className="relative min-h-[55vh] flex flex-col justify-end overflow-hidden pb-16 md:pb-20" style={{ background: "#FFFFFF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, isMobile ? 5 : 4], fov: 60 }} gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }} dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}>
            <ParticleField count={isMobile ? 120 : 300} size={0.008} color="#4F46E5" />
            <FloatingOrb radius={isMobile ? 0.8 : 1.3} detail={2} position={isMobile ? [0, 0.5, -1] : [3, 0.5, -1.5]} speed={0.3} amplitude={0.12} color="#4F46E5" />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 30%, rgba(248,249,250,0.55) 100%)" }}
        />
        <div className="container relative z-10 pt-28">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Our Work</div>
          <h1
            className="rivr-display mb-6 fade-up"
            style={{ color: "#111118", transitionDelay: "0.1s", maxWidth: "700px" }}
          >
            Every site is built<br />
            from <span style={{ color: "#4F46E5", fontStyle: "italic" }}>scratch.</span>
          </h1>
          <p
            className="rivr-body max-w-lg fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            No templates. Each design is custom-crafted for the client's industry and brand.
            Here's a sample of what's possible across 8 industries.
          </p>
        </div>
      </section>

      {/* ─── FILTER BAR ─── */}
      <section
        className="py-5 sticky top-16 md:top-20 z-30"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
        }}
      >
        <div className="container">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {allFilters.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className="flex-shrink-0 px-4 py-1.5 text-xs transition-all duration-300"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: activeFilter === tag ? 600 : 400,
                  color: activeFilter === tag ? "#FFFFFF" : "#6B7280",
                  background: activeFilter === tag ? "#4F46E5" : "transparent",
                  border: `1px solid ${activeFilter === tag ? "#4F46E5" : "rgba(0,0,0,0.1)"}`,
                  letterSpacing: "0.02em",
                  borderRadius: "2px",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROTOTYPE GRID ─── */}
      <section className="py-14 md:py-20" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {filtered.map((proto, i) => (
              <div
                key={proto.title}
                className="group fade-up"
                style={{ transitionDelay: `${(i % 4) * 0.08}s` }}
              >
                {/* Browser Mockup */}
                <div className="browser-mockup mb-4">
                  {/* Chrome bar */}
                  <div className="browser-chrome">
                    <div className="browser-dot" style={{ background: "#FF5F57" }} />
                    <div className="browser-dot" style={{ background: "#FEBC2E" }} />
                    <div className="browser-dot" style={{ background: "#28C840" }} />
                    <div className="browser-url">{proto.url}</div>
                    <ExternalLink size={10} style={{ color: "#9CA3AF", marginLeft: "0.25rem" }} />
                  </div>
                  {/* Screenshot */}
                  <div
                    className="relative overflow-hidden"
                    style={{ height: "240px", background: "#F3F4F6" }}
                  >
                    <img
                      src={proto.img}
                      alt={`${proto.title} website preview`}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                      style={{ background: "rgba(79,70,229,0.12)" }}
                    >
                      <div
                        className="px-4 py-2 text-xs font-semibold"
                        style={{
                          background: "#4F46E5",
                          color: "#FFFFFF",
                          fontFamily: "'Space Mono', monospace",
                          letterSpacing: "0.08em",
                          borderRadius: "2px",
                        }}
                      >
                        {proto.result}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card info */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="rivr-label" style={{ fontSize: "0.58rem", color: "#4F46E5" }}>
                        {proto.industry}
                      </span>
                      <span style={{ color: "rgba(0,0,0,0.15)", fontSize: "0.7rem" }}>·</span>
                      <span className="rivr-label" style={{ fontSize: "0.58rem", color: "#9CA3AF" }}>
                        {proto.tagline}
                      </span>
                    </div>
                    <h3
                      className="mb-2 transition-colors duration-300 group-hover:text-[#4F46E5]"
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        letterSpacing: "0.02em",
                        color: "#111118",
                      }}
                    >
                      {proto.title}
                    </h3>
                    <p className="rivr-body" style={{ fontSize: "0.85rem" }}>
                      {proto.desc}
                    </p>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {proto.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5"
                          style={{
                            background: "rgba(79,70,229,0.07)",
                            color: "#4F46E5",
                            fontFamily: "'DM Sans', sans-serif",
                            borderRadius: "2px",
                            fontSize: "0.72rem",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="flex-shrink-0 mt-6 transition-all duration-300 group-hover:translate-x-1"
                    style={{ color: "#4F46E5" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA (light indigo tint) ─── */}
      <section className="py-20 md:py-24" style={{ background: "#F5F4FF" }}>
        <div className="container text-center">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Your Industry</div>
          <h2
            className="rivr-heading mb-5 fade-up mx-auto"
            style={{ transitionDelay: "0.1s", color: "#111118", maxWidth: "520px" }}
          >
            Don't see your industry?<br />We've built for it.
          </h2>
          <p
            className="rivr-body mb-8 fade-up mx-auto"
            style={{ transitionDelay: "0.2s", maxWidth: "400px" }}
          >
            Every project starts with a conversation. Tell us about your business and we'll show you what's possible.
          </p>
          <div className="flex flex-wrap justify-center gap-3 fade-up" style={{ transitionDelay: "0.3s" }}>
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
