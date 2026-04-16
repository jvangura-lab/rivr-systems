/*
 * RIVR Systems — Pricing Page v3
 * Design: "Signal" Light — White bg, Electric Indigo accent, mobile-first
 * Fixed: white hero, readable card contrast, complete comparison table
 */

import { Canvas } from "@react-three/fiber";
import { Link } from "wouter";
import WireframeGrid from "@/components/three/WireframeGrid";
import ParticleField from "@/components/three/ParticleField";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { useIsMobile } from "@/hooks/useMobile";
import { Check, Minus, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Launchpad",
    badge: null as string | null,
    desc: "For startups and small businesses ready to make their mark.",
    price: "$3,500",
    unit: "/ project",
    features: [
      { text: "Up to 5 pages", included: true },
      { text: "Custom visual design", included: true },
      { text: "Responsive development", included: true },
      { text: "Basic animations", included: true },
      { text: "CMS integration", included: true },
      { text: "SEO foundation", included: true },
      { text: "2 rounds of revisions", included: true },
      { text: "30-day support", included: true },
      { text: "Custom 3D elements", included: false },
      { text: "Performance audit", included: false },
    ],
    cta: "Get Started",
    ctaHref: "/contact",
    highlight: false,
  },
  {
    name: "Signature",
    badge: "Most Popular" as string | null,
    desc: "For growing brands that demand a premium digital presence.",
    price: "$8,500",
    unit: "/ project",
    features: [
      { text: "Up to 12 pages", included: true },
      { text: "Custom visual design", included: true },
      { text: "Responsive development", included: true },
      { text: "Advanced animations & GSAP", included: true },
      { text: "CMS integration", included: true },
      { text: "SEO optimization", included: true },
      { text: "3 rounds of revisions", included: true },
      { text: "60-day support", included: true },
      { text: "Custom 3D elements", included: true },
      { text: "Performance audit", included: true },
    ],
    cta: "Get Started",
    ctaHref: "/contact",
    highlight: true,
  },
  {
    name: "Flagship",
    badge: "Enterprise" as string | null,
    desc: "For enterprises and ambitious brands with no ceiling.",
    price: "Custom",
    unit: "Scoped to your project",
    features: [
      { text: "Unlimited pages", included: true },
      { text: "Custom visual design", included: true },
      { text: "Responsive development", included: true },
      { text: "Full 3D & WebGL experience", included: true },
      { text: "CMS integration", included: true },
      { text: "SEO + analytics strategy", included: true },
      { text: "Unlimited revisions", included: true },
      { text: "90-day support", included: true },
      { text: "Custom 3D scenes", included: true },
      { text: "Dedicated project manager", included: true },
    ],
    cta: "Request a Quote",
    ctaHref: "/contact",
    highlight: false,
  },
];

const comparisonRows = [
  { feature: "Custom Design", launchpad: true as boolean | string, signature: true as boolean | string, flagship: true as boolean | string },
  { feature: "Responsive Development", launchpad: true, signature: true, flagship: true },
  { feature: "CMS Integration", launchpad: true, signature: true, flagship: true },
  { feature: "SEO Optimization", launchpad: "Basic", signature: "Advanced", flagship: "Full Strategy" },
  { feature: "GSAP Animations", launchpad: false, signature: true, flagship: true },
  { feature: "Three.js / WebGL", launchpad: false, signature: "Accents", flagship: "Full scenes" },
  { feature: "Performance Audit", launchpad: false, signature: true, flagship: true },
  { feature: "Analytics Setup", launchpad: false, signature: true, flagship: true },
  { feature: "Post-Launch Support", launchpad: "30 days", signature: "60 days", flagship: "90 days" },
  { feature: "Dedicated PM", launchpad: false, signature: false, flagship: true },
  { feature: "Retainer Option", launchpad: false, signature: true, flagship: true },
];

const addons = [
  { name: "Branding Package", price: "From $2,500", desc: "Logo, color system, typography, and brand guidelines." },
  { name: "E-Commerce Integration", price: "From $2,000", desc: "Shopify or custom cart with payment processing." },
  { name: "Monthly Retainer", price: "From $1,500/mo", desc: "Ongoing updates, new features, and priority support." },
  { name: "Motion & 3D Upgrade", price: "From $3,000", desc: "Full WebGL scenes, particle systems, and scroll storytelling." },
  { name: "Copywriting", price: "From $1,200", desc: "Professional copy for all pages, written by our strategist." },
  { name: "SEO Campaign", price: "From $800/mo", desc: "Ongoing SEO strategy, content, and reporting." },
];

