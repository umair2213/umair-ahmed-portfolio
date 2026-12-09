import { TopoLines } from "./TopoLines";
import { ParticleNetwork } from "./ParticleNetwork";

// Decorative full-page background. Fixed to the viewport so it stays behind all content while scrolling.
// z-index -1, pointer-events none. The particle network is a canvas layer; everything else is CSS or SVG.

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

      <ParticleNetwork />

      <div className="bg-vignette" />
    </div>
  );
}
