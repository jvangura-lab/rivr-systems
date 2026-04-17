/*
 * RIVR Systems — Navbar v5
 * Design: "Signal" Light — Always white/frosted
 * Logo: Clean animated text with CSS 3D perspective tilt
 */

import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "Process" },
  { href: "/chatbot", label: "Chatbot" },
  { href: "/contact", label: "Contact" },
];

/* Animated RIVR logo with CSS 3D perspective rotation */
function AnimatedLogo() {
  return (
    <div
      className="rivr-nav-logo"
      style={{
        perspective: "600px",
        display: "inline-flex",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          fontSize: "1.6rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "#111118",
          display: "inline-block",
          animation: "logoTilt 6s ease-in-out infinite",
          transformStyle: "preserve-3d",
        }}
      >
        RIVR
        <span
          style={{
            color: "#4F46E5",
            display: "inline-block",
            animation: "dotPulse 3s ease-in-out infinite",
          }}
        >
          .
        </span>
      </span>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) => location === href;

  return (
    <>
      {/* CSS keyframes for logo animation */}
      <style>{`
        @keyframes logoTilt {
          0%, 100% { transform: rotateY(0deg) rotateX(0deg); }
          25% { transform: rotateY(12deg) rotateX(2deg); }
          50% { transform: rotateY(0deg) rotateX(-1deg); }
          75% { transform: rotateY(-12deg) rotateX(2deg); }
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
      `}</style>

      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)",
          backdropFilter: "blur(20px) saturate(1.8)",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(0,0,0,0.04)",
          boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-14 md:h-16">

            {/* Animated Logo */}
            <Link href="/">
              <div className="flex items-center">
                <AnimatedLogo />
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="relative text-xs transition-colors duration-200 hover:text-indigo-600"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 500,
                      color: isActive(link.href) ? "#4F46E5" : "#4B5563",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span
                        className="absolute -bottom-0.5 left-0 right-0 h-px"
                        style={{ background: "#4F46E5" }}
                      />
                    )}
                  </span>
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex">
              <Link href="/contact">
                <button className="rivr-btn-primary" style={{ padding: "0.5rem 1.2rem", fontSize: "0.72rem" }}>
                  Start a Project
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 -mr-2"
              style={{ color: "#111118" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu — full screen slide */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col"
        style={{
          background: "#FFFFFF",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.35s",
        }}
      >
        {/* Close button */}
        <div className="flex justify-between items-center px-5 h-14 border-b" style={{ borderColor: "rgba(0,0,0,0.07)" }}>
          <span
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "1.4rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#111118",
            }}
          >
            RIVR<span style={{ color: "#4F46E5" }}>.</span>
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ color: "#4B5563" }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col px-6 pt-4 gap-0 flex-1 overflow-y-auto">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href}>
              <div
                className="py-4 border-b"
                style={{
                  borderColor: "rgba(0,0,0,0.06)",
                  transitionDelay: `${i * 0.04}s`,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.5rem",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: isActive(link.href) ? "#4F46E5" : "#111118",
                  }}
                >
                  {link.label}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="px-6 pb-10 pt-6">
          <Link href="/contact">
            <button className="rivr-btn-primary w-full justify-center">
              Start a Project →
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
