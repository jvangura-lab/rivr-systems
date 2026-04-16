/*
 * RIVR Systems — MotionGrid
 * Global animated background: subtle moving dot-grid with connecting lines
 * Renders on a fixed canvas behind all content — viewport-sized only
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
    const SPACING = 52;
    const MOUSE_RADIUS = 140;
    const CONNECT_DIST = 100;
    let mouse = { x: -9999, y: -9999 };

    function buildGrid() {
      const w = canvas!.width;
      const h = canvas!.height;
      dots = [];
      const cols = Math.ceil(w / SPACING) + 2;
      const rows = Math.ceil(h / SPACING) + 2;
      // Center the grid by offsetting start position
      const offsetX = (w - (cols - 1) * SPACING) / 2;
      const offsetY = (h - (rows - 1) * SPACING) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * SPACING;
          const by = offsetY + r * SPACING;
          dots.push({
            x: bx,
            y: by,
            baseX: bx,
            baseY: by,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
          });
        }
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      canvas!.style.width = window.innerWidth + "px";
      canvas!.style.height = window.innerHeight + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }

    function draw() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx!.clearRect(0, 0, w, h);

      // Update dot positions
      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;

        // Spring back toward base
        const dx = dot.baseX - dot.x;
        const dy = dot.baseY - dot.y;
        dot.vx += dx * 0.002;
        dot.vy += dy * 0.002;

        // Damping
        dot.vx *= 0.985;
        dot.vy *= 0.985;

        // Mouse repulsion
        const mdx = dot.x - mouse.x;
        const mdy = dot.y - mouse.y;
        const dist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          dot.vx += (mdx / dist) * force * 1.2;
          dot.vy += (mdy / dist) * force * 1.2;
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
            const alpha = (1 - dist / CONNECT_DIST) * 0.1;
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
        const mdy = dot.y - mouse.y;
        const dist = Math.sqrt(mdx * mdx + mdy * mdy);
        const proximity = Math.max(0, 1 - dist / MOUSE_RADIUS);
        const alpha = 0.14 + proximity * 0.3;
        const radius = 1.2 + proximity * 2;

        ctx!.beginPath();
        ctx!.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(79,70,229,${alpha})`;
        ctx!.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
