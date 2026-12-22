"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { profile, rotatingWords } from "@/data/portfolio";
import { primaryBtn, secondaryBtn } from "./buttons";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Portrait, SpecList } from "./portrait";
import { RouteMap } from "./route-map";

const ease = [0.22, 1, 0.36, 1] as const;

// "route optimizers, ML-powered platforms, RAG pipelines and offline-first apps"
function joinList(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
const builds = joinList(rotatingWords.filter((w) => w !== "secure systems"));

const rise = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};
const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease } },
};

const socials = [
  { href: profile.github, icon: GithubIcon, label: "GitHub" },
  { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
];

function Status() {
  return (
    <a
      href="#contact"
      className="focus-ring inline-flex items-center gap-2 rounded-md text-sm text-soft transition-colors duration-150 hover:text-fg"
    >
      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-[#4cc38a]" />
      {profile.status}
    </a>
  );
}

function RoleLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-soft ${className}`}>
      {profile.role} <span className="text-route">/</span> {profile.focus}
    </p>
  );
}

// Phones: the photo leads, full width, and a solid card overlaps its lower edge. The map gets its own panel below
function MobileHero() {
  return (
    <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.05 }} className="pb-12 sm:hidden">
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
          className="rounded-2xl border border-line bg-surface p-5 shadow-[0_16px_40px_rgb(0_0_0/0.45)]"
        >
          <Status />
          <h1 className="display mt-4 text-[2.125rem] leading-[1.04]">
            {profile.firstName}
            <br />
            {profile.lastName}
          </h1>
          <RoleLine className="mt-3 text-sm" />

          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href="#work" className={`${primaryBtn} h-12`}>
              See my work
              <ArrowDown className="h-4 w-4 shrink-0 max-[359px]:hidden" strokeWidth={1.5} />
            </a>
            <a href={profile.cv} download className={`${secondaryBtn} h-12`}>
              <Download className="h-4 w-4 shrink-0 text-soft max-[359px]:hidden" strokeWidth={1.5} />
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
                className="focus-ring inline-flex h-8 items-center gap-2 rounded-md text-sm text-soft transition-colors duration-150 hover:text-fg"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.p variants={rise} className="mt-8 px-1 text-lg leading-[1.6] text-fg/85">
          I build {builds} that keep working when things go wrong.
        </motion.p>
        <motion.div variants={fade} className="relative mt-8 h-[380px] overflow-hidden rounded-2xl border border-line">
          <RouteMap framing="centre" />
        </motion.div>
        <motion.div variants={rise} className="mt-8 px-1">
          <SpecList />
        </motion.div>
      </div>
    </motion.div>
  );
}

function DesktopHero() {
  return (
    <div className="relative hidden min-h-svh sm:block">
      <RouteMap framing="side" />
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.06, delayChildren: 0.1 }}
        className="pointer-events-none relative mx-auto flex min-h-svh max-w-[1320px] items-center px-5 pb-24 pt-24 md:px-8"
      >
        <div className="pointer-events-auto max-w-[24rem] lg:max-w-[40rem]">
          <motion.div variants={rise}>
            <Status />
          </motion.div>

          <motion.h1 variants={rise} className="display mt-6 text-[3.25rem] leading-[0.98] lg:text-[5.25rem] xl:text-[5.75rem]">
            {profile.firstName}
            <br />
            {profile.lastName}
          </motion.h1>

          <motion.div variants={rise}>
            <RoleLine className="mt-8 text-lg" />
          </motion.div>

          <motion.p variants={rise} className="mt-3 max-w-[31rem] text-lg leading-[1.6] text-fg/85">
            I build {builds} that keep working when things go wrong.
          </motion.p>

          <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className={`${primaryBtn} h-12 px-5`}>
              See my work
              <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a href={profile.cv} download className={`${secondaryBtn} h-12 px-5`}>
              <Download className="h-4 w-4 text-soft" strokeWidth={1.5} />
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
                  className="focus-ring grid h-10 w-10 place-items-center rounded-lg text-soft transition-colors duration-150 hover:bg-surface-2 hover:text-fg"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={rise}
          data-map-avoid
          className="pointer-events-auto absolute bottom-20 right-5 md:right-8"
        >
          <Portrait />
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative">
      <MobileHero />
      <DesktopHero />
    </section>
  );
}
