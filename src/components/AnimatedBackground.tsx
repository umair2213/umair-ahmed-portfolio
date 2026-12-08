import type { CSSProperties } from "react";

// Decorative full-page background. Server-rendered, no client JS.
// Fixed to the viewport so it covers the whole page while scrolling. Behind all content, pointer-events: none.
// Particle positions are derived from a fixed formula (not Math.random), so server and client markup match.

const PARTICLE_COUNT = 24;

function stable(seed: number, n: number): number {
  const x = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;
  return x - Math.floor(x); // 0..1
}

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  left: stable(i, 1) * 100,
  top: stable(i, 2) * 100,
  size: 2 + stable(i, 3) * 3,
  duration: 16 + stable(i, 4) * 18,
  delay: -stable(i, 5) * 24,
  dx: (stable(i, 6) - 0.5) * 140,
  dy: (stable(i, 7) - 0.5) * 140,
}));

export function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="bg-grid" />

      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />

      <div className="bg-orb orb-a" />
      <div className="bg-orb orb-b" />
      <div className="bg-orb orb-c" />
      <div className="bg-orb orb-d" />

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

      <svg className="bg-trails" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="trail-gradient" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" className="trail-stop-a" />
            <stop offset="100%" className="trail-stop-b" />
          </linearGradient>
        </defs>
        <path className="trail trail-1" pathLength={1500} d="M-40 700 C 280 520, 560 900, 980 560 S 1400 300, 1500 430" />
        <path className="trail trail-2" pathLength={1500} d="M-40 180 C 340 330, 690 40, 1060 230 S 1360 390, 1490 160" />
        <path className="trail trail-3" pathLength={1500} d="M180 960 C 500 790, 820 830, 1490 620" />
      </svg>
    </div>
  );
}
