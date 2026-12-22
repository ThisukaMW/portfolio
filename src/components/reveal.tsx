"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 8,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// The stop marker from the hero map, so each section reads as the next stop on the route
export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-sm text-soft">
      <span aria-hidden className="h-3 w-3 rounded-full border-[2.5px] border-fg bg-bg ring-4 ring-route/25" />
      <span className="font-mono tabular-nums text-route">{index}</span>
      <span className="-ml-1">/ {children}</span>
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mb-12 md:mb-20">
      <Reveal>
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="display max-w-5xl text-[2rem] leading-[1.1] text-muted md:text-5xl lg:text-6xl">{title}</h2>
        {children && <div className="mt-6 max-w-2xl text-base leading-relaxed text-soft md:mt-8 md:text-lg">{children}</div>}
      </Reveal>
    </div>
  );
}

export function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1800, bounce: 0 });
  const text = useTransform(spring, (v) => v.toFixed(decimals));

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  return <motion.span ref={ref}>{text}</motion.span>;
}
