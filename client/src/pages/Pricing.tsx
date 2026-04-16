/*
 * RIVR Systems — Pricing Page
 * Design: "Signal" — Precision Noir Minimalism
 * Tiered pricing with feature comparison, FAQ, and 3D accents
 */

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import FluidMesh from "@/components/three/FluidMesh";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight, Check, Minus } from "lucide-react";

const plans = [
  {
    name: "Launchpad",
    price: { monthly: 3500, project: 3500 },
    tagline: "For startups and small businesses ready to make their mark.",
    highlight: false,
    features: [
      "Up to 5 pages",
      "Custom visual design",
      "Responsive development",
      "Basic animations",
      "CMS integration",
      "SEO foundation",
      "2 rounds of revisions",
      "30-day support",
      null,
      null,
    ],
  },
  {
    name: "Signature",
    price: { monthly: 8500, project: 8500 },
    tagline: "For growing brands that demand a premium digital presence.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Up to 12 pages",
      "Custom visual design",
      "Responsive development",
      "Advanced animations & GSAP",
      "CMS integration",
      "SEO optimization",
      "3 rounds of revisions",
      "60-day support",
      "Custom 3D elements",
      "Performance audit",
    ],
  },
  {
    name: "Flagship",
    price: { monthly: null, project: null },
    tagline: "For enterprises and ambitious brands with no ceiling.",
    highlight: false,
    badge: "Custom",
    features: [
      "Unlimited pages",
      "Custom visual design",
      "Responsive development",
      "Full 3D & WebGL experience",
      "CMS integration",
      "SEO + analytics strategy",
      "Unlimited revisions",
      "90-day support",
      "Custom 3D scenes",
      "Dedicated project manager",
    ],
  },
];

const featureComparison = [
  { feature: "Custom Design", launchpad: true, signature: true, flagship: true },
  { feature: "Responsive Development", launchpad: true, signature: true, flagship: true },
  { feature: "CMS Integration", launchpad: true, signature: true, flagship: true },
  { feature: "SEO Optimization", launchpad: "Basic", signature: "Advanced", flagship: "Full Strategy" },
  { feature: "GSAP Animations", launchpad: false, signature: true, flagship: true },
  { feature: "Three.js / WebGL", launchpad: false, signature: "Accent elements", flagship: "Full scenes" },
  { feature: "Performance Audit", launchpad: false, signature: true, flagship: true },
  { feature: "Analytics Setup", launchpad: false, signature: true, flagship: true },
  { feature: "Post-Launch Support", launchpad: "30 days", signature: "60 days", flagship: "90 days" },
  { feature: "Dedicated PM", launchpad: false, signature: false, flagship: true },
  { feature: "Retainer Option", launchpad: false, signature: true, flagship: true },
];

const addOns = [
  { name: "Branding Package", price: "From $2,500", desc: "Logo, color system, typography, and brand guidelines." },
  { name: "E-Commerce Integration", price: "From $2,000", desc: "Shopify or custom cart with payment processing." },
  { name: "Monthly Retainer", price: "From $1,500/mo", desc: "Ongoing updates, new features, and priority support." },
  { name: "Motion & 3D Upgrade", price: "From $3,000", desc: "Full WebGL scenes, particle systems, and scroll storytelling." },
  { name: "Copywriting", price: "From $1,200", desc: "Professional copy for all pages, written by our strategist." },
  { name: "SEO Campaign", price: "From $800/mo", desc: "Ongoing SEO strategy, content, and reporting." },
];

