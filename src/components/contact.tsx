"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./reveal";

// The panel is the route colour, so its buttons are drawn in ink
const panelBtn =
  "inline-flex h-12 items-center gap-2 rounded-lg px-5 font-medium transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-bg";
const outlineBtn = `${panelBtn} border border-bg/35 text-bg hover:bg-bg/10`;

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const links = [
    { label: "GitHub", sub: "@ThisukaMW", href: profile.github, icon: GithubIcon },
    { label: "LinkedIn", sub: "thisuka-warsavithana", href: profile.linkedin, icon: LinkedinIcon },
    { label: "Email", sub: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <section id="contact" className="relative pb-10 pt-12 md:pt-20">
      <div className="mx-auto max-w-[1320px] px-3 md:px-8">
        <Reveal>
          <div className="rounded-3xl bg-route px-5 py-12 text-bg md:px-14 md:py-20">
            <p className="mb-8 flex items-center gap-3 text-sm md:mb-12">
              <span aria-hidden className="h-3 w-3 rounded-full border-[2.5px] border-bg" />
              <span className="font-mono tabular-nums">06</span>
              <span className="-ml-1">/ Contact</span>
            </p>
            <h2 className="display text-[2.75rem] leading-[0.98] sm:text-6xl lg:text-[7rem] xl:text-[8rem]">
              Let&apos;s build
              <br />
              something real
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed md:mt-12 md:text-xl">
              I&apos;m looking for a full-stack software engineering internship and I&apos;m open to freelance work. If you have a hard problem
              and a team that ships, I&apos;d like to hear about it.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className={`${panelBtn} bg-bg text-fg hover:bg-surface-2`}>
                Say hello
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <button onClick={copy} className={outlineBtn}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "y" : "n"}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? <Check className="h-4 w-4" strokeWidth={1.5} /> : <Copy className="h-4 w-4" strokeWidth={1.5} />}
                    {copied ? "Copied to clipboard" : profile.email}
                  </motion.span>
                </AnimatePresence>
              </button>
              <a href={profile.cv} download className={outlineBtn}>
                <Download className="h-4 w-4" strokeWidth={1.5} /> CV
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 px-2 md:mt-16 md:grid-cols-3 md:gap-8 md:px-0">
          {links.map(({ label, sub, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="focus-ring group flex items-center justify-between gap-4 border-t border-line py-5 transition-colors duration-150 hover:border-fg/50"
            >
              <span className="flex min-w-0 items-center gap-4">
                <Icon className="h-[18px] w-[18px] shrink-0 text-soft" strokeWidth={1.5} />
                <span className="min-w-0">
                  <span className="block font-medium">{label}</span>
                  <span className="block truncate text-sm text-soft">{sub}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-soft transition-colors duration-150 group-hover:text-fg" strokeWidth={1.5} />
            </a>
          ))}
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-center text-sm text-soft md:mt-20 md:flex-row md:text-left">
          <p>© 2026 {profile.name}. Designed &amp; built in Moratuwa, Sri Lanka</p>
          <p className="hidden font-mono text-xs md:block">
            Next.js · Tailwind · Motion · press{" "}
            <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-fg/80">Ctrl K</kbd>
          </p>
        </footer>
      </div>
    </section>
  );
}
