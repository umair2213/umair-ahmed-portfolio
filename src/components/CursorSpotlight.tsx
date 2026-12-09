"use client";

import { useEffect, useRef } from "react";

// Page-wide soft light that follows the cursor with easing. Sits above the background canvas and below content.
// Only runs on fine pointers without reduced motion; the loop stops once the glow has caught up with the cursor.

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const target = { x: -1000, y: -1000 };
    const current = { x: -1000, y: -1000 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      el.style.transform = `translate3d(${current.x - 260}px, ${current.y - 260}px, 0)`;
      if (Math.abs(target.x - current.x) > 0.5 || Math.abs(target.y - current.y) > 0.5) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      el.classList.add("is-on");
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) el.classList.remove("is-on");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="spot-glow" />;
}
