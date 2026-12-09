"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

// Wraps a card with a subtle pointer-driven 3D tilt and a radial spotlight that follows the cursor.
// Tilt is capped at 4 degrees. Both effects are skipped on touch and under prefers-reduced-motion.
// The card's own .lift hover (translate and shadow) still applies on the inner element.

const MAX_TILT = 4;

export function TiltCard({
  children,
  className = "",
  radius = "rounded-2xl",
}: {
  children: ReactNode;
  className?: string;
  radius?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const enabled = () =>
    window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || !enabled()) return;
    const rect = outer.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * MAX_TILT * 2;
    const ry = (px - 0.5) * MAX_TILT * 2;
    inner.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    inner.style.setProperty("--sx", `${(px * 100).toFixed(1)}%`);
    inner.style.setProperty("--sy", `${(py * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    if (innerRef.current) innerRef.current.style.transform = "";
  };

  return (
    <div ref={outerRef} className={`h-full ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={innerRef} className="tilt relative h-full transition-transform duration-300 ease-out will-change-transform">
        {children}
        <div aria-hidden="true" className={`tilt-spot pointer-events-none absolute inset-0 ${radius}`} />
      </div>
    </div>
  );
}
