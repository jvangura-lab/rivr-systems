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
            <WireframeGrid size={24} divisions={25} speed={0.4} />
            <ParticleField count={600} size={0.01} mouseInfluence={0.1} />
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
            Our Process
          </div>
          <h1
            className="rivr-display mb-8 fade-up"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", lineHeight: "0.95", transitionDelay: "0.1s" }}
          >
            <span style={{ color: "#F0F2F8" }}>How we turn</span>
            <br />
            <span className="gradient-text">ideas into impact.</span>
          </h1>
          <p
            className="rivr-body text-lg max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            A repeatable, battle-tested process that delivers exceptional results —
            every time, for every client.
          </p>
        </div>
      </section>

      {/* ─── PROCESS STEPS ─── */}
      <section className="relative z-10 py-24" style={{ background: "#030305" }}>
        <div className="container">
          <div className="space-y-0">
            {steps.map((step, i) => (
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
                  {/* Phase indicator */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-4 mb-4">
                      <span
                        className="rivr-counter"
                        style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "rgba(77,255,191,0.15)" }}
                      >
                        {step.num}
                      </span>
                    </div>
                    <div
                      className="inline-block px-3 py-1 mb-2"
                      style={{
                        background: "rgba(77,255,191,0.08)",
                        border: "1px solid rgba(77,255,191,0.2)",
                      }}
                    >
                      <span className="rivr-label" style={{ fontSize: "0.65rem" }}>
                        {step.phase}
                      </span>
                    </div>
                    <p
                      className="rivr-label block"
                      style={{ fontSize: "0.6rem", color: "rgba(240,242,248,0.25)" }}
                    >
                      {step.duration}
                    </p>
                  </div>

                  {/* Title + description */}
                  <div className="lg:col-span-5">
                    <h2
                      className="rivr-heading mb-4 transition-colors duration-300 group-hover:text-[#4DFFBF]"
                      style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: "#F0F2F8" }}
                    >
                      {step.title}
                    </h2>
                    <p className="rivr-body">{step.desc}</p>
                  </div>

                  {/* Activities */}
                  <div className="lg:col-span-4">
                    <p className="rivr-label mb-4" style={{ fontSize: "0.6rem", color: "rgba(240,242,248,0.3)" }}>
                      Key Activities
                    </p>
                    <ul className="space-y-2">
                      {step.activities.map((activity, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: "#4DFFBF" }}
                          />
                          <span
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: "0.875rem",
                              color: "rgba(240,242,248,0.55)",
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
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="relative z-10 py-32" style={{ background: "#080810" }}>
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
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <h3
                    className="rivr-heading text-lg mb-3"
                    style={{ color: "#F0F2F8" }}
                  >
                    {faq.q}
                  </h3>
                  <p className="rivr-body text-sm">{faq.a}</p>
                </div>
              ))}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#030305" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: false, alpha: true }}
            style={{ background: "transparent" }}
          >
            <FloatingOrb radius={1.5} position={[0, 0, -1]} speed={0.25} amplitude={0.18} />
            <ParticleField count={500} size={0.01} mouseInfluence={0.4} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, #030305 80%)",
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
