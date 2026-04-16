/*
 * RIVR Systems — Layout Component
 * Design: "Signal" — Precision Noir Minimalism
 * Provides: Navbar, custom cursor, noise overlay, scan line, page wrapper
 * Cursor hover listeners are refreshed via MutationObserver so new DOM elements
 * added after route changes are always covered.
 */

import { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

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

    // Expand cursor on interactive elements — refreshed via MutationObserver
    const onHoverIn = () => {
      if (ring) {
        ring.style.width = "56px";
        ring.style.height = "56px";
        ring.style.borderColor = "rgba(77, 255, 191, 0.8)";
        ring.style.marginLeft = "-12px";
        ring.style.marginTop = "-12px";
      }
    };
    const onHoverOut = () => {
      if (ring) {
        ring.style.width = "32px";
        ring.style.height = "32px";
        ring.style.borderColor = "rgba(77, 255, 191, 0.5)";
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

    // Watch for new interactive elements added by route changes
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
    <div className="relative min-h-screen" style={{ background: "#030305" }}>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Scan line */}
      <div className="scan-line" />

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
    </div>
  );
}
