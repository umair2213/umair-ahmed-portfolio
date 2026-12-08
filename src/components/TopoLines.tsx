"use client";

import { motion, useReducedMotion } from "framer-motion";

// Topographic contour lines, drawn as closed paths around two off-centre sources.
// Each path is morphed between two phases of the same shape with framer-motion. Paths keep the same
// number of points, so the interpolation stays smooth. Under reduced motion the contours stay static.

const PTS = 64;

type Contour = { cx: number; cy: number; r: number; amp: number; seed: number; hi: boolean };

const CONTOURS: Contour[] = [
  // cluster A, top right (kept away from the hero text)
  { cx: 1080, cy: 360, r: 90, amp: 0.16, seed: 0.4, hi: false },
  { cx: 1080, cy: 360, r: 170, amp: 0.14, seed: 1.1, hi: true },
  { cx: 1080, cy: 360, r: 260, amp: 0.12, seed: 2.0, hi: false },
  { cx: 1080, cy: 360, r: 360, amp: 0.1, seed: 2.9, hi: true },
  { cx: 1080, cy: 360, r: 470, amp: 0.09, seed: 3.7, hi: false },
  // cluster B, bottom left, very faint
  { cx: 260, cy: 760, r: 120, amp: 0.18, seed: 0.9, hi: true },
  { cx: 260, cy: 760, r: 230, amp: 0.13, seed: 1.9, hi: false },
  { cx: 260, cy: 760, r: 350, amp: 0.1, seed: 3.1, hi: true },
];

function ring(c: Contour, phase: number): string {
  let d = "";
  for (let i = 0; i < PTS; i++) {
    const t = (i / PTS) * Math.PI * 2;
    const wobble = Math.sin(3 * t + c.seed + phase) * 0.6 + Math.sin(5 * t - c.seed * 1.3 + phase * 0.7) * 0.4;
    const rad = c.r * (1 + c.amp * wobble);
    const x = c.cx + rad * Math.cos(t);
    const y = c.cy + rad * Math.sin(t) * 0.78; // flatten slightly, so the rings read as a landscape
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

export function TopoLines() {
  const reduce = useReducedMotion();
  return (
    <svg className="bg-topo" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {CONTOURS.map((c, i) => {
        const from = ring(c, 0);
        const to = ring(c, 1.15);
        return (
          <motion.path
            key={i}
            className={`topo-line ${c.hi ? "topo-hi" : "topo-dim"}`}
            d={from}
            animate={reduce ? undefined : { d: [from, to, from] }}
            transition={reduce ? undefined : { duration: 26 + i * 3, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}
    </svg>
  );
}