function CellValue({ val }: { val: boolean | string }) {
  if (val === true) return <Check size={15} style={{ color: "#4F46E5", margin: "0 auto", display: "block" }} />;
  if (val === false) return <Minus size={14} style={{ color: "#D1D5DB", margin: "0 auto", display: "block" }} />;
  return (
    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#6B7280" }}>
      {val as string}
    </span>
  );
}

export default function Pricing() {
  useScrollReveal();
  useRevealOnMount(300);
  const isMobile = useIsMobile();

  return (
    <div>
      {/* ─── PAGE HERO (white) ─── */}
      <section
        className="relative min-h-[52vh] flex flex-col justify-end overflow-hidden pb-16 md:pb-20"
        style={{ background: "#FFFFFF" }}
      >
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, isMobile ? 5 : 4], fov: 60 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
            dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
            style={{ background: "transparent" }}
          >
            <WireframeGrid size={24} divisions={isMobile ? 12 : 20} speed={0.3} color="#4F46E5" opacity={0.1} />
            <ParticleField count={isMobile ? 100 : 250} size={0.007} color="#4F46E5" mouseInfluence={0.08} />
          </Canvas>
        </div>
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 30%, rgba(248,249,250,0.65) 100%)" }}
        />
        <div className="container relative z-10 py-20">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Pricing</div>
          <h1
            className="rivr-display mb-6 fade-up"
            style={{ color: "#111118", transitionDelay: "0.1s", maxWidth: "680px" }}
          >
            Transparent pricing.<br />
            <span style={{ color: "#4F46E5" }}>Real value.</span>
          </h1>
          <p
            className="rivr-body max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            No hidden fees, no surprise invoices. Every engagement starts with a
            clear scope and a price you can plan around.
          </p>
        </div>
      </section>

      {/* ─── PLAN CARDS ─── */}
      <section className="py-20 md:py-24" style={{ background: "#FAFAFA" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className="fade-up relative flex flex-col"
                style={{
                  transitionDelay: `${i * 0.1}s`,
                  background: plan.highlight ? "#4F46E5" : "#FFFFFF",
                  border: plan.highlight ? "none" : "1px solid rgba(0,0,0,0.09)",
                  borderRadius: "4px",
                  padding: "2rem",
                  boxShadow: plan.highlight
                    ? "0 20px 60px rgba(79,70,229,0.25)"
                    : "0 2px 16px rgba(0,0,0,0.05)",
                }}
              >
                {/* Badge */}
                {plan.badge && (
                  <div
                    style={{
                      display: "inline-block",
                      padding: "3px 10px",
                      marginBottom: "1rem",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.6rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      background: plan.highlight ? "rgba(255,255,255,0.2)" : "rgba(79,70,229,0.08)",
                      color: plan.highlight ? "#FFFFFF" : "#4F46E5",
                      borderRadius: "2px",
                      width: "fit-content",
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Plan name */}
                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.5rem",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: plan.highlight ? "#FFFFFF" : "#111118",
                    marginBottom: "0.5rem",
                  }}
                >
                  {plan.name}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.85rem",
                    color: plan.highlight ? "rgba(255,255,255,0.8)" : "#6B7280",
                    lineHeight: 1.6,
                    marginBottom: "1.5rem",
                  }}
                >
                  {plan.desc}
                </p>

                {/* Price */}
                <div style={{ marginBottom: "1.75rem" }}>
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 800,
                      fontSize: "2.5rem",
                      letterSpacing: "-0.01em",
                      color: plan.highlight ? "#FFFFFF" : "#111118",
                    }}
                  >
                    {plan.price}
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.8rem",
                      color: plan.highlight ? "rgba(255,255,255,0.6)" : "#9CA3AF",
                      marginLeft: "6px",
                    }}
                  >
                    {plan.unit}
                  </span>
                </div>

                {/* CTA */}
                <Link href={plan.ctaHref}>
                  <button
                    style={{
                      width: "100%",
                      padding: "0.75rem 1.5rem",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.7rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      transition: "all 0.25s",
                      marginBottom: "1.75rem",
                      background: plan.highlight ? "#FFFFFF" : "#4F46E5",
                      color: plan.highlight ? "#4F46E5" : "#FFFFFF",
                      border: "none",
                      borderRadius: "2px",
                    }}
                  >
                    {plan.cta} <ArrowRight size={13} />
                  </button>
                </Link>

                {/* Divider */}
                <div
                  style={{
                    height: "1px",
                    background: plan.highlight ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.07)",
                    marginBottom: "1.5rem",
                  }}
                />

                {/* Features label */}
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.55rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: plan.highlight ? "rgba(255,255,255,0.5)" : "#9CA3AF",
                    marginBottom: "0.875rem",
                  }}
                >
                  Included
                </div>

                {/* Features list */}
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.83rem",
                        color: f.included
                          ? (plan.highlight ? "#FFFFFF" : "#374151")
                          : (plan.highlight ? "rgba(255,255,255,0.35)" : "#C4C9D4"),
                      }}
                    >
                      {f.included ? (
                        <Check
                          size={13}
                          style={{ color: plan.highlight ? "#A5F3FC" : "#4F46E5", flexShrink: 0 }}
                        />
                      ) : (
                        <Minus
                          size={13}
                          style={{ color: plan.highlight ? "rgba(255,255,255,0.25)" : "#D1D5DB", flexShrink: 0 }}
                        />
                      )}
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMPARISON TABLE ─── */}
      <section className="py-20 md:py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="mb-12 fade-up">
            <div className="rivr-label mb-3" style={{ color: "#4F46E5" }}>Feature Comparison</div>
            <h2 className="rivr-heading" style={{ color: "#111118", maxWidth: "480px" }}>
              What's included,<br />
              <span style={{ color: "#4F46E5" }}>side by side.</span>
            </h2>
          </div>

          <div className="overflow-x-auto fade-up" style={{ transitionDelay: "0.1s" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "560px" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "0.75rem 1rem 0.75rem 0",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.6rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#9CA3AF",
                      width: "40%",
                    }}
                  >
                    Feature
                  </th>
                  {(["Launchpad", "Signature", "Flagship"] as const).map((col) => (
                    <th
                      key={col}
                      style={{
                        textAlign: "center",
                        padding: "0.75rem 0.5rem",
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: col === "Signature" ? "#4F46E5" : "#111118",
                        width: "20%",
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      borderBottom: "1px solid rgba(0,0,0,0.05)",
                      background: i % 2 === 0 ? "transparent" : "rgba(79,70,229,0.02)",
                    }}
                  >
                    <td
                      style={{
                        padding: "0.875rem 1rem 0.875rem 0",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.85rem",
                        color: "#374151",
                      }}
                    >
                      {row.feature}
                    </td>
                    <td style={{ textAlign: "center", padding: "0.875rem 0.5rem" }}>
                      <CellValue val={row.launchpad} />
                    </td>
                    <td style={{ textAlign: "center", padding: "0.875rem 0.5rem" }}>
                      <CellValue val={row.signature} />
                    </td>
                    <td style={{ textAlign: "center", padding: "0.875rem 0.5rem" }}>
                      <CellValue val={row.flagship} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── ADD-ONS ─── */}
      <section className="py-20 md:py-24" style={{ background: "#FAFAFA" }}>
        <div className="container">
          <div className="mb-12 fade-up">
            <div className="rivr-label mb-3" style={{ color: "#4F46E5" }}>Add-Ons</div>
            <h2 className="rivr-heading" style={{ color: "#111118", maxWidth: "480px" }}>
              Extend your<br />
              <span style={{ color: "#4F46E5" }}>engagement.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {addons.map((addon, i) => (
              <div
                key={i}
                className="fade-up"
                style={{
                  transitionDelay: `${i * 0.06}s`,
                  background: "#FFFFFF",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "4px",
                  padding: "1.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    letterSpacing: "0.03em",
                    textTransform: "uppercase",
                    color: "#111118",
                    marginBottom: "0.25rem",
                  }}
                >
                  {addon.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#4F46E5",
                    marginBottom: "0.75rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {addon.price}
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.83rem",
                    color: "#6B7280",
                    lineHeight: 1.6,
                  }}
                >
                  {addon.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 md:py-24" style={{ background: "#F5F4FF" }}>
        <div className="container text-center">
          <div className="rivr-label mb-4 fade-up" style={{ color: "#4F46E5" }}>Custom Scope</div>
          <h2
            className="rivr-heading mb-5 fade-up mx-auto"
            style={{ transitionDelay: "0.1s", color: "#111118", maxWidth: "520px" }}
          >
            Not sure which<br />plan fits?
          </h2>
          <p
            className="rivr-body mb-8 fade-up mx-auto"
            style={{ transitionDelay: "0.2s", maxWidth: "400px" }}
          >
            Tell us about your project and we'll recommend the right scope.
            No obligation, no pressure.
          </p>
          <div className="flex flex-wrap justify-center gap-3 fade-up" style={{ transitionDelay: "0.3s" }}>
            <Link href="/contact">
              <button className="rivr-btn-primary">Get a Custom Quote <ArrowRight size={14} /></button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
