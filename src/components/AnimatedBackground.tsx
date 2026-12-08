import type { CSSProperties } from "react";
import { TopoLines } from "./TopoLines";

// Decorative full-page background, replacing the earlier blue/purple aurora.
// Fixed to the viewport so it stays behind all content while scrolling. z-index -1, pointer-events none.
// Particle positions come from a fixed formula (not Math.random), so server and client markup match.

const PARTICLE_COUNT = 22;

function stable(seed: number, n: number): number {
  const x = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;
  return x - Math.floor(x); // 0..1
}

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  left: stable(i, 1) * 100,
  top: stable(i, 2) * 100,
  size: 1 + stable(i, 3) * 1.6,
  duration: 12 + stable(i, 4) * 16,
  delay: -stable(i, 5) * 24,
  dx: (stable(i, 6) - 0.5) * 120,
  dy: (stable(i, 7) - 0.5) * 120,
}));

export function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="silver silver-a" />
      <div className="silver silver-b" />
      <div className="silver silver-c" />
      <div className="sheen" />

      <div className="bg-dots" />

      <TopoLines />

      <svg className="bg-geo" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {/* Slow-turning dashed ring, top right */}
        <g className="geo-ring">
          <circle cx="1150" cy="180" r="300" fill="none" strokeWidth="1" strokeDasharray="2 9" />
        </g>
        {/* Fine arc and diagonals, bottom left */}
        <path className="geo-line" d="M40 820 A380 380 0 0 1 420 440" />
        <path className="geo-line" d="M0 600 L340 260" />
        <path className="geo-line" d="M90 900 L520 480" />
        {/* Rotated square, lower right */}
        <rect className="geo-line" x="1040" y="600" width="180" height="180" transform="rotate(45 1130 690)" />
        {/* Vertical technical rule and a small crosshair */}
        <path className="geo-line" d="M1368 0 V900" />
        <path className="geo-line" d="M690 120 H710 M700 110 V130" />
      </svg>

      <div className="bg-particles">
        {PARTICLES.map((p, i) => {
          const style = {
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--dx": `${p.dx}px`,
            "--dy": `${p.dy}px`,
          } as CSSProperties;
          return <span key={i} className="particle" style={style} />;
        })}
      </div>

      <div className="bg-vignette" />
    </div>
  );
}
