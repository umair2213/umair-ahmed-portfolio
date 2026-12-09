"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";

// Portrait with a pointer-driven parallax, a slow scroll parallax, and floating technology chips.
// Chips move at different depths from the portrait. Pointer effects are fine-pointer only; the float loop stops under reduced motion.

const CHIPS = [
  { label: "Python", pos: "-left-4 top-8", depth: -22, duration: 5.2 },
  { label: "LangGraph", pos: "-right-2 top-1/3", depth: 18, duration: 6.1 },
  { label: "RAG", pos: "-left-10 bottom-1/4", depth: 14, duration: 4.8 },
  { label: "PyTorch", pos: "-right-6 -top-3", depth: -12, duration: 5.6 },
  { label: "Qdrant", pos: "-right-2 bottom-6", depth: 24, duration: 6.4 },
  { label: "FastAPI", pos: "left-6 -bottom-4", depth: -16, duration: 5.0 },
];

function Chip({
  label,
  pos,
  depth,
  duration,
  px,
  py,
  reduce,
  index,
}: {
  label: string;
  pos: string;
  depth: number;
  duration: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduce: boolean;
  index: number;
}) {
  const x = useSpring(useTransform(px, (v) => v * depth), { stiffness: 120, damping: 18 });
  const y = useSpring(useTransform(py, (v) => v * depth), { stiffness: 120, damping: 18 });
  return (
    <motion.span
      aria-hidden="true"
      style={reduce ? undefined : { x, y }}
      className={`pointer-events-none absolute hidden rounded-full border border-line bg-surface/90 px-3 py-1 font-mono text-xs text-ink shadow-card sm:inline-flex ${pos}`}
    >
      <motion.span
        className="inline-flex"
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={reduce ? undefined : { duration, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
      >
        {label}
      </motion.span>
    </motion.span>
  );
}

export function HeroPortrait() {
  const reduce = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start end", "end start"] });
  const scrollY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const portraitX = useSpring(useTransform(px, (v) => v * -14), { stiffness: 120, damping: 20 });
  const portraitY = useSpring(useTransform(py, (v) => v * -14), { stiffness: 120, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div ref={wrapRef} className="relative justify-self-center md:justify-self-end" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* Soft silver light behind the portrait. Sits under the photo and never touches the text column. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--bg-silver-strong),transparent)]"
      />

      <motion.div style={reduce ? undefined : { x: portraitX, y: portraitY }} className="relative">
        <motion.div
          style={reduce ? undefined : { y: scrollY }}
          className="relative h-72 w-72 overflow-hidden rounded-3xl border border-line bg-surface shadow-photo sm:h-80 sm:w-80"
        >
          <Image src={withBasePath(profile.photo)} alt="Portrait of Umair Ahmed" fill priority sizes="(max-width: 640px) 288px, 320px" className="object-cover object-top" />
        </motion.div>
      </motion.div>

      {CHIPS.map((c, i) => (
        <Chip key={c.label} {...c} px={px} py={py} reduce={reduce} index={i} />
      ))}
    </div>
  );
}
