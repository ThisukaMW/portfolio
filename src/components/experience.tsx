"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { experience } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./reveal";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 65%", "end 65%"] });

  return (
    <section id="experience" className="relative mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        index="03"
        eyebrow="Experience"
        title={
          <>
            From cart modules to <span className="text-fg">client sites</span>: real code for real users
          </>
        }
      />

      <ol ref={list} className="relative">
        {/* The route: it draws itself from stop to stop as you scroll */}
        <span aria-hidden className="absolute bottom-0 left-[7px] top-3 w-0.5 bg-line md:left-[247px]" />
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute bottom-0 left-[7px] top-3 w-0.5 origin-top bg-route md:left-[247px]"
        />
        {experience.map((e) => {
          const current = e.period.includes("Present");
          return (
            <li key={e.role} className="relative pb-16 pl-10 last:pb-4 md:pl-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-[3px] border-fg md:left-60 md:top-3 ${current ? "bg-route" : "bg-bg"}`}
              />
              <Reveal className="grid grid-cols-1 gap-y-2 md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-28">
                <p className={`font-mono text-sm tabular-nums md:pt-2.5 md:text-right ${current ? "text-route" : "text-soft"}`}>
                  {e.period}
                </p>
                <div>
                  <h3 className="display text-2xl leading-tight md:text-4xl">{e.role}</h3>
                  <p className="mt-2 text-lg text-soft">{e.org}</p>
                  <ul className="mt-6 max-w-3xl space-y-3">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-fg/85 md:text-base">
                        <span aria-hidden className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-muted" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] text-soft">
                    {e.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
