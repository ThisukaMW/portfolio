"use client";

import Image from "next/image";
import { MotionConfig, motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { profile, rotatingWords } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Portrait, SpecList } from "./portrait";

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
const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease } },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

const primaryBtn = `inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-fg px-5 font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`;
const secondaryBtn = `inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface-2 px-5 font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 hover:border-white/15 hover:bg-[#1a1a25] active:scale-[0.98] ${focusRing}`;

const socials = [
  { href: profile.github, icon: GithubIcon, label: "GitHub" },
  { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
];

function Status() {
  return (
    <a
      href="#contact"
      className={`inline-flex items-center gap-2 rounded-md text-sm text-muted transition-colors duration-150 hover:text-fg ${focusRing}`}
    >
      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-[#4cc38a]" />
      {profile.status}
    </a>
  );
}

function RoleLine({ className = "" }: { className?: string }) {
  return (
    <p className={`font-mono text-muted ${className}`}>
      {profile.role} <span className="text-accent-2">/</span> {profile.focus}
    </p>
  );
}

// Phones: the photo leads, full width, and a solid card overlaps its lower edge
function MobileHero() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.05 }}
      className="pb-12 sm:hidden"
    >
      <motion.div variants={fade} className="relative h-[60svh] min-h-[360px] max-h-[560px] w-full overflow-hidden">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="100vw"
          className="object-cover object-[50%_20%]"
        />
        {/* Keeps the navbar readable over the photo, and melts the photo into the page below */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-bg/80 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg via-bg/70 to-transparent" />
      </motion.div>

      <div className="relative -mt-24 px-4">
        <motion.div
          variants={rise}
          className="rounded-2xl border border-line bg-surface p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.05)]"
        >
          <Status />
          <h1 className="mt-4 text-[2rem] font-medium leading-[1.06] tracking-[-0.03em]">
            {profile.firstName}
            <br />
            {profile.lastName}
          </h1>
          <RoleLine className="mt-3 text-xs" />

          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href="#work" className={`${primaryBtn} !px-3`}>
              See my work
              <ArrowDown className="h-4 w-4 shrink-0 max-[359px]:hidden" strokeWidth={1.5} />
            </a>
            <a href={profile.cv} download className={`${secondaryBtn} !px-3`}>
              <Download className="h-4 w-4 shrink-0 text-muted max-[359px]:hidden" strokeWidth={1.5} />
              Download CV
            </a>
          </div>

          <div className="mt-4 flex items-center gap-6 border-t border-line pt-4">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex h-8 items-center gap-2 rounded-md text-sm text-muted transition-colors duration-150 hover:text-fg ${focusRing}`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.p variants={rise} className="mt-8 px-1 text-lg leading-[1.6] text-fg/80">
          I build {builds} that keep working when things go wrong.
        </motion.p>
        <motion.div variants={rise} className="mt-8 border-t border-line px-1 pt-6">
          <SpecList />
        </motion.div>
      </div>
    </motion.div>
  );
}

function DesktopHero() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
      className="mx-auto hidden w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:grid md:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16"
    >
      <div>
        <motion.div variants={rise}>
          <Status />
        </motion.div>

        <motion.h1
          variants={rise}
          className="mt-6 text-6xl font-medium md:mt-8 leading-[1.04] tracking-[-0.03em] lg:text-[5rem]"
        >
          {profile.firstName}
          <br />
          {profile.lastName}
        </motion.h1>

        <motion.div variants={rise}>
          <RoleLine className="mt-6 text-sm" />
        </motion.div>

        <motion.p variants={rise} className="mt-4 max-w-[36rem] text-lg leading-[1.6] text-fg/80 md:text-xl">
          I build {builds} that keep working when things go wrong.
        </motion.p>

        <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" className={primaryBtn}>
            See my work
            <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
          </a>
          <a href={profile.cv} download className={secondaryBtn}>
            <Download className="h-4 w-4 text-muted" strokeWidth={1.5} />
            Download CV
          </a>
          <div className="ml-1 flex items-center gap-1">
            {socials.map(({ href, icon: Icon, label }) => (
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
  );
}

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="top" className="relative sm:flex sm:min-h-svh sm:items-center sm:pb-16 sm:pt-28 md:pb-24 md:pt-32">
        <MobileHero />
        <DesktopHero />
      </section>
    </MotionConfig>
  );
}
