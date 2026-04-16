/*
 * RIVR Systems — About Page v2
 * Design: "Signal" Light — White bg, Electric Indigo accent, refined type
 * Mobile-first layout
 */

import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import FloatingOrb from "@/components/three/FloatingOrb";
import ParticleField from "@/components/three/ParticleField";
import FluidMesh from "@/components/three/FluidMesh";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { useIsMobile } from "@/hooks/useMobile";
import { ArrowRight } from "lucide-react";

const values = [
  { num: "01", title: "Precision Over Volume", desc: "We take on fewer projects so we can give each one the attention it deserves. Every detail matters." },
  { num: "02", title: "Performance is Non-Negotiable", desc: "Beautiful and fast. We don't accept trade-offs between aesthetics and speed." },
  { num: "03", title: "Radical Transparency", desc: "No surprises. You'll always know where your project stands, what it costs, and why." },
  { num: "04", title: "Craft as Identity", desc: "We're not a factory. We're a studio. The difference shows in every pixel." },
];

const team = [
  { name: "Alex Rivera", role: "Founder & Creative Director", bio: "10 years building digital experiences for brands that refuse to be ordinary." },
  { name: "Jordan Kim", role: "Lead Developer", bio: "Obsessed with performance. If it loads slow, it doesn't ship." },
  { name: "Sam Chen", role: "Motion & 3D Designer", bio: "Turns static interfaces into living, breathing experiences." },
  { name: "Taylor Moore", role: "Brand Strategist", bio: "Helps brands find their voice and translate it into visual systems that endure." },
];

