/*
 * RIVR Systems — Footer
 * Design: "Signal" — Precision Noir Minimalism
 */

import { Link } from "wouter";

const footerLinks = {
  Company: [
    { href: "/about", label: "About" },
    { href: "/process", label: "Process" },
    { href: "/work", label: "Work" },
    { href: "/prototypes", label: "Prototypes" },
  ],
  Services: [
    { href: "/services", label: "Web Design" },
    { href: "/services", label: "Development" },
    { href: "/services", label: "Branding" },
    { href: "/services", label: "Motion" },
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
        background: "#030305",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      <div className="container py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="flex items-center gap-3 mb-6 group w-fit">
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
                  className="text-xl"
                  style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#F0F2F8" }}
                >
                  RIVR<span style={{ color: "#4DFFBF" }}>.</span>
                </span>
              </div>
            </Link>
            <p className="rivr-body text-sm max-w-xs mb-8" style={{ lineHeight: "1.8" }}>
              We build digital experiences that don't just look exceptional — they perform at a level that moves your business forward.
            </p>
            <div className="flex items-center gap-4">
              {["X", "Li", "Gh", "Dr"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center border transition-all duration-300 hover:border-[#4DFFBF] hover:text-[#4DFFBF]"
                  style={{
                    borderColor: "rgba(255,255,255,0.1)",
                    color: "rgba(240,242,248,0.4)",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.65rem",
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
              <p
                className="rivr-label mb-6"
                style={{ fontSize: "0.65rem" }}
              >
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      <span
                        className="text-sm transition-colors duration-300 hover:text-[#4DFFBF]"
                        style={{
                          color: "rgba(240,242,248,0.45)",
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
          className="flex flex-col md:flex-row items-center justify-between gap-4 mt-16 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p
            className="text-xs"
            style={{
              fontFamily: "'Space Mono', monospace",
              color: "rgba(240,242,248,0.25)",
            }}
          >
            © 2025 RIVR Systems. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{
              fontFamily: "'Space Mono', monospace",
              color: "rgba(240,242,248,0.25)",
            }}
          >
            Crafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
