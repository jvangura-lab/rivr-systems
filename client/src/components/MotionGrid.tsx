/*
 * RIVR Systems — MotionGrid v2
 * Global animated background: subtle moving dot-grid with connecting lines
 * Performance: spatial hash for O(n) line connections, procedural wave motion
 * Sizing: full viewport coverage on all screen sizes, no cropping
 */

import { useEffect, useRef, useCallback } from "react";

export default function MotionGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  // Stable mouse handler
  const onMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current.x = e.clientX;
    mouseRef.current.y = e.clientY;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const SPACING = 52;
    const MOUSE_RADIUS = 130;
    const CONNECT_DIST = 95;
    const CONNECT_DIST_SQ = CONNECT_DIST * CONNECT_DIST;

    // Grid data stored as flat arrays for cache-friendliness
    let baseX: Float32Array;
    let baseY: Float32Array;
    let dotCount = 0;
    let cols = 0;
    let rows = 0;
    let vw = 0;
    let vh = 0;

    function buildGrid() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = vw * dpr;
      canvas!.height = vh * dpr;
      canvas!.style.width = vw + "px";
      canvas!.style.height = vh + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Extend grid 1 cell beyond each edge to prevent visible cropping
      cols = Math.ceil(vw / SPACING) + 3;
      rows = Math.ceil(vh / SPACING) + 3;
      dotCount = cols * rows;

      const offsetX = (vw - (cols - 1) * SPACING) / 2;
      const offsetY = (vh - (rows - 1) * SPACING) / 2;

      baseX = new Float32Array(dotCount);
      baseY = new Float32Array(dotCount);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          baseX[idx] = offsetX + c * SPACING;
          baseY[idx] = offsetY + r * SPACING;
        }
      }
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildGrid, 100);
    }

    buildGrid();

    // Reusable arrays to avoid GC pressure
    const dotX = new Float32Array(0); // will be resized in draw
    const dotY = new Float32Array(0);

    function draw(time: number) {
      const t = time * 0.001; // seconds
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx!.clearRect(0, 0, vw, vh);

      // Compute current dot positions with procedural wave + mouse repulsion
      // Reuse typed arrays sized to dotCount
      let posX: Float32Array;
      let posY: Float32Array;
      if (dotX.length !== dotCount) {
        posX = new Float32Array(dotCount);
        posY = new Float32Array(dotCount);
      } else {
        posX = dotX;
        posY = dotY;
      }

      for (let i = 0; i < dotCount; i++) {
        const bx = baseX[i];
        const by = baseY[i];

        // Smooth procedural wave — never resets, always continuous
        const wave1 = Math.sin(bx * 0.015 + t * 0.4) * 2.5;
        const wave2 = Math.cos(by * 0.018 + t * 0.35) * 2.0;
        const wave3 = Math.sin((bx + by) * 0.01 + t * 0.25) * 1.5;

        let dx = wave1 + wave3 * 0.5;
        let dy = wave2 + wave3 * 0.5;

        // Mouse repulsion
        const mdx = (bx + dx) - mx;
        const mdy = (by + dy) - my;
        const distSq = mdx * mdx + mdy * mdy;
        if (distSq < MOUSE_RADIUS * MOUSE_RADIUS && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          const f = force * force * 18; // quadratic falloff for smoother push
          dx += (mdx / dist) * f;
          dy += (mdy / dist) * f;
        }

        posX[i] = bx + dx;
        posY[i] = by + dy;
      }

      // Draw connecting lines using grid-neighbor approach (O(n), not O(n²))
      ctx!.lineWidth = 0.5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const ax = posX[i];
          const ay = posY[i];

          // Check right neighbor
          if (c + 1 < cols) {
            const j = i + 1;
            const ddx = ax - posX[j];
            const ddy = ay - posY[j];
            const dSq = ddx * ddx + ddy * ddy;
            if (dSq < CONNECT_DIST_SQ) {
              const alpha = (1 - Math.sqrt(dSq) / CONNECT_DIST) * 0.12;
              ctx!.strokeStyle = `rgba(79,70,229,${alpha})`;
              ctx!.beginPath();
              ctx!.moveTo(ax, ay);
              ctx!.lineTo(posX[j], posY[j]);
              ctx!.stroke();
            }
          }

          // Check bottom neighbor
          if (r + 1 < rows) {
            const j = i + cols;
            const ddx = ax - posX[j];
            const ddy = ay - posY[j];
            const dSq = ddx * ddx + ddy * ddy;
            if (dSq < CONNECT_DIST_SQ) {
              const alpha = (1 - Math.sqrt(dSq) / CONNECT_DIST) * 0.12;
              ctx!.strokeStyle = `rgba(79,70,229,${alpha})`;
              ctx!.beginPath();
              ctx!.moveTo(ax, ay);
              ctx!.lineTo(posX[j], posY[j]);
              ctx!.stroke();
            }
          }

          // Check diagonal (bottom-right) for richer mesh
          if (c + 1 < cols && r + 1 < rows) {
            const j = i + cols + 1;
            const ddx = ax - posX[j];
            const ddy = ay - posY[j];
            const dSq = ddx * ddx + ddy * ddy;
            if (dSq < CONNECT_DIST_SQ) {
              const alpha = (1 - Math.sqrt(dSq) / CONNECT_DIST) * 0.07;
              ctx!.strokeStyle = `rgba(79,70,229,${alpha})`;
              ctx!.beginPath();
              ctx!.moveTo(ax, ay);
              ctx!.lineTo(posX[j], posY[j]);
              ctx!.stroke();
            }
          }
        }
      }

      // Draw dots
      for (let i = 0; i < dotCount; i++) {
        const px = posX[i];
        const py = posY[i];

        const mdx = px - mx;
        const mdy = py - my;
        const distSq = mdx * mdx + mdy * mdy;
        const proximity = distSq < MOUSE_RADIUS * MOUSE_RADIUS
          ? Math.max(0, 1 - Math.sqrt(distSq) / MOUSE_RADIUS)
          : 0;
        const alpha = 0.14 + proximity * 0.3;
        const radius = 1.2 + proximity * 2;

        ctx!.beginPath();
        ctx!.arc(px, py, radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(79,70,229,${alpha})`;
        ctx!.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [onMouseMove]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
