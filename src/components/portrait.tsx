import Image from "next/image";
import { profile } from "@/data/portfolio";

const spec = [
  { label: "Award", value: "CodeArena'26 champion" },
  { label: "Stack", value: "React · Node · Python" },
  { label: "Based", value: "Moratuwa, LK" },
];

export function SpecList() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px] leading-4">
      {spec.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right text-fg">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Photo card resting on the map, with a small spec plate underneath
export function Portrait() {
  return (
    <figure className="w-[256px] rounded-2xl border border-line bg-surface p-2 shadow-[0_24px_60px_rgb(0_0_0/0.45)] lg:w-[272px]">
      <div className="relative aspect-[1/1.08] overflow-hidden rounded-lg bg-surface-2">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="272px"
          className="object-cover"
        />
      </div>
      <figcaption className="px-2 pb-2 pt-4">
        <SpecList />
      </figcaption>
    </figure>
  );
}
