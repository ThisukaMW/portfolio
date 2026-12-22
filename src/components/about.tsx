"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { certifications, education, marquee, profile, stats } from "@/data/portfolio";
import { Counter, Reveal, SectionHeading } from "./reveal";

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="mask-fade-x relative overflow-hidden border-y border-line py-6">
      <div className="flex w-max animate-marquee gap-14 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= marquee.length} className="display text-xl text-soft md:text-2xl">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const terminalLines = [
  { k: "name", v: `"${profile.name}"` },
  { k: "role", v: `"${profile.role} · ${profile.focus}"` },
  { k: "based_in", v: `"${profile.location}"` },
  { k: "studying", v: `"B.Sc (Hons) IT @ University of Moratuwa"` },
  { k: "stack", v: `["TypeScript", "React", "Next.js", "Node.js", "Python"]` },
  { k: "loves", v: `["system design", "ML in prod", "basketball"]` },
  { k: "status", v: `"open_to_internships"` },
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= terminalLines.length) clearInterval(id);
        return n + 1;
      });
    }, 180);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="h-full overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex h-10 items-center border-b border-line px-4 font-mono text-xs text-soft">~/thisuka/whoami.ts</div>
      <pre className="min-h-[21rem] whitespace-pre-wrap break-words p-5 font-mono text-xs leading-6 md:p-8 md:text-[15px] md:leading-8">
        <span className="text-muted">$ npx whoami</span>
        {"\n"}
        <span className="text-muted">const</span> <span className="text-route">me</span> = {"{"}
        {terminalLines.slice(0, shown).map((l) => (
          <motion.span
            key={l.k}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="block pl-[2ch]"
          >
            <span className="text-fg">{l.k}</span>: <span className="text-soft">{l.v}</span>,
            {l.k === "status" && (
              <span aria-hidden className="ml-2 inline-block h-2 w-2 rounded-full bg-[#4cc38a] align-middle" />
            )}
          </motion.span>
        ))}
        {shown > terminalLines.length && <span className="block">{"}"};</span>}
      </pre>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        index="01"
        eyebrow="About"
        title={
          <>
            I care about the parts that break: <span className="text-fg">offline sync, bad inputs, flaky APIs</span>, and the users who
            hit them
          </>
        }
      >
        {profile.summary}
      </SectionHeading>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <Terminal />
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="flex h-full flex-col border-t border-fg/25 pt-4">
                <p className={`display text-5xl tabular-nums leading-none md:text-7xl ${i === 0 ? "text-route" : ""}`}>
                  <Counter value={s.value} decimals={s.decimals} />
                  {s.suffix}
                </p>
                <p className="mt-4 text-base font-medium md:text-lg">{s.label}</p>
                <p className="mt-1 text-sm text-soft">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Education, newest first, as stops along one line */}
      <ol className="relative mt-20 grid grid-cols-1 gap-10 md:mt-28 md:grid-cols-3 md:gap-8">
        <span aria-hidden className="absolute bottom-6 left-[7px] top-2 w-0.5 bg-line md:bottom-auto md:left-2 md:right-0 md:top-[7px] md:h-0.5 md:w-auto" />
        {education.map((e, i) => (
          <li key={e.title} className="relative pl-10 md:pl-0 md:pt-10">
            <span aria-hidden className={`absolute left-0 top-1 h-4 w-4 rounded-full border-[3px] border-fg md:top-0 ${i === 0 ? "bg-route" : "bg-bg"}`} />
            <Reveal delay={i * 0.05}>
              <p className="font-mono text-sm tabular-nums text-soft">{e.period}</p>
              <p className="mt-3 text-xl font-medium leading-snug">{e.title}</p>
              <p className="mt-1 text-base text-soft">{e.org}</p>
              {e.detail && <p className="mt-3 text-[15px] leading-relaxed text-fg/85">{e.detail}</p>}
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mt-16 border-b border-line md:mt-20">
        {certifications.map((c) => (
          <a
            key={c.credentialId}
            href={c.url}
            target="_blank"
            rel="noreferrer"
            className="focus-ring group flex items-center gap-4 border-t border-line py-5 transition-colors duration-150 hover:bg-surface md:gap-6 md:px-4"
          >
            <BadgeCheck className="h-[18px] w-[18px] shrink-0 text-route" strokeWidth={1.5} />
            <div className="min-w-0 flex-1 md:grid md:grid-cols-[1.2fr_1fr_1.4fr] md:items-baseline md:gap-6">
              <p className="font-medium">{c.title}</p>
              <p className="mt-0.5 text-sm text-soft">
                {c.issuer} · Issued {c.issued}
              </p>
              <p className="mt-1 hidden truncate font-mono text-xs text-muted sm:block">ID {c.credentialId}</p>
            </div>
            <span className="flex shrink-0 items-center gap-1 text-sm text-soft transition-colors duration-150 group-hover:text-fg">
              <span className="hidden sm:inline">Verify</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
