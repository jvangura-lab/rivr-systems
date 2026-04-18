/*
 * RIVR Systems — Footer v2
 * Design: "Signal" Light — White bg, Electric Indigo accent
 */

import { Link } from "wouter";

const footerLinks = {
  Company: [
    { href: "/about", label: "About" },
    { href: "/process", label: "Process" },
    { href: "/our-work", label: "Our Work" },
  ],
  Services: [
    { href: "/services", label: "Web Design" },
    { href: "/services", label: "Development" },
    { href: "/services", label: "Branding" },
    { href: "/services", label: "Motion & 3D" },
  ],
  Connect: [
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
    { href: "/contact", label: "Start a Project" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t"
      style={{
        background: "#F8F9FA",
        borderColor: "rgba(0,0,0,0.07)",
      }}
    >
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="flex items-center gap-3 mb-5 group w-fit">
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
                    <circle cx="22" cy="14" r="2" fill="#4F46E5" opacity="0.5" />
                  </svg>
                </div>
                <span
                  className="text-lg"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: "#111118" }}
                >
                  RIVR<span style={{ color: "#4F46E5" }}>.</span>
                </span>
              </div>
            </Link>
            <p className="rivr-body text-sm max-w-xs mb-7" style={{ lineHeight: "1.8", color: "#6B7280" }}>
              We build digital experiences that don't just look exceptional, they perform at a level that moves your business forward.
            </p>
            <div className="flex items-center gap-3">
              {["X", "Li", "Gh", "Dr"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center border transition-all duration-300 hover:border-[#4F46E5] hover:text-[#4F46E5]"
                  style={{
                    borderColor: "rgba(0,0,0,0.12)",
                    color: "#9CA3AF",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.6rem",
                    borderRadius: "2px",
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="rivr-label mb-5" style={{ fontSize: "0.6rem", color: "#4F46E5" }}>
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      <span
                        className="text-sm transition-colors duration-300 hover:text-[#4F46E5]"
                        style={{
                          color: "#6B7280",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 mt-14 pt-7"
          style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}
        >
          <p
            className="text-xs"
            style={{
              fontFamily: "'Space Mono', monospace",
              color: "#9CA3AF",
            }}
          >
            © 2025 RIVR Systems. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy">
              <span
                className="text-xs transition-colors duration-300 hover:text-[#4F46E5]"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  color: "#9CA3AF",
                  cursor: "pointer",
                }}
              >
                Privacy Policy
              </span>
            </Link>
            <span style={{ color: "#D1D5DB" }}>•</span>
            <Link href="/cookie-policy">
              <span
                className="text-xs transition-colors duration-300 hover:text-[#4F46E5]"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  color: "#9CA3AF",
                  cursor: "pointer",
                }}
              >
                Cookie Policy
              </span>
            </Link>
          </div>
          <p
            className="text-xs"
            style={{
              fontFamily: "'Space Mono', monospace",
              color: "#9CA3AF",
            }}
          >
            Crafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
