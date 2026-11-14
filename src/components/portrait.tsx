import Image from "next/image";
import { profile } from "@/data/portfolio";

const spec = [
  { label: "Award", value: "CodeArena'26 champion" },
  { label: "Stack", value: "React · Node · Python" },
  { label: "Based", value: "Moratuwa, LK" },
];

export function SpecList() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 font-mono text-xs leading-4">
      {spec.map(({ label, value }) => (
        <div key={label} className="contents">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right text-fg/90">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Phones: a small face crop beside the status line instead of the big card
export function Avatar() {
  return (
    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2">
      <Image
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        fill
        preload
        sizes="160px"
        className="origin-[52%_16%] scale-[1.9] object-cover"
      />
    </div>
  );
}

// Photo in a still frame with a small spec plate underneath
export function Portrait() {
  return (
    <figure className="mx-auto w-full max-w-[340px] rounded-2xl border border-line bg-surface p-2 lg:max-w-[380px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-2">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(min-width: 1024px) 380px, 340px"
          className="object-cover"
        />
      </div>
      <figcaption className="px-2 pb-1 pt-3">
        <SpecList />
      </figcaption>
    </figure>
  );
}
