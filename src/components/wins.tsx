"use client";

import { ArrowUpRight, Award, Medal, Trophy } from "lucide-react";
import { achievements, beyond } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./reveal";

const kindIcon = { win: Trophy, final: Medal, award: Award };

export function Wins() {
  // Best Pillar Member already appears under Experience; keep this grid to hackathons (fills 2×2 beside the feature)
  const [champion, ...rest] = achievements.filter((a) => a.kind !== "award");

  return (
    <section id="wins" className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Featured win: the gold is ResolveX's project colour */}
        <Reveal className="lg:row-span-2">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 md:p-8">
            <Trophy className="h-8 w-8 text-[#f5b942]" strokeWidth={1.5} />
            <div className="mt-8 md:mt-16">
              <p className="font-mono text-sm text-muted">Champions · 2026</p>
              <p className="mt-3 text-2xl font-medium leading-tight tracking-[-0.02em] md:text-3xl">{champion.title}</p>
              <p className="mt-2 text-muted">{champion.org}</p>
              <p className="mt-6 text-sm leading-relaxed text-fg/80">
                Won with{" "}
                <a
                  href="#resolvex"
                  className="rounded-sm underline decoration-[#f5b942]/60 underline-offset-4 transition-colors duration-150 hover:decoration-[#f5b942] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2"
                >
                  ResolveX
                </a>
                , an ML and Gemini Vision platform that decides fairly who is at fault when a delivery goes wrong.
              </p>
            </div>
          </div>
        </Reveal>

        {rest.map((a, i) => {
          const Icon = kindIcon[a.kind];
          return (
            <Reveal key={a.title} delay={(i % 2) * 0.05}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-5 md:p-6">
                <Icon className="mt-1 h-[18px] w-[18px] shrink-0 text-muted" strokeWidth={1.5} />
                <div>
                  <p className="text-lg font-medium">{a.title}</p>
                  <p className="mt-1 text-sm text-muted">{a.org}</p>
                  {a.project && (
                    <a
                      href={`#${a.project}`}
                      className="mt-3 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-muted transition-colors duration-150 hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2"
                    >
                      See the project <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Beyond code */}
      <Reveal className="mt-16 md:mt-24">
        <div className="rounded-2xl border border-line bg-surface p-6 md:p-12">
          <p className="font-mono text-sm text-muted">Beyond the keyboard</p>
          <h3 className="mt-4 max-w-2xl text-2xl font-medium leading-tight tracking-[-0.02em] md:text-4xl">
            National university champion on the basketball court
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Team sport is where I learned to communicate under pressure, play my role and hold others accountable. I bring the same
            habits to every engineering team I join.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              { heading: "Titles", items: beyond.titles },
              { heading: "Leadership", items: beyond.roles },
            ].map((col) => (
              <div key={col.heading}>
                <p className="mb-4 font-mono text-sm text-muted">{col.heading}</p>
                <ul className="space-y-3">
                  {col.items.map((t) => (
                    <li key={t.title} className="flex flex-col gap-0.5 border-b border-line pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <span className="font-medium">{t.title}</span>
                      <span className="text-sm text-muted sm:text-right">{t.sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
