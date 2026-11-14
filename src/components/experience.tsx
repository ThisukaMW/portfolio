import { experience } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./reveal";

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-40">
      <SectionHeading
        index="03"
        eyebrow="Experience"
        title={
          <>
            From cart modules to <span className="text-fg">client sites</span>: real code for real users
          </>
        }
      />

      <ol className="border-b border-line">
        {experience.map((e) => {
          const current = e.period.includes("Present");
          return (
            <li key={e.role} className="border-t border-line py-8 md:py-10">
              <Reveal className="grid grid-cols-1 gap-x-12 gap-y-3 md:grid-cols-[200px_minmax(0,1fr)]">
                <p className={`font-mono text-sm tabular-nums md:pt-1.5 ${current ? "text-accent-2" : "text-muted"}`}>
                  {e.period}
                </p>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.01em] md:text-2xl">{e.role}</h3>
                  <p className="mt-1 text-base text-muted">{e.org}</p>
                  <ul className="mt-5 max-w-3xl space-y-3">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-relaxed text-fg/85 md:text-[15px]">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted md:mt-2.5" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <span key={t} className="rounded-md border border-line px-2 py-1 font-mono text-xs leading-4 text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
