/*
 * RIVR Systems — Process Page
 * Design: "Signal" — Precision Noir Minimalism
 * Detailed workflow with scroll-driven reveals and 3D accents
 */

import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import WireframeGrid from "@/components/three/WireframeGrid";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { useIsMobile } from "@/hooks/useMobile";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    phase: "Discovery",
    duration: "Week 1",
    title: "We listen before we lead.",
    desc: "Every great project starts with deep understanding. We immerse ourselves in your business, your audience, and your goals. We ask uncomfortable questions — the ones that reveal what you actually need, not just what you asked for.",
    activities: [
      "Stakeholder interviews",
      "Competitive landscape analysis",
      "User research & persona development",
      "Technical audit of existing systems",
      "Goal-setting & success metrics definition",
    ],
  },
  {
    num: "02",
    phase: "Strategy",
    duration: "Week 2",
    title: "Clarity before creativity.",
    desc: "We translate insights into a clear strategic direction. Information architecture, content strategy, and technical planning all happen here — before a single pixel is designed. This is where we prevent expensive mistakes.",
    activities: [
      "Information architecture",
      "Content strategy & copywriting brief",
      "Technical stack selection",
      "Project roadmap & timeline",
      "Design direction presentation",
    ],
  },
  {
    num: "03",
    phase: "Design",
    duration: "Weeks 3–5",
    title: "Where vision becomes visual.",
    desc: "We design in high fidelity from day one. No low-res mockups, no placeholder content. You see exactly what you're getting — and we iterate until it's right. Every interaction, every animation, every state is considered.",
    activities: [
      "Moodboard & style exploration",
      "Component library creation",
      "Full-page design in Figma",
      "Responsive breakpoint design",
      "Prototype & interaction design",
    ],
  },
  {
    num: "04",
    phase: "Build",
    duration: "Weeks 5–10",
    title: "Precision engineering.",
    desc: "We build exactly what was designed — no shortcuts, no 'close enough.' Performance is baked in from the start: optimized assets, clean code, and rigorous testing across devices and browsers.",
    activities: [
      "Component development",
      "3D & animation implementation",
      "CMS integration & content entry",
      "Performance optimization",
      "Cross-browser & device testing",
    ],
  },
  {
    num: "05",
    phase: "Launch",
    duration: "Week 11",
    title: "Deployed with confidence.",
    desc: "Launch day is not the end — it's the beginning. We handle deployment, DNS configuration, analytics setup, and post-launch monitoring. We stay close for the first 30 days to ensure everything performs as expected.",
    activities: [
      "Staging environment review",
      "Performance benchmarking",
      "SEO & analytics configuration",
      "Production deployment",
      "30-day post-launch support",
    ],
  },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most projects run 8–12 weeks from kickoff to launch. Complex builds with custom 3D or extensive functionality may take longer. We'll give you a precise timeline during discovery.",
  },
  {
    q: "Do you work with clients remotely?",
    a: "Entirely. Our team is distributed and we've built a remote-first process that keeps communication tight and projects moving. We use async video updates, weekly syncs, and shared project boards.",
  },
  {
    q: "What if I need changes after launch?",
    a: "All projects include 30 days of post-launch support. For ongoing work, we offer retainer packages that give you priority access to our team.",
  },
  {
    q: "Can I be involved in the design process?",
    a: "Absolutely — we prefer it. We share work early and often, and we build in structured feedback rounds at every phase. Your input makes the work better.",
  },
];

