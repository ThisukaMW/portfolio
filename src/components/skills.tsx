import { skills } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./reveal";

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeading
        index="04"
        eyebrow="Toolbox"
        title={
          <>
            One toolbox from <span className="text-fg">pixels to models</span>
          </>
        }
      >
        Frontend, backend, data and AI: I can take a feature from the database schema to the UI, and plug in ML where it earns its place.
      </SectionHeading>

      <dl className="border-b border-line">
        {skills.map((g) => (
          <Reveal
            key={g.group}
            className="grid grid-cols-1 gap-x-12 gap-y-3 border-t border-line py-6 md:grid-cols-[200px_minmax(0,1fr)]"
          >
            <dt className="text-base font-medium md:pt-1">{g.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm leading-5 text-fg/85">
                  {s}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
