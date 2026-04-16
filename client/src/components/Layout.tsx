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
import Navbar from "./Navbar";
import Footer from "./Footer";
import MotionGrid from "./MotionGrid";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

// ─── Chatbot ────────────────────────────────────────────────────────────────

interface Message {
  role: "bot" | "user";
  text: string;
}

const BOT_RESPONSES: Record<string, string> = {
  default: "Thanks for reaching out! I'm here to help you learn about RIVR Systems. You can ask me about our services, pricing, process, or how to start a project.",
  services: "We offer four core services: Web Design, Development, Branding, and Motion & 3D. Each project is handled entirely in-house by our specialist team.",
  pricing: "Our projects start at $2,500 for foundational builds. We offer three tiers — Foundation, Signature, and Enterprise. Visit our Pricing page for full details.",
  process: "Our process has five phases: Discovery → Strategy → Design → Build → Launch. Most projects take 4–10 weeks depending on scope.",
  contact: "You can reach us via the Contact page or email us at hello@rivrsystems.com. We typically respond within 24 hours.",
  hello: "Hey there! 👋 Welcome to RIVR Systems. How can I help you today?",
  hi: "Hey there! 👋 Welcome to RIVR Systems. How can I help you today?",
  start: "Starting a project is simple — head to our Contact page and fill out the brief. We'll respond within 24 hours to set up a discovery call.",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("service") || lower.includes("offer") || lower.includes("do you")) return BOT_RESPONSES.services;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("pricing") || lower.includes("how much")) return BOT_RESPONSES.pricing;
  if (lower.includes("process") || lower.includes("how long") || lower.includes("timeline") || lower.includes("step")) return BOT_RESPONSES.process;
  if (lower.includes("contact") || lower.includes("email") || lower.includes("reach") || lower.includes("talk")) return BOT_RESPONSES.contact;
  if (lower.includes("hello") || lower.includes("hey") || lower.includes("hiya")) return BOT_RESPONSES.hello;
  if (lower.includes("hi")) return BOT_RESPONSES.hi;
  if (lower.includes("start") || lower.includes("project") || lower.includes("begin") || lower.includes("hire")) return BOT_RESPONSES.start;
  return BOT_RESPONSES.default;
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hi! I'm the RIVR assistant. Ask me anything about our services, pricing, or how to get started." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [messages, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: getBotResponse(text) }]);
    }, 900 + Math.random() * 600);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Chat panel */}
      <div
        style={{
          position: "fixed",
          bottom: "90px",
          right: "20px",
          width: "min(360px, calc(100vw - 32px))",
          zIndex: 200,
          background: "#FFFFFF",
          borderRadius: "12px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.08)",
          border: "1px solid rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transform: open ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
          transition: "opacity 0.25s, transform 0.25s cubic-bezier(0.16,1,0.3,1)",
          transformOrigin: "bottom right",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "14px 16px",
            background: "#4F46E5",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Bot size={16} color="#FFFFFF" />
            </div>
            <div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.04em", textTransform: "uppercase", color: "#FFFFFF" }}>
                RIVR Assistant
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4ADE80", display: "inline-block" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.7)" }}>Online</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            style={{ color: "rgba(255,255,255,0.7)", background: "none", border: "none", cursor: "pointer", padding: "4px" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxHeight: "320px",
            minHeight: "220px",
          }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "8px",
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "50%",
                  background: msg.role === "bot" ? "#F0EFFE" : "#4F46E5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {msg.role === "bot" ? <Bot size={13} color="#4F46E5" /> : <User size={13} color="#FFFFFF" />}
              </div>
              {/* Bubble */}
              <div
                style={{
                  maxWidth: "78%",
                  padding: "9px 13px",
                  borderRadius: msg.role === "bot" ? "12px 12px 12px 3px" : "12px 12px 3px 12px",
                  background: msg.role === "bot" ? "#F8F7FF" : "#4F46E5",
                  color: msg.role === "bot" ? "#111118" : "#FFFFFF",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.82rem",
                  lineHeight: "1.5",
                  border: msg.role === "bot" ? "1px solid rgba(79,70,229,0.1)" : "none",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
              <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#F0EFFE", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Bot size={13} color="#4F46E5" />
              </div>
              <div style={{ padding: "9px 14px", borderRadius: "12px 12px 12px 3px", background: "#F8F7FF", border: "1px solid rgba(79,70,229,0.1)", display: "flex", gap: "4px", alignItems: "center" }}>
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "#4F46E5",
                      opacity: 0.5,
                      animation: `typingDot 1.2s ${i * 0.2}s ease-in-out infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div
          style={{
            padding: "12px 14px",
            borderTop: "1px solid rgba(0,0,0,0.07)",
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask me anything..."
            style={{
              flex: 1,
              padding: "9px 12px",
              borderRadius: "8px",
              border: "1px solid rgba(0,0,0,0.1)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              color: "#111118",
              background: "#FAFAFA",
              outline: "none",
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: input.trim() ? "#4F46E5" : "#E5E7EB",
              border: "none",
              cursor: input.trim() ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
          >
            <Send size={14} color={input.trim() ? "#FFFFFF" : "#9CA3AF"} />
          </button>
        </div>
      </div>

      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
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
        aria-label="Open chat"
      >
        {open ? <X size={20} color="#FFFFFF" /> : <MessageCircle size={20} color="#FFFFFF" />}
      </button>

      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-3px); }
        }
      `}</style>
    </>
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
