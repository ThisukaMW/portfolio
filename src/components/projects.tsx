"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { lightBtn, secondaryBtn } from "./buttons";
import { Diagram } from "./diagrams";
import { GithubIcon } from "./icons";
import { Reveal, SectionHeading } from "./reveal";

function ProjectStory({ p, i }: { p: Project; i: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article id={p.slug} className="scroll-mt-20 lg:flex lg:min-h-[88vh] lg:flex-col lg:justify-center lg:py-12">
      {/* Phones and tablets: the drawing sits above its story. Desktop: it lives on the shared stage */}
      <div className="mb-6 aspect-square overflow-hidden rounded-2xl p-3 sm:aspect-[16/10] sm:p-6 lg:hidden" style={{ backgroundColor: p.color }}>
        <Diagram slug={p.slug} color={p.color} />
      </div>

      <Reveal>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-soft">
          <span className="font-mono tabular-nums" style={{ color: p.color }}>{String(i + 1).padStart(2, "0")}</span>
          {p.badge && <span>{p.badge}</span>}
        </div>
        <h3 className="display mt-3 text-4xl leading-[1.05] md:text-5xl">{p.name}</h3>
        <p className="mt-3 text-lg text-soft">{p.title}</p>

        <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-line py-5">
          <p className="display text-4xl tabular-nums leading-none md:text-5xl" style={{ color: p.color }}>
            {p.metric.value}
          </p>
          <p className="max-w-[20rem] text-sm leading-snug text-soft md:text-base">{p.metric.label}</p>
        </div>

        <ul className="mt-6 space-y-3">
          {p.points.map((pt, j) => (
            <li
              key={pt}
              className={`gap-3 text-[15px] leading-relaxed text-fg/85 md:flex ${j >= 2 && !expanded ? "hidden" : "flex"}`}
            >
              <span aria-hidden className="mt-[10px] h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: p.color }} />
              {pt}
            </li>
          ))}
        </ul>
        {/* Phones show the first two points; desktop always shows them all */}
        {p.points.length > 2 && (
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="focus-ring mt-3 rounded-md py-1 text-sm font-medium text-soft transition-colors duration-150 hover:text-fg md:hidden"
          >
            {expanded ? "Show less" : `Show ${p.points.length - 2} more`}
          </button>
        )}

        <p className="mt-6 text-sm text-muted">Built with</p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] leading-6 text-soft">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className={`${lightBtn} h-11 px-4 text-sm`}>
              Live demo <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className={`${secondaryBtn} h-11 px-4 text-sm`}>
              <GithubIcon className="h-4 w-4 text-soft" /> Source
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

// Desktop only: one coloured stage stays put while the stories scroll past it
function Stage({ active }: { active: number }) {
  return (
    <div className="hidden lg:block">
      <div
        className="sticky top-24 grid h-[calc(100svh-8rem)] max-h-[820px] place-items-center overflow-hidden rounded-3xl transition-colors duration-500"
        style={{ backgroundColor: projects[active].color }}
      >
        {projects.map((p, i) => (
          <div
            key={p.slug}
            className={`absolute inset-8 transition-opacity duration-300 xl:inset-10 ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Diagram slug={p.slug} color={p.color} active={i === active} hidden={i !== active} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The story crossing the middle of the screen owns the stage
  useEffect(() => {
    const items = [...list.current!.children];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="work" className="relative mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        index="02"
        eyebrow="Selected work"
        title={
          <>
            Production-minded projects, <span className="text-fg">built under hackathon pressure</span> and shipped live
          </>
        }
      >
        All but one have their source public, most are live, and every one was built around a hard constraint: route optimisation,
        fairness in ML decisions, models that drift, retrieval quality, cryptographic trust, or working with no signal at all.
      </SectionHeading>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
        <div ref={list} className="space-y-20 lg:space-y-0">
          {projects.map((p, i) => (
            <ProjectStory key={p.slug} p={p} i={i} />
          ))}
        </div>
        <Stage active={active} />
      </div>
    </section>
  );
}
