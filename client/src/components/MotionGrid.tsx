/*
 * RIVR Systems — MotionGrid
 * Global animated background: subtle moving dot-grid with connecting lines
 * Renders on a fixed canvas behind all content
 * Very low opacity to keep the white background feel clean
 */

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

export default function MotionGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let dots: Dot[] = [];
    const SPACING = 48;
    const MOUSE_RADIUS = 160;
    const CONNECT_DIST = 110;
    let mouse = { x: -9999, y: -9999 };

    function buildGrid() {
      const w = canvas!.width;
      const h = canvas!.height;
      dots = [];
      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * SPACING;
          const by = r * SPACING;
          dots.push({
            x: bx,
            y: by,
            baseX: bx,
            baseY: by,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
          });
        }
      }
    }

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = document.documentElement.scrollHeight;
      buildGrid();
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY + window.scrollY;
    }

    function draw() {
      const w = canvas!.width;
      const h = canvas!.height;
      ctx!.clearRect(0, 0, w, h);

      // Update dot positions
      for (const dot of dots) {
        // Gentle drift
        dot.x += dot.vx;
        dot.y += dot.vy;

        // Bounce back toward base with spring
        const dx = dot.baseX - dot.x;
        const dy = dot.baseY - dot.y;
        dot.vx += dx * 0.003;
        dot.vy += dy * 0.003;

        // Damping
        dot.vx *= 0.98;
        dot.vy *= 0.98;

        // Mouse repulsion
        const mdx = dot.x - mouse.x;
        const mdy = dot.y - (mouse.y - window.scrollY);
        const dist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (dist < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          dot.vx += (mdx / dist) * force * 1.4;
          dot.vy += (mdy / dist) * force * 1.4;
        }
      }

      // Draw connecting lines
      ctx!.lineWidth = 0.5;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i];
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.13;
            ctx!.strokeStyle = `rgba(79,70,229,${alpha})`;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Draw dots
      for (const dot of dots) {
        const mdx = dot.x - mouse.x;
        const mdy = dot.y - (mouse.y - window.scrollY);
        const dist = Math.sqrt(mdx * mdx + mdy * mdy);
        const proximity = Math.max(0, 1 - dist / MOUSE_RADIUS);
        const alpha = 0.18 + proximity * 0.35;
        const radius = 1.5 + proximity * 2.2;

        ctx!.beginPath();
        ctx!.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(79,70,229,${alpha})`;
        ctx!.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    // Resize observer for dynamic content
    const resizeObs = new ResizeObserver(() => {
      resize();
    });
    resizeObs.observe(document.documentElement);

    resize();
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      resizeObs.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 1,
      }}
    />
  );
}
