"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./reveal";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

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
    <section id="contact" className="relative pb-10 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-sm text-muted">
            <span className="text-accent-2">06</span> / Contact
          </p>
          <h2 className="text-5xl font-medium leading-[1.02] tracking-[-0.03em] md:text-8xl">
            Let&apos;s build
            <br />
            <span className="text-muted">something real</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-fg/75 md:mt-8 md:text-lg">
            I&apos;m looking for a full-stack software engineering internship and I&apos;m open to freelance work. If you have a hard problem
            and a team that ships, I&apos;d like to hear about it.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className={`inline-flex h-12 items-center gap-2 rounded-lg bg-fg px-5 font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`}
            >
              Say hello
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <button
              onClick={copy}
              className={`inline-flex h-12 items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 font-mono text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 hover:border-white/15 hover:bg-[#1a1a25] active:scale-[0.98] ${focusRing}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "y" : "n"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.5} />
                  ) : (
                    <Copy className="h-4 w-4 text-muted" strokeWidth={1.5} />
                  )}
                  {copied ? "Copied to clipboard" : profile.email}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href={profile.cv}
              download
              className={`inline-flex h-12 items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 text-sm font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[background-color,border-color,transform] duration-150 hover:border-white/15 hover:bg-[#1a1a25] active:scale-[0.98] ${focusRing}`}
            >
              <Download className="h-4 w-4 text-muted" strokeWidth={1.5} /> CV
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3">
          {links.map(({ label, sub, href, icon: Icon }, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={`group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-[background-color,border-color] duration-150 hover:border-white/15 hover:bg-surface-2 ${focusRing}`}
              >
                <span className="flex min-w-0 items-center gap-4">
                  <Icon className="h-[18px] w-[18px] shrink-0 text-muted" strokeWidth={1.5} />
                  <span className="min-w-0">
                    <span className="block font-medium">{label}</span>
                    <span className="block truncate text-sm text-muted">{sub}</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-colors duration-150 group-hover:text-fg"
                  strokeWidth={1.5}
                />
              </a>
            </Reveal>
          ))}
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-center text-sm text-muted md:mt-28 md:flex-row md:text-left">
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
