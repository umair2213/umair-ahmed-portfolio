"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";
import { ThemeToggle } from "./ThemeToggle";

// Tracks which section is in the reading band near the top of the viewport.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const SECTION_IDS = navLinks.map((l) => l.href.slice(1));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const active = useActiveSection(SECTION_IDS);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-base font-semibold tracking-tight">
          Umair<span className="text-accent"> Ahmed</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => {
            const id = l.href.slice(1);
            const isActive = active === id;
            return (
              <li key={l.href} className="relative">
                <a
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`block py-1 text-sm transition-colors hover:text-ink ${isActive ? "text-ink" : "text-muted"}`}
                >
                  {l.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId={reduce ? undefined : "nav-active"}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={withBasePath(profile.cv)}
            download
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-on-ink transition-all duration-300 hover:bg-accent hover:text-on-accent active:scale-[0.97] sm:inline-flex"
          >
            <Download size={15} aria-hidden="true" /> Download CV
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border-t border-line bg-bg px-5 pb-5 lg:hidden"
          >
            <ul className="flex flex-col py-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === l.href.slice(1) ? "location" : undefined}
                    className={`block py-3 text-base ${active === l.href.slice(1) ? "text-accent" : "text-ink"}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={withBasePath(profile.cv)} download className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-on-ink">
              <Download size={15} aria-hidden="true" /> Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