export default function Process() {
  useScrollReveal();
  useRevealOnMount(300);
  const isMobile = useIsMobile();

  return (
    <div>
      {/* ─── PAGE HERO (white) ─── */}
      <section className="relative min-h-[60vh] flex flex-col justify-end overflow-hidden pb-16 md:pb-20" style={{ background: "#FFFFFF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, isMobile ? 5 : 4], fov: 60 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
            dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
            style={{ background: "transparent" }}
          >
            <WireframeGrid size={24} divisions={isMobile ? 12 : 22} speed={0.4} color="#4F46E5" opacity={0.12} />
            <ParticleField count={isMobile ? 100 : 250} size={0.008} color="#4F46E5" mouseInfluence={0.1} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 30%, rgba(248,249,250,0.6) 100%)" }}
        />

        <div className="container relative z-10 py-20">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Our Process</div>
          <h1
            className="rivr-display mb-6 fade-up"
            style={{ color: "#111118", transitionDelay: "0.1s", maxWidth: "680px" }}
          >
            How we turn<br />
            <span style={{ color: "#4F46E5" }}>ideas into impact.</span>
          </h1>
          <p
            className="rivr-body max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            A repeatable, battle-tested process that delivers exceptional results —
            every time, for every client.
          </p>
        </div>
      </section>

      {/* ─── PROCESS STEPS ─── */}
      <section className="relative z-10 py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div
                key={i}
                className="group fade-up"
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  borderTop: "1px solid rgba(0,0,0,0.08)",
                  padding: "3rem 0",
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                  {/* Phase indicator */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-4 mb-4">
                      <span
                        className="rivr-counter"
                        style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "rgba(79,70,229,0.15)" }}
                      >
                        {step.num}
                      </span>
                    </div>
                    <div
                      className="inline-block px-3 py-1 mb-2"
                      style={{
                        background: "rgba(79,70,229,0.08)",
                        border: "1px solid rgba(79,70,229,0.2)",
                      }}
                    >
                      <span className="rivr-label" style={{ fontSize: "0.65rem" }}>
                        {step.phase}
                      </span>
                    </div>
                    <p
                      className="rivr-label block"
                      style={{ fontSize: "0.6rem", color: "#6B7280" }}
                    >
                      {step.duration}
                    </p>
                  </div>

                  {/* Title + description */}
                  <div className="lg:col-span-5">
                    <h2
                      className="rivr-heading mb-4 transition-colors duration-300 group-hover:text-[#4F46E5]"
                      style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: "#111118" }}
                    >
                      {step.title}
                    </h2>
                    <p className="rivr-body">{step.desc}</p>
                  </div>

                  {/* Activities */}
                  <div className="lg:col-span-4">
                    <p className="rivr-label mb-4" style={{ fontSize: "0.6rem", color: "#6B7280" }}>
                      Key Activities
                    </p>
                    <ul className="space-y-2">
                      {step.activities.map((activity, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: "#4F46E5" }}
                          />
                          <span
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: "0.875rem",
                              color: "#4B5563",
                            }}
                          >
                            {activity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }} />
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="relative z-10 py-32" style={{ background: "#F8F9FA" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="rivr-label mb-6 fade-up">FAQ</div>
              <h2
                className="rivr-heading mb-6 fade-up"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", transitionDelay: "0.1s" }}
              >
                Questions we
                <br />
                <span className="rivr-accent">get asked a lot.</span>
              </h2>
              <p className="rivr-body fade-up" style={{ transitionDelay: "0.2s" }}>
                If you don't see your question here, just ask. We're an open book.
              </p>
            </div>

            <div className="space-y-0">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="fade-up py-6"
                  style={{
                    transitionDelay: `${i * 0.1}s`,
                    borderTop: "1px solid rgba(0,0,0,0.08)",
                  }}
                >
                  <h3
                    className="rivr-heading text-lg mb-3"
                    style={{ color: "#111118" }}
                  >
                    {faq.q}
                  </h3>
                  <p className="rivr-body text-sm">{faq.a}</p>
                </div>
              ))}
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#FFFFFF" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, isMobile ? 5 : 4], fov: 60 }}
            gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
            dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
            style={{ background: "transparent" }}
          >
            <FloatingOrb radius={isMobile ? 1 : 1.5} detail={2} position={[0, 0, -1]} speed={0.25} amplitude={0.18} color="#4F46E5" />
            <ParticleField count={isMobile ? 80 : 250} size={0.01} mouseInfluence={0.4} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.95) 75%)",
          }}
        />

        <div className="container relative z-10 text-center">
          <h2
            className="rivr-heading mb-6 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Ready to start your project?
          </h2>
          <p className="rivr-body mb-10 fade-up" style={{ transitionDelay: "0.1s" }}>
            The first conversation is free, and there's no obligation. Let's see if we're a good fit.
          </p>
          <Link href="/contact">
            <button className="rivr-btn-primary fade-up" style={{ transitionDelay: "0.2s" }}>
              Get Started
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
