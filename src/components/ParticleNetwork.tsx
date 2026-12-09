"use client";

import { useEffect, useRef } from "react";

// Canvas particle network: drifting points joined by lines that fade with distance.
// The cursor gently pushes nearby points away and draws a faint line to itself.
// The canvas has pointer-events: none, and the cursor is read from window events, so content stays fully clickable.
// Performance: DPR capped at 2, fewer particles on small screens, loop paused while the tab is hidden,
// no loop at all under prefers-reduced-motion (one static frame is drawn instead).

type Particle = { x: number; y: number; vx: number; vy: number; r: number };

const LINK_DISTANCE = 130;
const CURSOR_RADIUS = 150;
const CURSOR_PUSH = 0.035;
const MAX_SPEED = 0.6;
const MAX_DPR = 2;

function particleCount(width: number, height: number, mobile: boolean): number {
  if (mobile) return 34;
  return Math.min(110, Math.round((width * height) / 16000));
}

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 640px)");
    const fineQuery = window.matchMedia("(pointer: fine)");
    const reduced = reduceQuery.matches;

    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    let frame = 0;
    const cursor = { x: 0, y: 0, active: false };
    const isDark = () => document.documentElement.dataset.theme === "dark";

    const spawn = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 0.9 + Math.random() * 1.2,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep existing particles where they are; only add or drop the difference, so mobile address-bar resizes don't reshuffle the network.
      const n = particleCount(width, height, mobileQuery.matches);
      particles.forEach((p) => {
        p.x = Math.min(p.x, width);
        p.y = Math.min(p.y, height);
      });
      while (particles.length < n) particles.push(spawn());
      particles.length = n;
    };

    const step = () => {
      for (const p of particles) {
        if (cursor.active) {
          const dx = p.x - cursor.x;
          const dy = p.y - cursor.y;
          const d = Math.hypot(dx, dy);
          if (d > 0 && d < CURSOR_RADIUS) {
            const force = (1 - d / CURSOR_RADIUS) * CURSOR_PUSH;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED;
          p.vy = (p.vy / speed) * MAX_SPEED;
        }
        // Slight decay keeps pushed particles from accelerating forever.
        p.vx *= 0.995;
        p.vy *= 0.995;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) {
          p.vx = -p.vx;
          p.x = Math.min(Math.max(p.x, 0), width);
        }
        if (p.y < 0 || p.y > height) {
          p.vy = -p.vy;
          p.y = Math.min(Math.max(p.y, 0), height);
        }
      }
    };

    const draw = () => {
      const dark = isDark();
      const rgb = dark ? "230, 230, 230" : "90, 90, 100";
      const lineMax = dark ? 0.26 : 0.2;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DISTANCE * LINK_DISTANCE) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DISTANCE) * lineMax;
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (cursor.active) {
        for (const p of particles) {
          const d = Math.hypot(p.x - cursor.x, p.y - cursor.y);
          if (d < CURSOR_RADIUS) {
            const alpha = (1 - d / CURSOR_RADIUS) * (dark ? 0.35 : 0.28);
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(cursor.x, cursor.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = `rgba(${rgb}, ${dark ? 0.7 : 0.55})`;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      step();
      draw();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!reduced && !frame && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onResize = () => {
      resize();
      if (reduced) draw();
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onPointerMove = (e: PointerEvent) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      cursor.active = true;
    };
    // Leaving the window fires pointerout with no related target.
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) cursor.active = false;
    };

    resize();
    if (reduced) draw();
    start();

    const themeObserver = new MutationObserver(() => {
      if (reduced) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const pointerOn = !reduced && fineQuery.matches;
    if (pointerOn) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerout", onPointerOut);
    }
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (pointerOn) {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerout", onPointerOut);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />;
}
