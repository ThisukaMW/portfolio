"use client";

import { MotionConfig, motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { profile, rotatingWords } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Avatar, Portrait, SpecList } from "./portrait";

const ease = [0.22, 1, 0.36, 1] as const;

// "route optimizers, ML-powered platforms, RAG pipelines and offline-first apps"
function joinList(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
const builds = joinList(rotatingWords.filter((w) => w !== "secure systems"));

const rise = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="top" className="relative flex min-h-svh items-center pb-16 pt-24 md:pb-24 md:pt-32">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
          className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16"
        >
          <div>
            <motion.div variants={rise} className="flex items-center gap-4">
              <div className="sm:hidden">
                <Avatar />
              </div>
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-md text-sm text-muted transition-colors duration-150 hover:text-fg ${focusRing}`}
              >
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-[#4cc38a]" />
                {profile.status}
              </a>
            </motion.div>

            <motion.h1
              variants={rise}
              className="mt-6 text-[2.5rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-6xl md:mt-8 lg:text-[5rem]"
            >
              {profile.firstName}
              <br />
              {profile.lastName}
            </motion.h1>

            <motion.p variants={rise} className="mt-6 font-mono text-[13px] text-muted sm:text-sm">
              {profile.role} <span className="text-accent-2">/</span> {profile.focus}
            </motion.p>

            <motion.p
              variants={rise}
              className="mt-4 max-w-[36rem] text-lg leading-[1.6] text-fg/80 md:text-xl"
            >
              I build {builds} that keep working when things go wrong.
            </motion.p>

            {/* Phones: two equal buttons, then labelled social links. From sm up: one row, icon-only socials */}
            <motion.div variants={rise} className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <div className="grid grid-cols-2 gap-3 sm:flex">
                <a
                  href="#work"
                  className={`inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-fg px-4 font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] sm:px-5 ${focusRing}`}
                >
                  See my work
                  <ArrowDown className="h-4 w-4 max-[359px]:hidden" strokeWidth={1.5} />
                </a>
                <a
                  href={profile.cv}
                  download
                  className={`inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface-2 px-4 font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 hover:border-white/15 hover:bg-[#1a1a25] active:scale-[0.98] sm:px-5 ${focusRing}`}
                >
                  <Download className="h-4 w-4 text-muted max-[359px]:hidden" strokeWidth={1.5} />
                  Download CV
                </a>
              </div>
              <div className="flex items-center gap-6 sm:ml-1 sm:gap-1">
                {[
                  { href: profile.github, icon: GithubIcon, label: "GitHub" },
                  { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex h-10 items-center gap-2 rounded-lg text-sm text-muted transition-colors duration-150 hover:text-fg sm:w-10 sm:justify-center sm:hover:bg-white/5 ${focusRing}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    <span className="sm:sr-only">{label}</span>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Phones get the photo as the avatar above, so the spec rows sit here instead of under the big card */}
            <motion.div variants={rise} className="mt-8 border-t border-line pt-6 sm:hidden">
              <SpecList />
            </motion.div>
          </div>

          <motion.div variants={rise} className="hidden sm:block">
            <Portrait />
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
