/*
 * RIVR Systems — Navbar v2
 * Design: "Signal" Light — White background, Electric Indigo accent
 * - On dark hero pages: transparent → frosted dark on scroll
 * - Detects if current page starts with dark hero (home, about, etc.)
 * - Mobile-first: full-screen slide-in menu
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

// Pages that start with a dark hero section
const darkHeroPages = ["/", "/about", "/work", "/prototypes", "/pricing", "/process", "/services", "/contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  const isDarkHero = darkHeroPages.includes(location);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  // Determine nav appearance
  const navBg = scrolled
    ? "rgba(255,255,255,0.92)"
    : isDarkHero
    ? "transparent"
    : "rgba(255,255,255,0.92)";

  const navBorder = scrolled
    ? "1px solid rgba(0,0,0,0.07)"
    : isDarkHero
    ? "1px solid transparent"
    : "1px solid rgba(0,0,0,0.07)";

  const logoColor = scrolled ? "#111118" : isDarkHero ? "#F0F2F8" : "#111118";
  const logoAccent = "#4F46E5";
  const linkColor = (href: string) => {
    const active = location === href;
    if (scrolled || !isDarkHero) {
      return active ? "#4F46E5" : "#4B5563";
    }
    return active ? "#818CF8" : "rgba(240,242,248,0.7)";
  };
  const linkUnderline = (href: string) => location === href ? "#4F46E5" : "transparent";

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          background: navBg,
          backdropFilter: scrolled || !isDarkHero ? "blur(20px)" : "none",
          borderBottom: navBorder,
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-14 md:h-16">

            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-2.5 group">
                <div className="relative w-7 h-7">
                  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path
                      d="M4 8 L14 8 Q22 8 22 14 Q22 20 14 20 L10 20 L20 28"
                      stroke="#4F46E5"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <circle cx="22" cy="14" r="2" fill="#4F46E5" opacity="0.7" />
                  </svg>
                </div>
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.05rem",
                    letterSpacing: "-0.02em",
                    color: logoColor,
                    transition: "color 0.4s",
                  }}
                >
                  RIVR<span style={{ color: logoAccent }}>.</span>
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-5">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="relative text-xs transition-colors duration-300"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 500,
                      color: linkColor(link.href),
                      letterSpacing: "0.02em",
                    }}
                  >
                    {link.label}
                    <span
                      className="absolute -bottom-0.5 left-0 h-px transition-all duration-300"
                      style={{
                        background: linkUnderline(link.href),
                        width: location === link.href ? "100%" : "0%",
                      }}
                    />
                  </span>
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex">
              <Link href="/contact">
                <button className="rivr-btn-primary" style={{ padding: "0.55rem 1.25rem", fontSize: "0.72rem" }}>
                  Start a Project
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 -mr-2"
              style={{ color: logoColor, transition: "color 0.4s" }}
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
          background: "#0F0F14",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.4s",
        }}
      >
        {/* Close button */}
        <div className="flex justify-end p-5">
          <button
            onClick={() => setMenuOpen(false)}
            style={{ color: "rgba(240,242,248,0.6)" }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col px-8 pt-4 gap-1 flex-1">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href}>
              <div
                className="py-4 border-b"
                style={{
                  borderColor: "rgba(255,255,255,0.06)",
                  transitionDelay: `${i * 0.04}s`,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.4rem",
                    color: location === link.href ? "#818CF8" : "#F0F2F8",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {link.label}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="px-8 pb-12 pt-6">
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
