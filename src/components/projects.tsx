"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { GithubIcon } from "./icons";
import { Reveal, SectionHeading } from "./reveal";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

// The one place each project's own colour appears: its headline number
function MetricPanel({ p }: { p: Project }) {
  return (
    <div className="rounded-xl border border-line bg-surface-2 p-5 lg:col-start-2 lg:row-start-1 lg:p-7">
      <span className="font-mono text-xs text-muted">{p.name}</span>
      <p className="mt-6 text-5xl font-medium tabular-nums tracking-[-0.03em] md:text-6xl" style={{ color: p.color }}>
        {p.metric.value}
      </p>
      <p className="mt-2 text-sm text-fg/80 md:text-base">{p.metric.label}</p>
    </div>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      id={p.slug}
      className="scroll-mt-20 rounded-2xl border border-line bg-surface p-2 transition-colors duration-150 hover:border-white/15"
    >
      {/* Phones: number, story, then stack and links. Desktop: story on the left, number with stack and links on the right */}
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6">
        <MetricPanel p={p} />

        <div className="flex flex-col p-4 md:p-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            {p.badge && (
              <span className="rounded-md border border-line px-2 py-1 font-mono text-xs leading-4 text-fg/80">{p.badge}</span>
            )}
          </div>
          <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] md:text-4xl">{p.name}</h3>
          <p className="mt-2 text-base text-muted md:text-lg">{p.title}</p>

          <ul className="mt-6 space-y-3">
            {p.points.map((pt, j) => (
              <li
                key={pt}
                className={`gap-3 text-sm leading-relaxed text-fg/85 md:flex md:text-[15px] ${j >= 2 && !expanded ? "hidden" : "flex"}`}
              >
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted md:mt-2.5" />
                {pt}
              </li>
            ))}
          </ul>
          {/* Phones show the first two points; desktop always shows them all */}
          {p.points.length > 2 && (
            <button
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className={`mt-3 self-start rounded-md py-1 text-sm font-medium text-muted transition-colors duration-150 hover:text-fg md:hidden ${focusRing}`}
            >
              {expanded ? "Show less" : `Show ${p.points.length - 2} more`}
            </button>
          )}
        </div>

        <div className="px-4 pb-4 md:px-6 md:pb-6 lg:col-start-2 lg:row-start-2 lg:px-7 lg:pt-6">
          <p className="font-mono text-xs text-muted">Built with</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-md border border-line px-2 py-1 font-mono text-xs leading-4 text-fg/80">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-4 text-sm font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] ${focusRing}`}
              >
                Live demo <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 text-sm font-medium transition-[background-color,border-color,transform] duration-150 hover:border-white/15 hover:bg-[#1a1a25] active:scale-[0.98] ${focusRing}`}
            >
              <GithubIcon className="h-4 w-4 text-muted" /> Source
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeading
        index="02"
        eyebrow="Selected work"
        title={
          <>
            Production-minded projects, <span className="text-fg">built under hackathon pressure</span> and shipped live
          </>
        }
      >
        Each one has its source public, most are live, and every one was built around a hard constraint: route optimisation,
        fairness in ML decisions, models that drift, retrieval quality, cryptographic trust, or working with no signal at all.
      </SectionHeading>

      <div className="space-y-4 md:space-y-6">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <ProjectCard p={p} i={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
