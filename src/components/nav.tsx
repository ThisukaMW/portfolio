"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const sections = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "wins", label: "Wins" },
  { id: "contact", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  const openPalette = () => window.dispatchEvent(new Event("open-command"));
  const solid = scrolled || open;

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ${
        solid ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className={`flex items-center gap-3 rounded-md text-[15px] font-medium ${focusRing}`}>
          <span className="grid h-7 w-7 place-items-center rounded-md bg-fg text-xs font-semibold text-bg">TW</span>
          <span className="hidden sm:inline">Thisuka</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`flex h-8 items-center rounded-md px-3 text-sm text-muted transition-colors duration-150 hover:bg-white/5 hover:text-fg ${focusRing}`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={openPalette}
            className={`hidden h-8 items-center gap-1 rounded-md px-2 text-muted transition-colors duration-150 hover:bg-white/5 hover:text-fg sm:flex ${focusRing}`}
            aria-label="Open command menu"
          >
            <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-xs leading-4">Ctrl K</kbd>
          </button>
          <a
            href="#contact"
            className={`flex h-9 items-center rounded-lg bg-fg px-4 text-sm font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`}
          >
            Hire me
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors duration-150 hover:text-fg md:hidden ${focusRing}`}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-[18px] w-[18px]" strokeWidth={1.5} /> : <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease }}
            className="mx-auto max-w-6xl px-5 pb-4 md:hidden"
          >
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex h-11 items-center rounded-lg px-3 text-base text-fg/90 transition-colors duration-150 hover:bg-white/5 ${focusRing}`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
