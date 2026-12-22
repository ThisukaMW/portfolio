"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Medal, Trophy } from "lucide-react";
import { achievements, beyond, projects, type Achievement } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./reveal";

// What each podium project does, in one line
const story: Record<string, { lead: string; name: string; rest: string }> = {
  resolvex: {
    lead: "Won with",
    name: "ResolveX",
    rest: ", an ML and Gemini Vision platform that decides fairly who is at fault when a delivery goes wrong.",
  },
  waggledock: {
    lead: "Placed with",
    name: "WaggleDock",
    rest: ", a honeybee-inspired rule that suggests where each warehouse worker should go next.",
  },
};

// A podium finish wears its project's colour
function Podium({ a, className = "" }: { a: Achievement; className?: string }) {
  const s = story[a.project!];
  const Icon = a.kind === "win" ? Trophy : Medal;
  return (
    <Reveal className={className}>
      <div
        className="flex h-full min-h-[320px] flex-col justify-between rounded-3xl p-6 text-bg md:min-h-[440px] md:p-10"
        style={{ backgroundColor: projects.find((p) => p.slug === a.project)?.color }}
      >
        <Icon className="h-10 w-10 md:h-14 md:w-14" strokeWidth={1.25} />
        <div className="mt-12">
          <p className="text-sm md:text-base">{a.kind === "win" ? "Champions · 2026" : "2nd Runner-up · 2026"}</p>
          <p className={`display mt-3 leading-[1.02] ${a.kind === "win" ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"}`}>{a.title}</p>
          <p className="mt-3 text-base md:text-lg">{a.org}</p>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed">
            {s.lead}{" "}
            <a
              href={`#${a.project}`}
              className="rounded-sm font-medium underline decoration-bg/40 underline-offset-4 transition-colors duration-150 hover:decoration-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg"
            >
              {s.name}
            </a>
            {s.rest}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

// Half a basketball court, in feet times ten, with one shot from the wing
function Court() {
  const line = {
    off: { pathLength: 0, opacity: 0 },
    on: (i: number) => ({ pathLength: 1, opacity: 1, transition: { duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const } }),
  };
  const lines = [
    "M4 4H496V470H4Z",
    "M170 4V194H330V4",
    "M190 194A60 60 0 0 0 310 194",
    "M30 4V141A237.5 237.5 0 0 0 470 141V4",
    "M220 40H280",
    "M210 52A40 40 0 0 0 290 52",
    "M190 470A60 60 0 0 1 310 470",
  ];
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 500 474"
      fill="none"
      strokeWidth={3}
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.4 }}
      className="h-full w-full"
    >
      {lines.map((d, i) => (
        <motion.path key={d} d={d} variants={line} custom={i} stroke="var(--color-fg)" strokeOpacity={0.28} />
      ))}
      <motion.path d="M428 318C420 180 330 40 252 54" variants={line} custom={9} stroke="var(--color-route)" strokeWidth={5} strokeLinecap="round" />
      <circle cx={428} cy={322} r={11} fill="var(--color-bg)" stroke="var(--color-fg)" strokeWidth={5} />
      <circle cx={250} cy={54} r={9} stroke="var(--color-route)" strokeWidth={5} />
    </motion.svg>
  );
}

export function Wins() {
  // Best Pillar Member already appears under Experience; keep this section to competitions
  const podium = achievements.filter((a) => a.kind === "win" || a.kind === "runner-up");
  const finals = achievements.filter((a) => a.kind === "final");

  return (
    <section id="wins" className="relative mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        index="05"
        eyebrow="Recognition"
        title={
          <>
            I do my best work <span className="text-fg">when the clock is running</span>
          </>
        }
      >
        One championship and four finals across hackathons run by KDU, Dialog Axiata, Ascentic, UCSC, CSSL and APIIT.
      </SectionHeading>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {podium.map((a) => (
          <Podium key={a.title} a={a} className={a.kind === "win" ? "lg:col-span-3" : "lg:col-span-2"} />
        ))}
      </div>

      <ul className="mt-10 border-b border-line">
        {finals.map((a) => (
          <li key={a.title} className="grid grid-cols-1 gap-x-8 gap-y-1 border-t border-line py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline">
            <p className="text-lg font-medium md:text-xl">{a.title}</p>
            <p className="text-[15px] text-soft">{a.org}</p>
            {a.project && (
              <a
                href={`#${a.project}`}
                className="focus-ring mt-1 inline-flex items-center gap-1 justify-self-start rounded-sm text-sm font-medium text-soft transition-colors duration-150 hover:text-fg"
              >
                See the project <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
          </li>
        ))}
      </ul>

      {/* Beyond code */}
      <div className="mt-24 md:mt-36">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="text-sm text-route">Beyond the keyboard</p>
            <h3 className="display mt-4 text-[2rem] leading-[1.08] md:text-5xl">
              National university champion on the basketball court
            </h3>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-soft md:text-lg">
              Team sport is where I learned to communicate under pressure, play my role and hold others accountable. I bring the same
              habits to every engineering team I join.
            </p>
          </Reveal>
          <div className="mx-auto w-full max-w-[460px]">
            <Court />
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-2 md:gap-8">
          {[
            { heading: "Titles", items: beyond.titles },
            { heading: "Leadership", items: beyond.roles },
          ].map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-sm text-soft">{col.heading}</p>
              <ul className="border-b border-line">
                {col.items.map((t) => (
                  <li key={t.title} className="flex flex-col gap-1 border-t border-line py-4">
                    <span className="text-lg font-medium">{t.title}</span>
                    <span className="text-sm text-soft">{t.sub}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
