/*
 * RIVR Systems — Layout Component v3
 * Design: "Signal" Light — White bg, Electric Indigo accent
 * Provides:
 *   - Navbar, Footer
 *   - Custom magnetic cursor
 *   - MotionGrid animated background (fixed, behind all content)
 *   - Chatbot widget prototype (floating button + conversation panel)
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MotionGrid from "./MotionGrid";
import { MessageCircle } from "lucide-react";

// ─── Chatbot Link Button ────────────────────────────────────────────────────

function ChatWidget() {
  return (
    <Link href="/chatbot">
      <button
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          background: "#4F46E5",
          border: "none",
          cursor: "pointer",
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(79,70,229,0.4), 0 2px 8px rgba(0,0,0,0.12)",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 28px rgba(79,70,229,0.5), 0 2px 8px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(79,70,229,0.4), 0 2px 8px rgba(0,0,0,0.12)";
        }}
        aria-label="Open chatbot"
      >
        <MessageCircle size={20} color="#FFFFFF" />
      </button>
    </Link>
  );
}

// ─── Layout ─────────────────────────────────────────────────────────────────

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = cursorRingRef.current;
    if (!cursor || !ring) return;

    let ringX = 0, ringY = 0;
    let curX = 0, curY = 0;
    let animId: number;

    const onMove = (e: MouseEvent) => {
      curX = e.clientX;
      curY = e.clientY;
      cursor.style.left = curX - 4 + "px";
      cursor.style.top = curY - 4 + "px";
      setCursorVisible(true);
    };

    const onLeave = () => setCursorVisible(false);
    const onEnter = () => setCursorVisible(true);

    const animate = () => {
      ringX += (curX - ringX) * 0.12;
      ringY += (curY - ringY) * 0.12;
      ring.style.left = ringX - 16 + "px";
      ring.style.top = ringY - 16 + "px";
      animId = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    animId = requestAnimationFrame(animate);

    const onHoverIn = () => {
      if (ring) {
        ring.style.width = "56px";
        ring.style.height = "56px";
        ring.style.borderColor = "rgba(79, 70, 229, 0.8)";
        ring.style.marginLeft = "-12px";
        ring.style.marginTop = "-12px";
      }
    };
    const onHoverOut = () => {
      if (ring) {
        ring.style.width = "32px";
        ring.style.height = "32px";
        ring.style.borderColor = "rgba(79, 70, 229, 0.5)";
        ring.style.marginLeft = "0px";
        ring.style.marginTop = "0px";
      }
    };

    const SELECTOR = "a, button, [role='button'], input, textarea, select";
    const attachedSet = new WeakSet<Element>();

    const attachToEl = (el: Element) => {
      if (attachedSet.has(el)) return;
      attachedSet.add(el);
      el.addEventListener("mouseenter", onHoverIn);
      el.addEventListener("mouseleave", onHoverOut);
    };

    const attachAll = () => {
      document.querySelectorAll(SELECTOR).forEach(attachToEl);
    };

    attachAll();
    const observer = new MutationObserver(() => attachAll());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: "#FFFFFF" }}>
      {/* Global animated motion grid — fixed behind all content */}
      <MotionGrid />

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{ opacity: cursorVisible ? 1 : 0 }}
      />
      <div
        ref={cursorRingRef}
        className="custom-cursor-ring"
        style={{ opacity: cursorVisible ? 1 : 0 }}
      />

      {/* Navigation */}
      <Navbar />

      {/* Page content */}
      <main className="relative z-10">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Chatbot widget */}
      <ChatWidget />
    </div>
  );
}
