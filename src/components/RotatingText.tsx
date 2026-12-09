"use client";

import { useEffect, useState } from "react";

// Cycles through short specialisation phrases. All words are stacked in one grid cell, so the width never jumps.
// Only the visible word is exposed to assistive tech. Under reduced motion it stays on the first word.

export function RotatingText({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % words.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="inline-grid align-bottom">
      {words.map((w, i) => (
        <span
          key={w}
          aria-hidden={i !== index}
          className={`col-start-1 row-start-1 text-accent transition-all duration-500 ease-out ${
            i === index ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
