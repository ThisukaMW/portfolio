"use client";

import { MotionConfig, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import type { PointerEvent, ReactNode } from "react";
import { profile, rotatingWords } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Portrait } from "./portrait";

const ease = [0.22, 1, 0.36, 1] as const;

// "route optimizers, ML-powered platforms, RAG pipelines and offline-first apps"
function joinList(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
const builds = joinList(rotatingWords.filter((w) => w !== "secure systems"));

// Still used by the contact section
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.3);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const rise = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="top" className="relative flex min-h-svh items-center pb-16 pt-28 md:pb-24 md:pt-32">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
          className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16"
        >
          <div>
            <motion.a
              variants={rise}
              href="#contact"
              className={`inline-flex items-center gap-2 rounded-md text-sm text-muted transition-colors duration-150 hover:text-fg ${focusRing}`}
            >
              <span aria-hidden className="h-2 w-2 rounded-full bg-[#4cc38a]" />
              {profile.status}
            </motion.a>

            <motion.h1
              variants={rise}
              className="mt-6 text-[2.5rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-6xl md:mt-8 lg:text-[5rem]"
            >
              {profile.firstName}
              <br />
              {profile.lastName}
            </motion.h1>

            <motion.p variants={rise} className="mt-6 font-mono text-sm text-muted">
              {profile.role} <span className="text-accent-2">/</span> {profile.focus}
            </motion.p>

            <motion.p
              variants={rise}
              className="mt-4 max-w-[36rem] text-lg leading-[1.6] text-fg/80 md:text-xl"
            >
              I build {builds} that keep working when things go wrong.
            </motion.p>

            <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className={`inline-flex h-12 items-center gap-2 rounded-lg bg-fg px-5 font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`}
              >
                See my work
                <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={profile.cv}
                download
                className={`inline-flex h-12 items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 hover:border-white/15 hover:bg-[#1a1a25] active:scale-[0.98] ${focusRing}`}
              >
                <Download className="h-4 w-4 text-muted" strokeWidth={1.5} />
                Download CV
              </a>
              <div className="ml-1 flex items-center gap-1">
                {[
                  { href: profile.github, icon: GithubIcon, label: "GitHub" },
                  { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={`grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors duration-150 hover:bg-white/5 hover:text-fg ${focusRing}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div variants={rise}>
            <Portrait />
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