export default function Pricing() {
  useScrollReveal();
  useRevealOnMount(300);
  const [billingType] = useState<"project">("project");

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
            <FluidMesh wireframe={true} width={10} height={7} segments={50} amplitude={0.2} />
            <ParticleField count={800} size={0.01} mouseInfluence={0.15} />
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
            Pricing
          </div>
          <h1
            className="rivr-display mb-8 fade-up"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", lineHeight: "0.95", transitionDelay: "0.1s" }}
          >
            <span style={{ color: "#F0F2F8" }}>Transparent</span>
            <br />
            <span className="gradient-text">pricing.</span>
            <br />
            <span style={{ color: "#F0F2F8" }}>Real value.</span>
          </h1>
          <p
            className="rivr-body text-lg max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            No hidden fees, no surprise invoices. Every engagement starts with a clear scope
            and a price you can plan around.
          </p>
        </div>
      </section>

      {/* ─── PRICING CARDS ─── */}
      <section className="relative z-10 py-24" style={{ background: "#030305" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className="relative fade-up"
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  border: plan.highlight
                    ? "1px solid rgba(77,255,191,0.4)"
                    : "1px solid rgba(255,255,255,0.07)",
                  background: plan.highlight
                    ? "rgba(14,14,26,0.95)"
                    : "rgba(8,8,16,0.8)",
                  padding: "2.5rem",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                {/* Glow for highlighted */}
                {plan.highlight && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: "0 0 60px rgba(77,255,191,0.08), inset 0 0 60px rgba(77,255,191,0.03)",
                    }}
                  />
                )}

                {/* Badge */}
                {plan.badge && (
                  <div className="mb-4">
                    <span
                      className="px-3 py-1 text-xs"
                      style={{
                        background: plan.highlight ? "#4DFFBF" : "rgba(255,255,255,0.08)",
                        color: plan.highlight ? "#030305" : "rgba(240,242,248,0.5)",
                        fontFamily: "'Space Mono', monospace",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        fontSize: "0.6rem",
                      }}
                    >
                      {plan.badge}
                    </span>
                  </div>
                )}

                <h3
                  className="rivr-heading text-2xl mb-2"
                  style={{ color: plan.highlight ? "#4DFFBF" : "#F0F2F8" }}
                >
                  {plan.name}
                </h3>
                <p className="rivr-body text-sm mb-6">{plan.tagline}</p>

                {/* Price */}
                <div className="mb-8">
                  {plan.price.project ? (
                    <div className="flex items-baseline gap-2">
                      <span
                        className="rivr-counter"
                        style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}
                      >
                        ${plan.price.project.toLocaleString()}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "0.7rem",
                          color: "rgba(240,242,248,0.3)",
                        }}
                      >
                        / project
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span
                        className="rivr-heading"
                        style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)", color: "#4DFFBF" }}
                      >
                        Custom
                      </span>
                      <p
                        className="rivr-body text-xs mt-1"
                        style={{ color: "rgba(240,242,248,0.4)" }}
                      >
                        Scoped to your project
                      </p>
                    </div>
                  )}
                </div>

                {/* CTA */}
                <Link href="/contact">
                  <button
                    className={plan.highlight ? "rivr-btn-primary w-full justify-center mb-8" : "rivr-btn-ghost w-full justify-center mb-8"}
                  >
                    {plan.price.project ? "Get Started" : "Request a Quote"}
                    <ArrowRight size={14} />
                  </button>
                </Link>

                {/* Features */}
                <div
                  className="pt-6"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <p className="rivr-label mb-4" style={{ fontSize: "0.6rem", color: "rgba(240,242,248,0.3)" }}>
                    Included
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3">
                        {feature ? (
                          <>
                            <Check size={12} style={{ color: "#4DFFBF", flexShrink: 0 }} />
                            <span
                              style={{
                                fontFamily: "'DM Sans', sans-serif",
                                fontSize: "0.875rem",
                                color: "rgba(240,242,248,0.65)",
                              }}
                            >
                              {feature}
                            </span>
                          </>
                        ) : (
                          <>
                            <Minus size={12} style={{ color: "rgba(255,255,255,0.15)", flexShrink: 0 }} />
                            <span
                              style={{
                                fontFamily: "'DM Sans', sans-serif",
                                fontSize: "0.875rem",
                                color: "rgba(240,242,248,0.2)",
                              }}
                            >
                              Not included
                            </span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMPARISON TABLE ─── */}
      <section className="relative z-10 py-24" style={{ background: "#080810" }}>
        <div className="container">
          <div className="rivr-label mb-6 fade-up">Feature Comparison</div>
          <h2
            className="rivr-heading mb-16 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", transitionDelay: "0.1s" }}
          >
            What's included,
            <br />
            <span className="rivr-accent">side by side.</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full fade-up" style={{ transitionDelay: "0.2s" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <th
                    className="text-left pb-4 pr-8"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.65rem",
                      color: "rgba(240,242,248,0.3)",
                      fontWeight: 400,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    Feature
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.name}
                      className="text-center pb-4 px-4"
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: "0.875rem",
                        color: plan.highlight ? "#4DFFBF" : "#F0F2F8",
                        fontWeight: 700,
                      }}
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((row, i) => (
                  <tr
                    key={i}
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                  >
                    <td
                      className="py-4 pr-8"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.875rem",
                        color: "rgba(240,242,248,0.6)",
                      }}
                    >
                      {row.feature}
                    </td>
                    {[row.launchpad, row.signature, row.flagship].map((val, j) => (
                      <td key={j} className="py-4 px-4 text-center">
                        {val === true ? (
                          <Check size={14} className="mx-auto" style={{ color: "#4DFFBF" }} />
                        ) : val === false ? (
                          <Minus size={14} className="mx-auto" style={{ color: "rgba(255,255,255,0.15)" }} />
                        ) : (
                          <span
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: "0.75rem",
                              color: "rgba(240,242,248,0.5)",
                            }}
                          >
                            {val}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── ADD-ONS ─── */}
      <section className="relative z-10 py-24" style={{ background: "#030305" }}>
        <div className="container">
          <div className="rivr-label mb-6 fade-up">Add-Ons</div>
          <h2
            className="rivr-heading mb-16 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", transitionDelay: "0.1s" }}
          >
            Extend your
            <br />
            <span className="rivr-accent">engagement.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addon, i) => (
              <div
                key={i}
                className="rivr-card p-6 fade-up"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3
                    className="rivr-heading text-lg"
                    style={{ color: "#F0F2F8" }}
                  >
                    {addon.name}
                  </h3>
                  <span
                    className="rivr-label flex-shrink-0 ml-4"
                    style={{ fontSize: "0.65rem", color: "#4DFFBF" }}
                  >
                    {addon.price}
                  </span>
                </div>
                <p className="rivr-body text-sm">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative z-10 py-32 overflow-hidden" style={{ background: "#080810" }}>
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: false, alpha: true }}
            style={{ background: "transparent" }}
          >
            <FloatingOrb radius={1.5} position={[0, 0, -1]} speed={0.25} amplitude={0.18} />
            <ParticleField count={500} size={0.01} mouseInfluence={0.3} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, #080810 80%)",
          }}
        />

        <div className="container relative z-10 text-center">
          <h2
            className="rivr-heading mb-6 fade-up"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Not sure which plan fits?
          </h2>
          <p className="rivr-body mb-10 fade-up" style={{ transitionDelay: "0.1s" }}>
            Tell us about your project and we'll recommend the right scope.
            No obligation, no pressure.
          </p>
          <Link href="/contact">
            <button className="rivr-btn-primary fade-up" style={{ transitionDelay: "0.2s" }}>
              Get a Custom Quote
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
