/*
 * RIVR Systems — Contact Page
 * Design: "Signal" — Precision Noir Minimalism
 * Interactive contact form with 3D particle background
 */

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import ParticleField from "@/components/three/ParticleField";
import FloatingOrb from "@/components/three/FloatingOrb";
import FluidMesh from "@/components/three/FluidMesh";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { ArrowRight, Mail, MapPin, Clock } from "lucide-react";

const projectTypes = [
  "Web Design",
  "Development",
  "Branding",
  "Motion & 3D",
  "Full Project",
  "Retainer",
  "Not Sure Yet",
];

const budgets = [
  "Under $3,000",
  "$3,000 – $8,000",
  "$8,000 – $20,000",
  "$20,000+",
  "Let's Discuss",
];

export default function Contact() {
  useScrollReveal();
  useRevealOnMount(300);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = (field: string) => ({
    width: "100%",
    background: focused === field ? "rgba(77,255,191,0.04)" : "rgba(255,255,255,0.03)",
    border: `1px solid ${focused === field ? "rgba(77,255,191,0.4)" : "rgba(255,255,255,0.08)"}`,
    padding: "0.875rem 1rem",
    color: "#F0F2F8",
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
    color: "rgba(240,242,248,0.4)",
  };

  return (
    <div className="relative pt-20" style={{ background: "#030305" }}>
      {/* ─── PAGE HERO ─── */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <FluidMesh wireframe={true} width={10} height={7} segments={50} amplitude={0.2} />
            <ParticleField count={800} size={0.01} mouseInfluence={0.2} />
            <FloatingOrb radius={1.2} position={[3.5, 0, -2]} speed={0.3} amplitude={0.15} />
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
            Contact
          </div>
          <h1
            className="rivr-display mb-8 fade-up"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)", lineHeight: "0.95", transitionDelay: "0.1s" }}
          >
            <span style={{ color: "#F0F2F8" }}>Let's build</span>
            <br />
            <span className="gradient-text">something</span>
            <br />
            <span style={{ color: "#F0F2F8" }}>together.</span>
          </h1>
          <p
            className="rivr-body text-lg max-w-xl fade-up"
            style={{ transitionDelay: "0.2s" }}
          >
            Tell us about your project. We'll respond within one business day with
            our initial thoughts and next steps.
          </p>
        </div>
      </section>

      {/* ─── CONTACT FORM + INFO ─── */}
      <section className="relative z-10 py-24" style={{ background: "#030305" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <div className="space-y-8 lg:sticky lg:top-32">
                <div className="fade-up">
                  <div className="rivr-label mb-4" style={{ fontSize: "0.6rem" }}>Get In Touch</div>
                  <p className="rivr-body">
                    We're selective about the projects we take on, which means every client
                    gets our full attention. If you're serious about building something exceptional,
                    we want to hear from you.
                  </p>
                </div>

                <div
                  className="space-y-6 pt-8 fade-up"
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                    transitionDelay: "0.1s",
                  }}
                >
                  {[
                    {
                      icon: <Mail size={14} style={{ color: "#4DFFBF" }} />,
                      label: "Email",
                      value: "hello@rivrsystems.com",
                    },
                    {
                      icon: <MapPin size={14} style={{ color: "#4DFFBF" }} />,
                      label: "Location",
                      value: "Remote-first. Worldwide.",
                    },
                    {
                      icon: <Clock size={14} style={{ color: "#4DFFBF" }} />,
                      label: "Response Time",
                      value: "Within 1 business day",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div
                        className="w-8 h-8 flex items-center justify-center flex-shrink-0"
                        style={{
                          background: "rgba(77,255,191,0.08)",
                          border: "1px solid rgba(77,255,191,0.15)",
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
                            color: "rgba(240,242,248,0.7)",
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
                    border: "1px solid rgba(255,255,255,0.07)",
                    transitionDelay: "0.2s",
                  }}
                >
                  <Canvas
                    camera={{ position: [0, 0, 3], fov: 50 }}
                    gl={{ antialias: false, alpha: true }}
                    style={{ background: "transparent" }}
                  >
                    <FloatingOrb radius={0.8} position={[0, 0, 0]} speed={0.4} amplitude={0.2} />
                    <ParticleField count={300} size={0.015} mouseInfluence={0.5} />
                  </Canvas>
                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{ background: "rgba(3,3,5,0.3)" }}
                  >
                    <span
                      className="rivr-label text-center"
                      style={{ fontSize: "0.6rem", color: "rgba(77,255,191,0.5)" }}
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
                    border: "1px solid rgba(77,255,191,0.2)",
                    background: "rgba(77,255,191,0.03)",
                    minHeight: "500px",
                  }}
                >
                  <div
                    className="w-16 h-16 flex items-center justify-center mb-6"
                    style={{
                      background: "rgba(77,255,191,0.1)",
                      border: "1px solid rgba(77,255,191,0.3)",
                    }}
                  >
                    <ArrowRight size={24} style={{ color: "#4DFFBF" }} />
                  </div>
                  <h3
                    className="rivr-heading text-2xl mb-4"
                    style={{ color: "#F0F2F8" }}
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
                            background: formState.projectType === type ? "#4DFFBF" : "transparent",
                            color: formState.projectType === type ? "#030305" : "rgba(240,242,248,0.5)",
                            border: `1px solid ${formState.projectType === type ? "#4DFFBF" : "rgba(255,255,255,0.1)"}`,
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
                            background: formState.budget === budget ? "#4DFFBF" : "transparent",
                            color: formState.budget === budget ? "#030305" : "rgba(240,242,248,0.5)",
                            border: `1px solid ${formState.budget === budget ? "#4DFFBF" : "rgba(255,255,255,0.1)"}`,
                            fontWeight: formState.budget === budget ? 500 : 400,
                          }}
                        >
                          {budget}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={labelStyle}>Tell Us About Your Project *</label>
                    <textarea
                      required
                      rows={6}
                      placeholder="Describe your project, goals, timeline, and any specific requirements..."
                      value={formState.message}
                      onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      style={{
                        ...inputStyle("message"),
                        resize: "vertical",
                        minHeight: "150px",
                      }}
                    />
                  </div>

                  <button type="submit" className="rivr-btn-primary w-full justify-center">
                    Send Message
                    <ArrowRight size={14} />
                  </button>

                  <p
                    className="text-center"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.6rem",
                      color: "rgba(240,242,248,0.2)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    We respond within 1 business day. No spam, ever.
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
