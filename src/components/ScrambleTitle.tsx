"use client";

import { useEffect, useRef, useState } from "react";

// Restrained text scramble for section headings: plays once when the heading scrolls into view.
// The final text is rendered on the server and on first paint, so content is never hidden and crawlers read the real title.

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const DURATION = 650;

export function ScrambleTitle({ id, text, className = "" }: { id: string; text: string; className?: string }) {
  const [shown, setShown] = useState(text);
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        const revealed = Math.floor(t * text.length);
        setShown(
          text
            .split("")
            .map((c, i) => (c === " " || i < revealed ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(""),
        );
        if (t < 1) frame = requestAnimationFrame(tick);
        else setShown(text);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <h2 ref={ref} id={id} className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </h2>
  );
}
