/*
 * RIVR Systems — Navbar
 * Design: "Signal" — Precision Noir Minimalism
 * Transparent on hero, frosted glass on scroll. Logo + nav links + CTA.
 */

import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/prototypes", label: "Prototypes" },
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(3, 3, 5, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 group">
                {/* RIVR Logo Mark */}
                <div className="relative w-8 h-8">
                  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path
                      d="M4 8 L14 8 Q22 8 22 14 Q22 20 14 20 L10 20 L20 28"
                      stroke="#4DFFBF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <circle cx="22" cy="14" r="2" fill="#4DFFBF" opacity="0.6" />
                  </svg>
                </div>
                <span
                  className="rivr-heading text-lg tracking-tight"
                  style={{ color: "#F0F2F8", fontFamily: "'Syne', sans-serif", fontWeight: 800 }}
                >
                  RIVR
                  <span style={{ color: "#4DFFBF" }}>.</span>
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="relative text-sm transition-colors duration-300 group"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 400,
                      color: location === link.href ? "#4DFFBF" : "rgba(240,242,248,0.6)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                      style={{
                        background: "#4DFFBF",
                        width: location === link.href ? "100%" : "0%",
                      }}
                    />
                  </span>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link href="/contact">
                <button className="rivr-btn-primary text-xs py-2.5 px-5">
                  Start a Project
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              style={{ color: "#F0F2F8" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-500"
        style={{
          background: "rgba(3,3,5,0.97)",
          backdropFilter: "blur(20px)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href}>
              <span
                className="rivr-display text-4xl transition-colors duration-300"
                style={{
                  color: location === link.href ? "#4DFFBF" : "#F0F2F8",
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                {link.label}
              </span>
            </Link>
          ))}
          <Link href="/contact">
            <button className="rivr-btn-primary mt-4">
              Start a Project
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
