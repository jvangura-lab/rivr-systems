/*
 * RIVR Systems — About Page
 * Design: "Signal" — Precision Noir Minimalism
 * Mission, values, team, and 3D visual accent
 */

import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import FloatingOrb from "@/components/three/FloatingOrb";
import ParticleField from "@/components/three/ParticleField";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

const values = [
  {
    num: "01",
    title: "Precision Over Speed",
    desc: "We take the time to understand before we build. Every decision is deliberate, every line of code intentional.",
  },
  {
    num: "02",
    title: "Craft as Standard",
    desc: "Good enough isn't in our vocabulary. We hold every project to the standard we'd set for our own brand.",
  },
  {
    num: "03",
    title: "Outcomes, Not Outputs",
    desc: "We measure success by what changes for your business — not by deliverables checked off a list.",
  },
  {
    num: "04",
    title: "Radical Transparency",
    desc: "You'll always know where your project stands. No surprises, no hidden costs, no agency doublespeak.",
  },
];

const team = [
  {
    name: "Alex Rivera",
    role: "Founder & Creative Director",
    bio: "10 years shaping digital experiences for Fortune 500 brands and ambitious startups alike.",
  },
  {
    name: "Jordan Kim",
    role: "Lead Developer",
    bio: "Full-stack engineer with a passion for performance. If it can be faster, it will be.",
  },
  {
    name: "Sam Chen",
    role: "Motion & 3D Designer",
    bio: "Turns static interfaces into living environments. Specializes in Three.js and GSAP.",
  },
  {
    name: "Taylor Moore",
    role: "Brand Strategist",
    bio: "Helps brands find their voice and translate it into visual systems that endure.",
  },
];

export default function About() {
  useScrollReveal();
  useRevealOnMount(300);

  return (
    <div className="relative pt-20" style={{ background: "#030305" }}>
      {/* ─── PAGE HERO ─── */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        {/* 3D background */}
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ParticleField count={1200} size={0.01} mouseInfluence={0.2} />
            <FloatingOrb radius={1.8} position={[3, 0, -2]} speed={0.25} amplitude={0.15} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 60% 50%, transparent 0%, #030305 80%)",
          }}
        />

        <div className="container relative z-10 py-20">
          <div className="rivr-label mb-6 fade-up flex items-center gap-3">
            <span className="glow-rule" style={{ width: "30px" }} />
            About RIVR Systems
          </div>
          <h1
            className="rivr-display mb-8 fade-up"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", lineHeight: "0.95", transitionDelay: "0.1s" }}
          >
            <span style={{ color: "#F0F2F8" }}>We exist to</span>
            <br />
            <span className="gradient-text">raise the bar.</span>
          </h1>
          <p
            className="rivr-body text-lg max-w-2xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            RIVR Systems was founded on a single conviction: the internet deserves better.
            Better design, better code, better thinking. We're a studio that refuses to
            settle — and we build for clients who feel the same way.
          </p>
        </div>
      </section>

      {/* ─── MISSION ─── */}
      <section className="relative z-10 py-32" style={{ background: "#080810" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="rivr-label mb-6 fade-up">Our Mission</div>
              <h2
                className="rivr-heading mb-8 fade-up"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", transitionDelay: "0.1s" }}
              >
                Build the internet's
                <br />
                <span className="rivr-accent">finest experiences.</span>
              </h2>
              <p className="rivr-body mb-6 fade-up" style={{ transitionDelay: "0.2s" }}>
                Every project we take on is an opportunity to set a new benchmark.
                We combine obsessive attention to craft with deep technical expertise
                to deliver work that doesn't just look exceptional — it performs.
              </p>
              <p className="rivr-body fade-up" style={{ transitionDelay: "0.3s" }}>
                From concept to launch, we're your creative and technical partner.
                We think strategically, design boldly, and build with precision.
              </p>
            </div>

            {/* Stats block */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { val: "2021", label: "Founded" },
                { val: "120+", label: "Projects Delivered" },
                { val: "98%", label: "Client Retention Rate" },
                { val: "12", label: "Industries Served" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rivr-card p-8 fade-up"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="rivr-counter mb-2" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                    {stat.val}
                  </div>
                  <div className="rivr-label" style={{ fontSize: "0.65rem", color: "rgba(240,242,248,0.4)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#030305" }}>
        <span className="rivr-section-num" style={{ top: "-2rem", left: "-2rem" }}>02</span>

        <div className="container">
          <div className="rivr-label mb-6 fade-up">How We Think</div>
          <h2
            className="rivr-heading mb-16 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", transitionDelay: "0.1s" }}
          >
            Principles that guide
            <br />
            <span className="rivr-accent">every decision.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {values.map((value, i) => (
              <div
                key={i}
                className="group fade-up p-8"
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  border: "1px solid rgba(255,255,255,0.07)",
                  marginTop: i > 0 ? "-1px" : "0",
                  marginLeft: i % 2 !== 0 ? "-1px" : "0",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(77,255,191,0.03)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                <span className="rivr-label mb-4 block" style={{ fontSize: "0.65rem", color: "rgba(77,255,191,0.4)" }}>
                  {value.num}
                </span>
                <h3
                  className="rivr-heading text-xl mb-3 transition-colors duration-300 group-hover:text-[#4DFFBF]"
                  style={{ color: "#F0F2F8" }}
                >
                  {value.title}
                </h3>
                <p className="rivr-body text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section className="relative z-10 py-32" style={{ background: "#080810" }}>
        <div className="container">
          <div className="rivr-label mb-6 fade-up">The Team</div>
          <h2
            className="rivr-heading mb-16 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", transitionDelay: "0.1s" }}
          >
            Small by design.
            <br />
            <span className="rivr-accent">Exceptional by necessity.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="rivr-card p-6 fade-up"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Avatar placeholder */}
                <div
                  className="w-14 h-14 mb-5 flex items-center justify-center"
                  style={{
                    background: "rgba(77,255,191,0.08)",
                    border: "1px solid rgba(77,255,191,0.2)",
                  }}
                >
                  <span
                    className="rivr-heading text-xl"
                    style={{ color: "#4DFFBF" }}
                  >
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3
                  className="rivr-heading text-lg mb-1"
                  style={{ color: "#F0F2F8" }}
                >
                  {member.name}
                </h3>
                <p className="rivr-label mb-3" style={{ fontSize: "0.6rem" }}>
                  {member.role}
                </p>
                <p className="rivr-body text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        className="relative z-10 py-24"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "#030305",
        }}
      >
        <div className="container text-center">
          <h2
            className="rivr-heading mb-6 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Want to work with us?
          </h2>
          <p className="rivr-body mb-8 fade-up" style={{ transitionDelay: "0.1s" }}>
            We're selective about the projects we take on — which means yours gets our full attention.
          </p>
          <Link href="/contact">
            <button className="rivr-btn-primary fade-up" style={{ transitionDelay: "0.2s" }}>
              Get in Touch
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