export default function About() {
  useScrollReveal();
  useRevealOnMount(300);
  const isMobile = useIsMobile();

  return (
    <div>
      {/* ─── HERO (white with 3D) ─── */}
      <section className="relative min-h-[65vh] flex flex-col justify-end overflow-hidden pb-16 md:pb-24" style={{ background: "#FFFFFF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, isMobile ? 5 : 4], fov: 60 }} gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }} dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}>
            <ParticleField count={isMobile ? 120 : 350} size={0.009} color="#4F46E5" />
            <FloatingOrb radius={isMobile ? 0.8 : 1.2} position={isMobile ? [0, 0.5, -1] : [2.5, 0.5, -1.5]} speed={0.25} amplitude={0.1} color="#4F46E5" />
          </Canvas>
        </div>
        <div className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 90% 70% at 50% 50%, transparent 30%, rgba(248,249,250,0.5) 100%)" }}
        />
        <div className="container relative z-10 pt-28">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>About RIVR Systems</div>
          <h1 className="rivr-display fade-up" style={{ color: "#111118", transitionDelay: "0.1s", maxWidth: "680px" }}>
            We build the internet's<br />
            <span style={{ color: "#4F46E5" }}>most deliberate</span><br />
            experiences.
          </h1>
        </div>
      </section>

      {/* ─── MISSION (white) ─── */}
      <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="rivr-label mb-4 fade-up">Our Mission</div>
              <h2 className="rivr-heading mb-5 fade-up" style={{ transitionDelay: "0.1s" }}>
                Websites that work<br />as hard as you do.
              </h2>
              <p className="rivr-body mb-4 fade-up" style={{ transitionDelay: "0.2s" }}>
                RIVR Systems was founded on a single belief: that a great website isn't a luxury —
                it's the most powerful business tool you own. We exist to build those tools.
              </p>
              <p className="rivr-body fade-up" style={{ transitionDelay: "0.3s" }}>
                We're a small, focused studio. We don't take on every project. We take on the right ones —
                and we see them through with the kind of care that only comes from a team that genuinely
                cares about outcomes, not just deliverables.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "2021", label: "Founded" },
                { val: "120+", label: "Projects Delivered" },
                { val: "98%", label: "Client Retention" },
                { val: "12", label: "Industries Served" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="fade-up p-6 border"
                  style={{
                    transitionDelay: `${i * 0.08}s`,
                    borderColor: "rgba(0,0,0,0.08)",
                    borderRadius: "4px",
                  }}
                >
                  <div className="rivr-counter mb-1">{stat.val}</div>
                  <div className="rivr-label" style={{ color: "#9CA3AF", fontSize: "0.6rem" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── VALUES (light gray) ─── */}
      <section className="py-20 md:py-28" style={{ background: "#F8F9FA" }}>
        <div className="container">
          <div className="rivr-label mb-4 fade-up">What We Stand For</div>
          <h2 className="rivr-heading mb-10 fade-up" style={{ transitionDelay: "0.1s", maxWidth: "420px" }}>
            Four principles.<br />No exceptions.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "rgba(0,0,0,0.08)" }}>
            {values.map((v, i) => (
              <div
                key={i}
                className="fade-up p-8 md:p-10 group cursor-default transition-colors duration-300 hover:bg-white"
                style={{ transitionDelay: `${i * 0.08}s`, background: "#F8F9FA" }}
              >
                <div className="rivr-label mb-3" style={{ color: "rgba(79,70,229,0.5)" }}>{v.num}</div>
                <h3 className="rivr-subheading mb-3 transition-colors duration-300 group-hover:text-[#4F46E5]" style={{ color: "#111118" }}>
                  {v.title}
                </h3>
                <p className="rivr-body" style={{ fontSize: "0.9rem" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM (white) ─── */}
      <section className="py-20 md:py-28" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="rivr-label mb-4 fade-up">The Studio</div>
          <h2 className="rivr-heading mb-10 fade-up" style={{ transitionDelay: "0.1s" }}>
            Small team.<br />Outsized results.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <div
                key={i}
                className="rivr-card p-6 fade-up"
                style={{ transitionDelay: `${i * 0.08}s`, borderRadius: "4px" }}
              >
                <div
                  className="w-11 h-11 rounded-full mb-5 flex items-center justify-center"
                  style={{ background: "rgba(79,70,229,0.08)", border: "1px solid rgba(79,70,229,0.18)" }}
                >
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#4F46E5" }}>
                  {member.name.split(" ").map((n: string) => n[0]).join("")}
                </span>
                </div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#111118", marginBottom: "0.25rem" }}>
                  {member.name}
                </h3>
                <div className="rivr-label mb-3" style={{ color: "#4F46E5", fontSize: "0.58rem" }}>{member.role}</div>
                <p className="rivr-body" style={{ fontSize: "0.87rem" }}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA (light indigo tint, with FluidMesh 3D) ─── */}
      <section className="relative py-20 md:py-24 text-center overflow-hidden" style={{ background: "#F5F4FF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, isMobile ? 4.5 : 3.5], fov: 55 }} gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }} dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}>
            <FluidMesh width={isMobile ? 4 : 6} height={isMobile ? 3 : 4} segments={isMobile ? 20 : 40} amplitude={0.18} speed={0.6} color="#4F46E5" wireframe />
            <ParticleField count={isMobile ? 80 : 180} size={0.006} color="#818CF8" />
          </Canvas>
        </div>
        <div className="absolute inset-0 z-1 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(245,244,255,0.25) 0%, rgba(245,244,255,0.92) 100%)" }} />
        <div className="container relative z-10">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Work With Us</div>
          <h2 className="rivr-heading mb-5 fade-up mx-auto" style={{ transitionDelay: "0.1s", color: "#111118", maxWidth: "480px" }}>
            Ready to build something worth showing?
          </h2>
          <div className="flex flex-wrap justify-center gap-3 fade-up" style={{ transitionDelay: "0.2s" }}>
            <Link href="/contact">
              <button className="rivr-btn-primary">Start a Project <ArrowRight size={14} /></button>
            </Link>
            <Link href="/our-work">
              <button className="rivr-btn-ghost">View Our Work</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
