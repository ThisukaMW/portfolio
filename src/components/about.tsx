"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { certifications, education, marquee, profile, stats } from "@/data/portfolio";
import { Counter, Reveal, SectionHeading } from "./reveal";

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="mask-fade-x relative overflow-hidden border-y border-line py-5">
      <div className="flex w-max animate-marquee gap-12">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= marquee.length} className="text-xl font-medium text-muted md:text-2xl">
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
      <div className="flex h-10 items-center border-b border-line px-4 font-mono text-xs text-muted">~/thisuka/whoami.ts</div>
      <pre className="whitespace-pre-wrap break-words p-5 font-mono text-xs leading-6 md:p-6 md:text-sm md:leading-7">
        <span className="text-muted">$ npx whoami</span>
        {"\n"}
        <span className="text-muted">const</span> <span className="text-accent-2">me</span> = {"{"}
        {terminalLines.slice(0, shown).map((l) => (
          <motion.span
            key={l.k}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="block pl-[2ch]"
          >
            <span className="text-fg">{l.k}</span>: <span className="text-fg/65">{l.v}</span>,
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
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-40">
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Reveal>
          <Terminal />
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-4 md:p-6">
                <p className={`text-4xl font-medium tabular-nums tracking-[-0.02em] md:text-5xl ${i === 0 ? "text-accent-2" : ""}`}>
                  <Counter value={s.value} decimals={s.decimals} />
                  {s.suffix}
                </p>
                <div className="mt-4 md:mt-6">
                  <p className="text-sm font-medium md:text-base">{s.label}</p>
                  <p className="mt-1 text-xs text-muted md:text-sm">{s.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-line bg-surface p-5 md:p-6">
              <p className="font-mono text-xs text-muted">{e.period}</p>
              <p className="mt-3 text-lg font-medium leading-snug">{e.title}</p>
              <p className="mt-1 text-sm text-muted">{e.org}</p>
              {e.detail && <p className="mt-4 text-sm text-fg/80">{e.detail}</p>}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal key={c.credentialId} delay={i * 0.08}>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-white/15 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2"
            >
              <BadgeCheck className="h-[18px] w-[18px] shrink-0 text-muted" strokeWidth={1.5} />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{c.title}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {c.issuer} · Issued {c.issued}
                </p>
                <p className="mt-1 hidden truncate font-mono text-xs text-muted sm:block">ID {c.credentialId}</p>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-sm text-muted transition-colors duration-150 group-hover:text-fg">
                <span className="hidden sm:inline">Verify</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
