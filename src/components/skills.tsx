import { skills } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./reveal";

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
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

      <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 4) * 0.05} className="border-t border-fg/25 pt-4">
            <dt className="text-sm text-route">{g.group}</dt>
            <dd className="mt-4">
              <ul className="space-y-1.5 text-[15px] leading-6 text-fg/90 md:text-lg md:leading-7">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
