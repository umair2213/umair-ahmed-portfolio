"use client";

import type { AnchorHTMLAttributes } from "react";
import { useRef } from "react";

// Anchor that drifts a few pixels toward the cursor, for primary calls to action.
// Only on fine pointers and without reduced motion. The offset is capped so the button never jumps.

const MAX_OFFSET = 6;

export function MagneticLink({ className = "", style, onPointerMove, onPointerLeave, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, (e.clientX - (rect.left + rect.width / 2)) * 0.25));
    const dy = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, (e.clientY - (rect.top + rect.height / 2)) * 0.25));
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const leave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    onPointerLeave?.(e);
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <a
      ref={ref}
      {...rest}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`will-change-transform ${className}`}
      style={{ transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease", ...style }}
    />
  );
}
