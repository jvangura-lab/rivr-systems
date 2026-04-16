/*
 * RIVR Systems — Prototypes Page
 * Design: "Signal" — Precision Noir Minimalism
 * Industry prototype showcases with visual mockups across sectors
 */

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight, Monitor, ExternalLink } from "lucide-react";

const industries = [
  "All",
  "Finance",
  "Healthcare",
  "Technology",
  "Real Estate",
  "E-Commerce",
  "Creative",
  "Legal",
  "Hospitality",
];

const prototypes = [
  {
    industry: "Finance",
    title: "Apex Wealth Management",
    desc: "Premium wealth management portal with dark mode dashboard, interactive charts, and client onboarding flow.",
    tags: ["Dashboard", "Dark Theme", "Data Viz"],
    palette: ["#0A1628", "#1E3A5F", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #0a1628 0%, #1e3a5f 50%, #0a1628 100%)",
    elements: ["Navigation", "Hero", "Services", "Dashboard Preview", "Contact"],
  },
  {
    industry: "Healthcare",
    title: "Solaris Telehealth",
    desc: "Patient-first telehealth platform with appointment booking, provider profiles, and HIPAA-compliant design.",
    tags: ["Clean", "Trust", "Conversion"],
    palette: ["#0D1A0D", "#1A3320", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #0d1a0d 0%, #1a3320 50%, #0d1a0d 100%)",
    elements: ["Hero", "How It Works", "Providers", "Booking", "Testimonials"],
  },
  {
    industry: "Technology",
    title: "Nexus AI Platform",
    desc: "SaaS platform landing page with animated product demo, pricing tiers, and developer documentation preview.",
    tags: ["SaaS", "Animation", "Developer"],
    palette: ["#0D0D1A", "#1A1A3A", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #0d0d1a 0%, #1a1a3a 50%, #0d0d1a 100%)",
    elements: ["Hero", "Features", "Demo", "Pricing", "API Docs"],
  },
  {
    industry: "Real Estate",
    title: "Pinnacle Properties",
    desc: "Luxury real estate showcase with immersive property galleries, virtual tour integration, and lead capture.",
    tags: ["Luxury", "Gallery", "3D Tours"],
    palette: ["#1A1408", "#2A2010", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #1a1408 0%, #2a2010 50%, #1a1408 100%)",
    elements: ["Hero", "Featured Properties", "Virtual Tours", "Agents", "Contact"],
  },
  {
    industry: "E-Commerce",
    title: "Meridian Goods",
    desc: "High-end e-commerce experience with editorial product photography, seamless checkout, and brand storytelling.",
    tags: ["Editorial", "Commerce", "Brand"],
    palette: ["#1A0A0A", "#2A1010", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #1a0a0a 0%, #2a1010 50%, #1a0a0a 100%)",
    elements: ["Hero", "Collections", "Product Detail", "Cart", "Brand Story"],
  },
  {
    industry: "Creative",
    title: "Forge Design Studio",
    desc: "Portfolio website for a creative studio with bold typography, full-screen project showcases, and cursor effects.",
    tags: ["Bold", "Portfolio", "Interactive"],
    palette: ["#0A0A1A", "#141428", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #0a0a1a 0%, #141428 50%, #0a0a1a 100%)",
    elements: ["Hero", "Work Grid", "Case Studies", "About", "Contact"],
  },
  {
    industry: "Legal",
    title: "Crest Law Group",
    desc: "Professional law firm website with practice area detail, attorney profiles, and consultation booking.",
    tags: ["Professional", "Trust", "Clean"],
    palette: ["#0F0F14", "#1A1A24", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #0f0f14 0%, #1a1a24 50%, #0f0f14 100%)",
    elements: ["Hero", "Practice Areas", "Attorneys", "Results", "Contact"],
  },
  {
    industry: "Hospitality",
    title: "Orbit Hotel & Spa",
    desc: "Boutique hotel website with immersive room galleries, dining experiences, and seamless reservation flow.",
    tags: ["Luxury", "Immersive", "Booking"],
    palette: ["#14100A", "#241C10", "#4DFFBF"],
    mockupBg: "linear-gradient(135deg, #14100a 0%, #241c10 50%, #14100a 100%)",
    elements: ["Hero", "Rooms", "Dining", "Amenities", "Reservations"],
  },
];

// Browser mockup component
function BrowserMockup({ prototype }: { prototype: typeof prototypes[0] }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        borderRadius: "8px",
        border: "1px solid rgba(255,255,255,0.1)",
        background: "#0a0a0f",
      }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{
          background: "rgba(255,255,255,0.04)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FEBC2E" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
        </div>
        <div
          className="flex-1 mx-4 px-3 py-1 text-xs"
          style={{
            background: "rgba(255,255,255,0.05)",
            borderRadius: "4px",
            fontFamily: "'Space Mono', monospace",
            color: "rgba(240,242,248,0.25)",
            fontSize: "0.6rem",
          }}
        >
          rivrsystems.com/{prototype.title.toLowerCase().replace(/\s+/g, "-")}
        </div>
      </div>

      {/* Mock website content */}
      <div
        className="relative overflow-hidden"
        style={{ height: "200px", background: prototype.mockupBg }}
      >
        {/* Mini particle canvas */}
        <div className="absolute inset-0 opacity-40">
          <Canvas
            camera={{ position: [0, 0, 3], fov: 50 }}
            gl={{ antialias: false, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ParticleField count={150} size={0.02} mouseInfluence={0} />
          </Canvas>
        </div>

        {/* Mock UI elements */}
        <div className="absolute inset-0 p-4 flex flex-col justify-between">
          {/* Mock nav */}
          <div className="flex items-center justify-between">
            <div className="w-16 h-2 rounded" style={{ background: "rgba(255,255,255,0.2)" }} />
            <div className="flex gap-2">
              {[1, 2, 3, 4].map(j => (
                <div key={j} className="w-8 h-1.5 rounded" style={{ background: "rgba(255,255,255,0.1)" }} />
              ))}
            </div>
          </div>

          {/* Mock hero text */}
          <div>
            <div className="w-3/4 h-4 rounded mb-2" style={{ background: "rgba(255,255,255,0.25)" }} />
            <div className="w-1/2 h-3 rounded mb-3" style={{ background: "rgba(255,255,255,0.12)" }} />
            <div className="w-1/3 h-2 rounded mb-4" style={{ background: "rgba(255,255,255,0.08)" }} />
            <div
              className="w-24 h-6 rounded"
              style={{ background: "#4DFFBF", opacity: 0.8 }}
            />
          </div>

          {/* Color palette dots */}
          <div className="flex items-center gap-2">
            {prototype.palette.map((color, k) => (
              <div
                key={k}
                className="w-4 h-4 rounded-full border"
                style={{
                  background: color,
                  borderColor: "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Prototypes() {
  useScrollReveal();
  useRevealOnMount(300);
  const [activeIndustry, setActiveIndustry] = useState("All");

  const filtered = activeIndustry === "All"
    ? prototypes
    : prototypes.filter(p => p.industry === activeIndustry);

  return (
    <div className="relative pt-20" style={{ background: "#030305" }}>
      {/* ─── PAGE HERO ─── */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ParticleField count={1000} size={0.01} mouseInfluence={0.2} />
            <FloatingOrb radius={1.2} position={[-3, 0.5, -2]} speed={0.3} amplitude={0.15} />
            <FloatingOrb radius={0.6} position={[3.5, -0.5, -1]} speed={0.5} amplitude={0.2} color="#ffffff" />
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
            Industry Prototypes
          </div>
          <h1
            className="rivr-display mb-8 fade-up"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", lineHeight: "0.95", transitionDelay: "0.1s" }}
          >
            <span style={{ color: "#F0F2F8" }}>Built for</span>
            <br />
            <span className="gradient-text">every industry.</span>
          </h1>
          <p
            className="rivr-body text-lg max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            Explore our prototype library — a showcase of what's possible across
            industries. Each one demonstrates our approach to design, performance, and storytelling.
          </p>
        </div>
      </section>

      {/* ─── FILTER BAR ─── */}
      <section
        className="relative z-10 py-6 sticky top-16 md:top-20"
        style={{
          background: "rgba(3,3,5,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          zIndex: 30,
        }}
      >
        <div className="container">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className="flex-shrink-0 px-4 py-2 text-sm transition-all duration-300"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: activeIndustry === ind ? 500 : 400,
                  color: activeIndustry === ind ? "#030305" : "rgba(240,242,248,0.5)",
                  background: activeIndustry === ind ? "#4DFFBF" : "transparent",
                  border: `1px solid ${activeIndustry === ind ? "#4DFFBF" : "rgba(255,255,255,0.1)"}`,
                  letterSpacing: "0.02em",
                }}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROTOTYPE GRID ─── */}
      <section className="relative z-10 py-16" style={{ background: "#030305" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((proto, i) => (
              <div
                key={proto.title}
                className="group fade-up"
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              >
                {/* Browser mockup */}
                <div className="mb-5 transition-transform duration-500 group-hover:-translate-y-2">
                  <BrowserMockup prototype={proto} />
                </div>

                {/* Info */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-1"
                      style={{
                        background: "rgba(77,255,191,0.08)",
                        border: "1px solid rgba(77,255,191,0.2)",
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "0.6rem",
                        color: "#4DFFBF",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                      }}
                    >
                      <Monitor size={9} />
                      {proto.industry}
                    </span>
                    <div className="flex gap-1">
                      {proto.tags.map((tag, j) => (
                        <span
                          key={j}
                          style={{
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "0.55rem",
                            color: "rgba(240,242,248,0.25)",
                            letterSpacing: "0.08em",
                          }}
                        >
                          {j > 0 ? " · " : ""}{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3
                    className="rivr-heading text-xl mb-2 transition-colors duration-300 group-hover:text-[#4DFFBF]"
                    style={{ color: "#F0F2F8" }}
                  >
                    {proto.title}
                  </h3>
                  <p className="rivr-body text-sm mb-4">{proto.desc}</p>

                  {/* Page elements */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proto.elements.map((el, j) => (
                      <span
                        key={j}
                        className="px-2 py-0.5 text-xs"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          fontFamily: "'DM Sans', sans-serif",
                          color: "rgba(240,242,248,0.4)",
                        }}
                      >
                        {el}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact">
                    <button
                      className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-[#4DFFBF]"
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 600,
                        color: "rgba(240,242,248,0.5)",
                        letterSpacing: "0.03em",
                        background: "none",
                        border: "none",
                        padding: 0,
                      }}
                    >
                      Request This Style
                      <ExternalLink size={12} />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CUSTOM REQUEST CTA ─── */}
      <section
        className="relative z-10 py-24"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "#080810",
        }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="rivr-label mb-6 fade-up">Don't See Your Industry?</div>
              <h2
                className="rivr-heading mb-6 fade-up"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", transitionDelay: "0.1s" }}
              >
                We build for
                <br />
                <span className="rivr-accent">any sector.</span>
              </h2>
              <p className="rivr-body mb-8 fade-up" style={{ transitionDelay: "0.2s" }}>
                These prototypes are just a starting point. Every project we take on is
                custom-built from the ground up — no templates, no shortcuts.
              </p>
              <Link href="/contact">
                <button className="rivr-btn-primary fade-up" style={{ transitionDelay: "0.3s" }}>
                  Request a Custom Prototype
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {["Nonprofit", "Education", "Government", "Sports", "Entertainment", "Food & Beverage", "Architecture", "Fashion"].map((sector, i) => (
                <div
                  key={i}
                  className="rivr-card p-4 fade-up"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      color: "rgba(240,242,248,0.5)",
                    }}
                  >
                    {sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
