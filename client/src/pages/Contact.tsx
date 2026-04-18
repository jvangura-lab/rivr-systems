/*
 * RIVR Systems — Contact Page
 * Design: "Signal" — Precision Noir Minimalism
 * Interactive contact form connected to Formspree endpoint: https://formspree.io/f/mpqovyvp
 */

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import FluidMesh from "@/components/three/FluidMesh";
import WireframeGrid from "@/components/three/WireframeGrid";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { useIsMobile } from "@/hooks/useMobile";
import { ArrowRight, Mail, MapPin, Clock, Loader2, Sparkles, Check, X } from "lucide-react";
import { trpc } from "@/lib/trpc";

const FORMSPREE_URL = "https://formspree.io/f/mpqovyvp";

const projectTypes = [
  "Launchpad",
  "Scale",
  "Enterprise",
];

const budgets = [
  "$500",
  "$500-$1,500",
  "$1,500 – $3,000",
  "$3,000-$10,000+",
  "Let's Discuss",
];

export default function Contact() {
  useScrollReveal();
  useRevealOnMount(300);
  const isMobile = useIsMobile();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  // AI text enhancer state
  const [enhancedPreview, setEnhancedPreview] = useState<string | null>(null);
  const [enhanceError, setEnhanceError] = useState<string | null>(null);

  const enhanceMutation = trpc.contact.enhanceMessage.useMutation({
    onSuccess: (data) => {
      setEnhancedPreview(data.enhanced);
      setEnhanceError(null);
    },
    onError: (err) => {
      setEnhanceError(err.message || "Enhancement failed. Please try again.");
    },
  });

  const handleEnhance = () => {
    setEnhancedPreview(null);
    setEnhanceError(null);
    enhanceMutation.mutate({ message: formState.message });
  };

  const acceptEnhancement = () => {
    if (enhancedPreview) {
      setFormState(s => ({ ...s, message: enhancedPreview }));
      setEnhancedPreview(null);
    }
  };

  const discardEnhancement = () => {
    setEnhancedPreview(null);
    setEnhanceError(null);
  };

  const notifyOwnerMutation = trpc.system.notifyOwner.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          company: formState.company || "(not provided)",
          projectType: formState.projectType || "(not specified)",
          budget: formState.budget || "(not specified)",
          message: formState.message,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        // Notify owner of new form submission
        notifyOwnerMutation.mutate({
          title: `New Contact Form Submission from ${formState.name}`,
          content: `Project Type: ${formState.projectType || "Not specified"}\nBudget: ${formState.budget || "Not specified"}\nCompany: ${formState.company || "Not provided"}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`,
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(
          (data as { error?: string }).error ||
          "Something went wrong. Please try again or email us directly."
        );
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = (field: string) => ({
    width: "100%",
    background: focused === field ? "rgba(79,70,229,0.04)" : "#F9FAFB",
    border: `1px solid ${focused === field ? "rgba(79,70,229,0.5)" : "rgba(0,0,0,0.1)"}`,
    padding: "0.875rem 1rem",
    color: "#111118",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    transition: "all 0.3s",
    borderRadius: 0,
  });

  const labelStyle = {
    display: "block",
    marginBottom: "0.5rem",
    fontFamily: "'Space Mono', monospace",
    fontSize: "0.6rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "#9CA3AF",
  };

  return (
    <div>
      {/* ─── PAGE HERO (dark cinematic) ─── */}
      <section
        className="relative min-h-[72vh] flex flex-col justify-center overflow-hidden"
        style={{ background: "#07070F" }}
      >
        {/* Deep space 3D canvas */}
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, isMobile ? 5 : 4.5], fov: 65 }}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
            dpr={Math.min(window.devicePixelRatio, 2)}
            style={{ background: "transparent" }}
          >
            {/* Dense star-like particle field */}
            <ParticleField count={isMobile ? 500 : 900} size={0.004} color="#818CF8" mouseInfluence={0.08} />
            {/* Fluid wireframe mesh — deep indigo */}
            <FluidMesh wireframe={true} width={isMobile ? 8 : 14} height={isMobile ? 5 : 8} segments={isMobile ? 40 : 60} amplitude={0.22} color="#4F46E5" />
            {/* Large glowing orb — right side */}
            <FloatingOrb radius={isMobile ? 1.0 : 1.8} detail={4} position={isMobile ? [1.2, 0.3, -1.5] : [3.8, 0.2, -2.5]} speed={0.18} amplitude={0.12} color="#6366F1" />
            {/* Small accent orb — left */}
            <FloatingOrb radius={isMobile ? 0.35 : 0.55} detail={3} position={isMobile ? [-1.4, -0.8, -0.5] : [-3.2, -1.2, -0.5]} speed={0.38} amplitude={0.2} color="#A5B4FC" />
            {/* Wireframe grid landscape */}
            <WireframeGrid color="#4F46E5" opacity={0.07} />
          </Canvas>
        </div>

        {/* Radial vignette — dark edges, bright center */}
        <div
          className="absolute inset-0 z-1 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 20%, rgba(7,7,15,0.55) 70%, rgba(7,7,15,0.92) 100%)",
          }}
        />

        {/* Horizontal scan line accent */}
        <div
          className="absolute left-0 right-0 z-2 pointer-events-none"
          style={{
            top: "50%",
            height: "1px",
            background: "linear-gradient(90deg, transparent 0%, rgba(79,70,229,0.18) 20%, rgba(99,102,241,0.35) 50%, rgba(79,70,229,0.18) 80%, transparent 100%)",
          }}
        />

        {/* Hero content */}
        <div className="container relative z-10 py-24 md:py-32">
          <div
            className="rivr-label mb-5 fade-up flex items-center gap-3"
            style={{ color: "#818CF8", transitionDelay: "0.05s" }}
          >
            <span
              style={{
                display: "inline-block",
                width: "2rem",
                height: "1px",
                background: "#4F46E5",
              }}
            />
            Contact
          </div>
          <h1
            className="rivr-display mb-6 fade-up"
            style={{
              color: "#F9FAFB",
              transitionDelay: "0.12s",
              maxWidth: "700px",
              textShadow: "0 0 80px rgba(99,102,241,0.25)",
            }}
          >
            Let's{" "}
            <span
              style={{
                color: "#818CF8",
                textShadow: "0 0 40px rgba(129,140,248,0.5)",
              }}
            >
              build.
            </span>
          </h1>
          <p
            className="rivr-body max-w-xl fade-up"
            style={{ transitionDelay: "0.22s", color: "rgba(249,250,251,0.65)", fontSize: "1rem" }}
          >
            Tell us about your project. We'll respond within one business day with
            our recommendations and next steps.
          </p>

          {/* Scroll cue */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 fade-up"
            style={{ transitionDelay: "0.4s" }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.55rem",
                letterSpacing: "0.15em",
                color: "rgba(129,140,248,0.5)",
                textTransform: "uppercase",
              }}
            >
              Scroll
            </span>
            <div
              style={{
                width: "1px",
                height: "2rem",
                background: "linear-gradient(to bottom, rgba(79,70,229,0.6), transparent)",
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </section>

      {/* ─── CONTACT FORM + INFO ─── */}
      <section className="relative z-10 py-24" style={{ background: "#FFFFFF" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <div className="space-y-8 lg:sticky lg:top-32">
                <div className="fade-up">
                  <div className="rivr-label mb-4" style={{ fontSize: "0.6rem" }}>Get In Touch</div>
                  <p className="rivr-body">
                    Every client gets our full attention. If you're serious about building something exceptional,
                    we want to hear from you.
                  </p>
                </div>

                <div
                  className="space-y-6 pt-8 fade-up"
                  style={{
                    borderTop: "1px solid rgba(0,0,0,0.08)",
                    transitionDelay: "0.1s",
                  }}
                >
                  {[
                    {
                      icon: <Mail size={14} style={{ color: "#4F46E5" }} />,
                      label: "Email",
                      value: "jonas@rivrsystems.com",
                    },
                    {
                      icon: <MapPin size={14} style={{ color: "#4F46E5" }} />,
                      label: "Location",
                      value: "Based in Jacksonville. Serving businesses Worldwide.",
                    },
                    {
                      icon: <Clock size={14} style={{ color: "#4F46E5" }} />,
                      label: "Response Time",
                      value: "Within 1 business day",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div
                        className="w-8 h-8 flex items-center justify-center flex-shrink-0"
                        style={{
                          background: "rgba(79,70,229,0.08)",
                          border: "1px solid rgba(79,70,229,0.15)",
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="rivr-label mb-1" style={{ fontSize: "0.6rem" }}>{item.label}</p>
                        <p
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: "0.9rem",
                            color: "#374151",
                          }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini 3D canvas */}
                <div
                  className="relative overflow-hidden fade-up"
                  style={{
                    height: "200px",
                    border: "1px solid rgba(0,0,0,0.08)",
                    transitionDelay: "0.2s",
                  }}
                >
                  <Canvas
                    camera={{ position: [0, 0, 3], fov: 50 }}
                    gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                    dpr={Math.min(window.devicePixelRatio, 2)}
                    style={{ background: "transparent" }}
                  >
                    <FloatingOrb radius={0.8} detail={3} position={[0, 0, 0]} speed={0.4} amplitude={0.2} color="#4F46E5" />
                    <ParticleField count={isMobile ? 120 : 150} size={0.015} mouseInfluence={0.5} />
                  </Canvas>
                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{ background: "rgba(248,249,250,0.7)" }}
                  >
                    <span
                      className="rivr-label text-center"
                      style={{ fontSize: "0.6rem", color: "rgba(79,70,229,0.5)" }}
                    >
                      RIVR Systems
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 fade-up" style={{ transitionDelay: "0.15s" }}>
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center text-center py-20"
                  style={{
                    border: "1px solid rgba(79,70,229,0.2)",
                    background: "rgba(79,70,229,0.03)",
                    minHeight: "500px",
                  }}
                >
                  <div
                    className="w-16 h-16 flex items-center justify-center mb-6"
                    style={{
                      background: "rgba(79,70,229,0.1)",
                      border: "1px solid rgba(79,70,229,0.3)",
                    }}
                  >
                    <ArrowRight size={24} style={{ color: "#4F46E5" }} />
                  </div>
                  <h3
                    className="rivr-heading text-2xl mb-4"
                    style={{ color: "#111118" }}
                  >
                    Message received.
                  </h3>
                  <p className="rivr-body max-w-sm">
                    We'll review your project details and get back to you within one business day.
                    We're looking forward to learning more.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label style={labelStyle}>Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Johnson"
                        value={formState.name}
                        onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("name")}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formState.email}
                        onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("email")}
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label style={labelStyle}>Company / Organization</label>
                    <input
                      type="text"
                      placeholder="Acme Corp (optional)"
                      value={formState.company}
                      onChange={e => setFormState(s => ({ ...s, company: e.target.value }))}
                      onFocus={() => setFocused("company")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("company")}
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label style={labelStyle}>Project Type *</label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormState(s => ({ ...s, projectType: type }))}
                          className="px-4 py-2 text-sm transition-all duration-200"
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            background: formState.projectType === type ? "#4F46E5" : "transparent",
                            color: formState.projectType === type ? "#FFFFFF" : "#6B7280",
                            border: `1px solid ${formState.projectType === type ? "#4F46E5" : "rgba(0,0,0,0.1)"}`,
                            borderRadius: "2px",
                            fontWeight: formState.projectType === type ? 500 : 400,
                          }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label style={labelStyle}>Budget Range</label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((budget) => (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setFormState(s => ({ ...s, budget }))}
                          className="px-4 py-2 text-sm transition-all duration-200"
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            background: formState.budget === budget ? "#4F46E5" : "transparent",
                            color: formState.budget === budget ? "#FFFFFF" : "#6B7280",
                            border: `1px solid ${formState.budget === budget ? "#4F46E5" : "rgba(0,0,0,0.1)"}`,
                            borderRadius: "2px",
                            fontWeight: formState.budget === budget ? 500 : 400,
                          }}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message + AI Enhancer */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label style={labelStyle}>Tell Us About Your Project *</label>
                      {formState.message.trim().length >= 30 && !enhancedPreview && (
                        <button
                          type="button"
                          onClick={handleEnhance}
                          disabled={enhanceMutation.isPending}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            background: enhanceMutation.isPending ? "rgba(79,70,229,0.06)" : "rgba(79,70,229,0.08)",
                            border: "1px solid rgba(79,70,229,0.25)",
                            borderRadius: "3px",
                            padding: "4px 10px",
                            fontFamily: "'Space Mono', monospace",
                            fontSize: "0.58rem",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase" as const,
                            color: "#4F46E5",
                            cursor: enhanceMutation.isPending ? "not-allowed" : "pointer",
                            transition: "all 0.2s",
                            opacity: enhanceMutation.isPending ? 0.7 : 1,
                          }}
                        >
                          {enhanceMutation.isPending ? (
                            <><Loader2 size={10} style={{ animation: "spin 1s linear infinite" }} /> Enhancing…</>
                          ) : (
                            <><Sparkles size={10} /> Enhance with AI</>
                          )}
                        </button>
                      )}
                    </div>

                    <textarea
                      required
                      rows={6}
                      placeholder="Describe your project, goals, timeline, and any specific requirements..."
                      value={formState.message}
                      onChange={e => {
                        setFormState(s => ({ ...s, message: e.target.value }));
                        if (enhancedPreview) setEnhancedPreview(null);
                      }}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      style={{
                        ...inputStyle("message"),
                        resize: "vertical",
                        minHeight: "150px",
                      }}
                    />

                    {/* AI Enhancement error */}
                    {enhanceError && (
                      <div
                        style={{
                          marginTop: "0.5rem",
                          padding: "0.75rem 1rem",
                          background: "rgba(239,68,68,0.06)",
                          border: "1px solid rgba(239,68,68,0.2)",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.8rem",
                          color: "#DC2626",
                        }}
                      >
                        {enhanceError}
                      </div>
                    )}

                    {/* AI Enhancement preview panel */}
                    {enhancedPreview && (
                      <div
                        style={{
                          marginTop: "0.75rem",
                          border: "1px solid rgba(79,70,229,0.3)",
                          borderRadius: "4px",
                          overflow: "hidden",
                          animation: "fadeSlideIn 0.25s ease",
                        }}
                      >
                        {/* Panel header */}
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "0.6rem 1rem",
                            background: "rgba(79,70,229,0.06)",
                            borderBottom: "1px solid rgba(79,70,229,0.15)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <Sparkles size={11} style={{ color: "#4F46E5" }} />
                            <span
                              style={{
                                fontFamily: "'Space Mono', monospace",
                                fontSize: "0.58rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase" as const,
                                color: "#4F46E5",
                              }}
                            >
                              AI Enhanced Version
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              type="button"
                              onClick={acceptEnhancement}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                padding: "4px 10px",
                                background: "#4F46E5",
                                border: "none",
                                borderRadius: "3px",
                                fontFamily: "'Space Mono', monospace",
                                fontSize: "0.58rem",
                                letterSpacing: "0.08em",
                                textTransform: "uppercase" as const,
                                color: "#FFFFFF",
                                cursor: "pointer",
                              }}
                            >
                              <Check size={10} /> Accept
                            </button>
                            <button
                              type="button"
                              onClick={discardEnhancement}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                                padding: "4px 10px",
                                background: "transparent",
                                border: "1px solid rgba(0,0,0,0.15)",
                                borderRadius: "3px",
                                fontFamily: "'Space Mono', monospace",
                                fontSize: "0.58rem",
                                letterSpacing: "0.08em",
                                textTransform: "uppercase" as const,
                                color: "#6B7280",
                                cursor: "pointer",
                              }}
                            >
                              <X size={10} /> Discard
                            </button>
                          </div>
                        </div>
                        {/* Enhanced text preview */}
                        <div
                          style={{
                            padding: "1rem",
                            background: "#FAFBFF",
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: "0.875rem",
                            color: "#374151",
                            lineHeight: 1.7,
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          {enhancedPreview}
                        </div>
                      </div>
                    )}

                    <style>{`
                      @keyframes fadeSlideIn {
                        from { opacity: 0; transform: translateY(-6px); }
                        to { opacity: 1; transform: translateY(0); }
                      }
                    `}</style>
                  </div>

                  {/* Error message */}
                  {error && (
                    <div
                      style={{
                        padding: "0.875rem 1rem",
                        background: "rgba(239,68,68,0.06)",
                        border: "1px solid rgba(239,68,68,0.25)",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.85rem",
                        color: "#DC2626",
                      }}
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="rivr-btn-primary w-full justify-center"
                    style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? "not-allowed" : "pointer" }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>

                  <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

                  <p
                    className="text-center"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.6rem",
                      color: "#9CA3AF",
                      letterSpacing: "0.05em",
                    }}
                  >
                    We respond within 1 business day.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
