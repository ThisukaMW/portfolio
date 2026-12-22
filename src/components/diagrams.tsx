"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// One drawing per project, each showing the idea the project runs on. Dark ink on the project's own colour.
// Labels come from the project's own points; shapes and positions are illustrative, not measured data.

const INK = "#0a1118";
const ease = [0.22, 1, 0.36, 1] as const;

const draw = {
  off: { pathLength: 0, opacity: 0 },
  on: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 0.8, delay: i * 0.12, ease }, opacity: { duration: 0.01, delay: i * 0.12 } },
  }),
};
const show = {
  off: { opacity: 0, y: 8 },
  on: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.12, ease } }),
};

function Line({ d, i = 0, w = 2.5, o = 1 }: { d: string; i?: number; w?: number; o?: number }) {
  return <motion.path d={d} variants={draw} custom={i} stroke={INK} strokeOpacity={o} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
}
// Dashes and a growing line cannot share one path, so dashed lines fade in
function Dash({ d, i = 0 }: { d: string; i?: number }) {
  return <motion.path d={d} variants={show} custom={i} stroke={INK} strokeWidth={2.5} strokeDasharray="2 8" strokeLinecap="round" fill="none" />;
}
function Show({ i = 0, children }: { i?: number; children: ReactNode }) {
  return <motion.g variants={show} custom={i}>{children}</motion.g>;
}
function Label({ x, y, children, anchor = "start", light, size = 16 }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; light?: string; size?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fontWeight={500} fill={light ?? INK}>
      {children}
    </text>
  );
}
function Box({ x, y, w, h, solid, r = 10 }: { x: number; y: number; w: number; h: number; solid?: boolean; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={solid ? INK : "none"} stroke={INK} strokeWidth={2.5} />;
}

function ResolveX({ c }: { c: string }) {
  const checks = ["Timing", "GPS route", "Zone", "Photo", "Claim history"];
  const ends = ["Refund", "Zone notice", "Ask for more", "Human"];
  return (
    <>
      {checks.map((t, i) => {
        const y = 80 + i * 80;
        return (
          <g key={t}>
            <Show i={i}>
              <Box x={20} y={y - 23} w={134} h={46} solid />
              <Label x={87} y={y} anchor="middle" light={c}>{t}</Label>
            </Show>
            <Line d={`M154 ${y}C206 ${y} 196 240 240 240`} i={i + 2} />
          </g>
        );
      })}
      {ends.map((t, i) => {
        const y = 105 + i * 90;
        const d = `M290 240C326 240 306 ${y} 340 ${y}`;
        return (
          <g key={t}>
            {t === "Human" ? <Dash d={d} i={9 + i} /> : <Line d={d} i={9 + i} />}
            <Show i={10 + i}>
              <Box x={340} y={y - 23} w={122} h={46} solid={t === "Refund"} />
              <Label x={401} y={y} anchor="middle" light={t === "Refund" ? c : undefined}>{t}</Label>
            </Show>
          </g>
        );
      })}
      <Show i={8}>
        <circle cx={265} cy={240} r={25} fill={INK} />
        <path d="M254 241l8 8 15-17" stroke={c} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Show>
    </>
  );
}

function hex(cx: number, cy: number, r: number) {
  const p = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${p.join("L")}Z`;
}

function WaggleDock({ c }: { c: string }) {
  const zones = [
    { t: "Ambient pick", x: 128, y: 126, crew: 5 },
    { t: "Cold room", x: 278, y: 126, crew: 2 },
    { t: "Staging", x: 203, y: 256, crew: 3 },
    { t: "Loading", x: 353, y: 256, crew: 1, calling: true },
  ];
  return (
    <>
      {zones.map((z, i) => (
        <g key={z.t}>
          <Show i={i}>
            <path d={hex(z.x, z.y, 82)} fill={z.calling ? INK : "none"} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <Label x={z.x} y={z.y - 16} anchor="middle" light={z.calling ? c : undefined}>{z.t}</Label>
            {Array.from({ length: z.crew }, (_, k) => (
              <circle key={k} cx={z.x + (k - (z.crew - 1) / 2) * 20} cy={z.y + 16} r={6.5} fill={z.calling ? c : INK} />
            ))}
          </Show>
        </g>
      ))}
      {/* One person answers the busiest zone's call */}
      <Dash d="M203 272C230 356 330 356 353 292" i={7} />
      <motion.circle
        r={8}
        fill={INK}
        stroke={c}
        strokeWidth={3}
        variants={{
          off: { cx: 203, cy: 272, opacity: 0 },
          on: {
            cx: [203, 240, 278, 322, 373],
            cy: [272, 325, 335, 322, 272],
            opacity: 1,
            transition: { duration: 1.4, delay: 1.1, ease: "easeInOut", opacity: { duration: 0.1, delay: 1 } },
          },
        }}
      />
      {[0, 1, 2].map((k) => (
        <Show key={k} i={10 + k}>
          <g transform={`translate(${66 + k * 126} 388)`}>
            <Box x={0} y={0} w={68} h={42} r={5} solid={k < 2} />
            <path d="M68 12h16l12 14v16H68Z" fill={k < 2 ? INK : "none"} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <circle cx={20} cy={45} r={8} fill={c} stroke={INK} strokeWidth={2.5} />
            <circle cx={78} cy={45} r={8} fill={c} stroke={INK} strokeWidth={2.5} />
          </g>
        </Show>
      ))}
    </>
  );
}

function FreshRoute({ c }: { c: string }) {
  const load = [2, 5, 3, 1, 0];
  return (
    <>
      {[60, 150, 240, 330, 420].map((v) => (
        <g key={v}>
          <Line d={`M${v} 170V440`} w={1.5} o={0.22} />
          <Line d={`M30 ${170 + ((v - 60) * 270) / 360}H450`} w={1.5} o={0.22} />
        </g>
      ))}
      <Line d="M60 440V305H150V170H240V237.5H330V170H420V372.5H240V440H60" i={3} w={6} />
      {[[60, 305], [150, 170]].map(([x, y], i) => (
        <Show key={i} i={6 + i}>
          <rect x={x - 15} y={y - 15} width={30} height={30} rx={6} fill={INK} />
          <path d={`M${x} ${y + 7}v-14m-6 6 6-6 6 6`} stroke={c} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Show>
      ))}
      {[[330, 170], [420, 372.5], [240, 440]].map(([x, y], i) => (
        <Show key={i} i={8 + i}>
          <circle cx={x} cy={y} r={15} fill={c} stroke={INK} strokeWidth={3} />
          <path d={`M${x} ${y - 7}v14m-6-6 6 6 6-6`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Show>
      ))}
      <Label x={30} y={56} size={17}>Pickup before delivery</Label>
      <Label x={30} y={82} size={17}>Never over capacity</Label>
      <Dash d="M306 40H450" i={5} />
      {load.map((n, k) => (
        <Show key={k} i={6 + k}>
          <rect x={308 + k * 29} y={112 - n * 14} width={22} height={Math.max(3, n * 14)} rx={3} fill={INK} />
        </Show>
      ))}
    </>
  );
}

function Rakshaka({ c }: { c: string }) {
  const pts = [[36, 146], [66, 128], [96, 152], [126, 134], [156, 150], [186, 130], [216, 148], [246, 186], [276, 226], [306, 262], [336, 286]];
  return (
    <>
      <Show>
        <rect x={24} y={106} width={432} height={68} rx={8} fill={INK} fillOpacity={0.14} />
        <Label x={24} y={84} size={17}>Validation baseline</Label>
      </Show>
      <Line d={`M${pts.map((p) => p.join(" ")).join("L")}`} i={2} w={4} />
      {pts.map(([x, y], i) => (
        <Show key={x} i={2 + i * 0.7}>
          <circle cx={x} cy={y} r={7} fill={i > 6 ? c : INK} stroke={INK} strokeWidth={3} />
        </Show>
      ))}
      <Show i={10}>
        <path d="M222 318v14H336v-14" stroke={INK} strokeWidth={2.5} fill="none" strokeLinejoin="round" />
        <Label x={279} y={354} anchor="middle">50 messages</Label>
      </Show>
      <Show i={11}>
        <rect x={352} y={262} width={98} height={48} rx={10} fill={INK} />
        <Label x={401} y={286} anchor="middle" light={c} size={17}>Drift alert</Label>
      </Show>
      <Line d="M401 310V400" i={12} />
      <Show i={13}>
        <Box x={318} y={400} w={138} h={48} />
        <Label x={387} y={424} anchor="middle" size={17}>Human review</Label>
      </Show>
    </>
  );
}

function Rag({ c }: { c: string }) {
  // Two real rankings and their Reciprocal Rank Fusion order
  const dense = ["A", "B", "C", "D"];
  const sparse = ["C", "A", "E", "B"];
  const fused = ["A", "C", "B"];
  const row = (r: number) => 84 + r * 46;
  const out = (r: number) => 330 + r * 48;
  return (
    <>
      <Label x={24} y={46} size={17}>Dense, FAISS</Label>
      <Label x={456} y={46} size={17} anchor="end">Sparse, BM25</Label>
      {[dense, sparse].map((list, s) =>
        list.map((d, r) => {
          const x = s ? 346 : 24;
          const to = fused.indexOf(d);
          return (
            <g key={`${s}${d}`}>
              {to >= 0 && (
                <Line
                  d={
                    s
                      ? `M346 ${row(r) + 17}C318 ${row(r) + 17} 338 ${out(to) + 19} 310 ${out(to) + 19}`
                      : `M134 ${row(r) + 17}C162 ${row(r) + 17} 142 ${out(to) + 19} 170 ${out(to) + 19}`
                  }
                  i={5 + to * 2}
                  o={to === 0 ? 1 : 0.4}
                  w={to === 0 ? 3.5 : 2}
                />
              )}
              <Show i={r}>
                <Box x={x} y={row(r)} w={110} h={34} r={8} solid={d === "A"} />
                <Label x={x + 18} y={row(r) + 17} light={d === "A" ? c : undefined}>{d}</Label>
                <rect x={x + 38} y={row(r) + 14} width={56 - r * 11} height={6} rx={3} fill={d === "A" ? c : INK} />
              </Show>
            </g>
          );
        }),
      )}
      {fused.map((d, r) => (
        <Show key={d} i={9 + r}>
          <Box x={170} y={out(r)} w={140} h={38} r={8} solid={r === 0} />
          <Label x={190} y={out(r) + 19} light={r === 0 ? c : undefined}>{d}</Label>
          <rect x={210} y={out(r) + 16} width={82 - r * 22} height={6} rx={3} fill={r === 0 ? c : INK} />
        </Show>
      ))}
      <Label x={240} y={306} anchor="middle" size={17}>Fused</Label>
    </>
  );
}

function GenZipher({ c }: { c: string }) {
  const rows = [
    { hash: "7c1e", prev: "0000" },
    { hash: "e42b", prev: "7c1e" },
    { hash: "91d0", prev: "e42b", bad: true },
    { hash: "5fa8", prev: "91af" },
  ];
  return (
    <>
      {rows.map((r, i) => {
        const y = 48 + i * 104;
        const x = r.bad ? 60 : 24;
        return (
          <g key={r.hash}>
            {i > 0 && (r.bad || rows[i - 1].bad ? <Dash d={`M120 ${y - 32}V${y}`} i={i * 2} /> : <Line d={`M120 ${y - 32}V${y}`} i={i * 2} w={4} />)}
            <Show i={i * 2}>
              <Box x={x} y={y} w={396} h={72} solid={!r.bad} r={12} />
              <text x={x + 24} y={y + 28} fontSize={17} fontWeight={500} fill={r.bad ? INK : c} fontFamily="var(--font-mono)">{r.hash}</text>
              <text x={x + 24} y={y + 51} fontSize={14} fill={r.bad ? INK : c} fillOpacity={0.75} fontFamily="var(--font-mono)">prev {r.prev}</text>
              {r.bad ? (
                <path d={`M${x + 350} ${y + 26}l20 20m0-20-20 20`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
              ) : (
                <path d={`M${x + 348} ${y + 37}l9 9 17-20`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              )}
              {r.bad && <Label x={x + 240} y={y + 37} size={17}>Tampered</Label>}
            </Show>
          </g>
        );
      })}
    </>
  );
}

function ResQ({ c }: { c: string }) {
  const pins = [[336, 172], [402, 238], [348, 316]];
  return (
    <>
      <Show>
        <Box x={36} y={80} w={142} h={300} r={22} />
        <path d="M88 98h38" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <Label x={107} y={410} anchor="middle" size={17}>Field</Label>
      </Show>
      <Show i={1}>
        <Box x={286} y={110} w={166} h={240} r={14} />
        <path d="M286 190 340 210 372 110M340 210l20 60 92 14M360 270l-34 80" stroke={INK} strokeOpacity={0.3} strokeWidth={2} fill="none" />
        <Label x={369} y={410} anchor="middle" size={17}>HQ</Label>
      </Show>
      <Dash d="M190 230H274" i={2} />
      <Line d="M190 230H274" i={11} w={4} />
      <motion.g variants={{ off: { opacity: 0 }, on: { opacity: [0, 1, 1, 0], transition: { duration: 1.4, times: [0, 0.1, 0.9, 1] } } }}>
        <Label x={232} y={206} anchor="middle">Offline</Label>
      </motion.g>
      <motion.g variants={{ off: { opacity: 0 }, on: { opacity: 1, transition: { delay: 1.5, duration: 0.3 } } }}>
        <Label x={232} y={206} anchor="middle">Synced</Label>
      </motion.g>
      {pins.map(([x, y], i) => (
        <g key={y}>
          <Show i={3 + i * 2}>
            <Box x={54} y={124 + i * 78} w={106} h={60} solid />
            <path d={`M68 ${146 + i * 78}h52M68 ${162 + i * 78}h32`} stroke={c} strokeWidth={4} strokeLinecap="round" />
            <motion.path
              d={`M130 ${163 + i * 78}l5 5 10-12`}
              stroke={c}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={{ off: { opacity: 0 }, on: { opacity: 1, transition: { delay: 1.9 + i * 0.25 } } }}
            />
          </Show>
          <motion.path
            d={`M${x} ${y}c-22-22-16-42 0-42s22 20 0 42Z`}
            fill={INK}
            variants={{ off: { opacity: 0, y: -14 }, on: { opacity: 1, y: 0, transition: { delay: 1.8 + i * 0.25, duration: 0.35, ease } } }}
          />
        </g>
      ))}
    </>
  );
}

const drawings: Record<string, { art: (p: { c: string }) => ReactNode; alt: string }> = {
  resolvex: { art: ResolveX, alt: "Five evidence checks feed one decision, which leads to one of four outcomes" },
  waggledock: { art: WaggleDock, alt: "A worker moves from staging to the loading zone, which needs help most, so trucks leave on time" },
  freshroute: { art: FreshRoute, alt: "A route that picks up before it delivers, while the load stays under the vehicle's capacity" },
  rakshaka: { art: Rakshaka, alt: "Model confidence drops below its baseline, an alert fires within 50 messages, and messages go to human review" },
  rag: { art: Rag, alt: "Two ranked result lists, FAISS and BM25, merged into one fused ranking" },
  genzipher: { art: GenZipher, alt: "A hash-chained log where one tampered record breaks the chain" },
  resq: { art: ResQ, alt: "Reports queue on an offline phone, then sync to the map at headquarters" },
};

export function Diagram({ slug, color, active, hidden }: { slug: string; color: string; active?: boolean; hidden?: boolean }) {
  const drawing = drawings[slug];
  if (!drawing) return null;
  const Art = drawing.art;
  // `active` is set by the desktop stage; without it the drawing plays once when it scrolls into view
  const play =
    active === undefined
      ? { whileInView: "on", viewport: { once: true, amount: 0.4 } }
      : { animate: active ? "on" : "off" };
  return (
    <motion.svg
      viewBox="0 0 480 480"
      role="img"
      aria-label={drawing.alt}
      aria-hidden={hidden || undefined}
      initial="off"
      {...play}
      className="h-full w-full font-sans"
    >
      <Art c={color} />
    </motion.svg>
  );
}
