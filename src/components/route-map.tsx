"use client";

import { Pause, Play, Split } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buildGraph, nearestNode, planRoute, roadsNear, type Graph, type Plan, type RoadMap } from "@/lib/road-graph";

// Metres east and south of the University of Moratuwa. The first stop is where the round trip starts
const STOPS = [
  [-1350, -300], [-2700, -2350], [-1900, -1650], [-2300, -650], [-2150, 500], [-1700, 1650],
  [-650, 1330], [-300, 640], [-650, -280], [-720, -1450], [180, -2500], [760, -1420],
  [1420, -2350], [1300, -400], [1250, -1350], [-1750, 700], [-1200, -3300], [500, 60],
];
const CLOSURE = 45; // metres of road closed around a click
const SPEED = 420; // metres of map a van covers per second
const VANS = 3;

const SEA = "#0a1118";
const LAND = "#111c26";
const COAST = "rgb(238 242 244 / 0.22)";
const ROAD = [0.34, 0.28, 0.24, 0.17, 0.1, 0.075].map((a) => `rgb(238 242 244 / ${a})`);
const ROAD_WIDTH = [2, 1.7, 1.5, 1.1, 0.8, 0.7];
const ROUTE = "#ff6a48";
const PAPER = "#eef2f4";

type Controls = { closeNext: () => void; setPaused: (p: boolean) => void };

/**
 * A working round-trip planner on the real roads of Moratuwa. Closing a road re-plans the trip.
 * `side` leaves the sea on the left free for text; `centre` fills a panel.
 * Stops hidden behind anything marked data-map-avoid are left out of the trip.
 */
export function RouteMap({ framing }: { framing: "side" | "centre" }) {
  const wrap = useRef<HTMLDivElement>(null);
  const base = useRef<HTMLCanvasElement>(null);
  const top = useRef<HTMLCanvasElement>(null);
  const controls = useRef<Controls | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [readout, setReadout] = useState("");

  useEffect(() => {
    const box = wrap.current!;
    const back = base.current!.getContext("2d")!;
    const front = top.current!.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let map: RoadMap | null = null;
    let graph: Graph | null = null;
    let loading = false;
    let dead = false;
    let [w, h, scale, ox, oy] = [0, 0, 1, 0, 0];

    let stops: number[] = [];
    let closures: { x: number; y: number; at: number }[] = [];
    let plan: Plan | null = null;
    let along: number[] = []; // distance along plan.path at each point
    let old: number[] | null = null;
    let drawnAt = 0;
    let travelled = 0;
    let seen = false;
    let halted = still;
    let demo = !still;
    let nextDemo = 0;
    let turn = 0;
    let frame = 0;
    let last = 0;

    const px = (x: number) => x * scale + ox;
    const py = (y: number) => y * scale + oy;

    function trace(c: CanvasRenderingContext2D, pts: number[]) {
      c.moveTo(px(pts[0]), py(pts[1]));
      for (let i = 2; i < pts.length; i += 2) c.lineTo(px(pts[i]), py(pts[i + 1]));
    }

    function drawBase() {
      if (!map || !graph) return;
      back.fillStyle = SEA;
      back.fillRect(0, 0, w, h);
      const coast = map.coast[0];
      const end = coast.length - 2;
      // Land lies east of the coast line, whichever way the line was drawn
      const [y0, y1] = coast[1] < coast[end + 1] ? [-2e4, 2e4] : [2e4, -2e4];
      back.beginPath();
      trace(back, [coast[0], y0, ...coast, coast[end], y1, 2e4, y1, 2e4, y0]);
      back.fillStyle = LAND;
      back.fill();
      back.beginPath();
      trace(back, coast);
      back.strokeStyle = COAST;
      back.lineWidth = 1;
      back.stroke();
      back.fillStyle = SEA;
      for (const lake of map.water) {
        back.beginPath();
        trace(back, lake);
        back.fill();
      }
      back.lineJoin = back.lineCap = "round";
      for (let kind = ROAD.length - 1; kind >= 0; kind--) {
        back.beginPath();
        for (const e of graph.edges) if (e.kind === kind) trace(back, e.pts);
        back.strokeStyle = ROAD[kind];
        back.lineWidth = ROAD_WIDTH[kind];
        back.stroke();
      }
    }

    function replan(now: number) {
      if (!graph || stops.length < 2) return;
      const closed = new Uint8Array(graph.edges.length);
      for (const c of closures) for (const id of roadsNear(graph, c.x, c.y, CLOSURE)) closed[id] = 1;
      old = plan?.path ?? null;
      const share = plan ? travelled / Math.max(1, plan.length) : 0;
      plan = planRoute(graph, stops, closed);
      along = [0];
      for (let i = 2; i < plan.path.length; i += 2)
        along.push(along[along.length - 1] + Math.hypot(plan.path[i] - plan.path[i - 2], plan.path[i + 1] - plan.path[i - 1]));
      travelled = share * plan.length;
      drawnAt = now;
      setReadout(`${plan.order.length} stops · ${(plan.length / 1000).toFixed(1)} km`);
    }

    function pointAt(d: number): [number, number] {
      const p = plan!.path;
      let [lo, hi] = [0, along.length - 1];
      while (lo < hi - 1) {
        const mid = (lo + hi) >> 1;
        if (along[mid] <= d) lo = mid;
        else hi = mid;
      }
      const t = (d - along[lo]) / (along[hi] - along[lo] || 1);
      return [px(p[2 * lo] + t * (p[2 * hi] - p[2 * lo])), py(p[2 * lo + 1] + t * (p[2 * hi + 1] - p[2 * lo + 1]))];
    }

    function drawFront(now: number) {
      front.clearRect(0, 0, w, h);
      if (!plan) return;
      // A click can be a moment newer than the frame being drawn, so ages never go below zero
      const age = (since: number, ms: number) => (still ? 1 : Math.min(1, Math.max(0, now - since) / ms));
      const t = age(drawnAt, 1400);
      const grown = 1 - (1 - t) ** 3;
      const total = plan.length * scale;
      front.lineJoin = front.lineCap = "round";

      if (old && t < 1) {
        front.beginPath();
        trace(front, old);
        front.strokeStyle = `rgb(255 106 72 / ${0.4 * (1 - t)})`;
        front.lineWidth = 2;
        front.stroke();
      }
      front.beginPath();
      trace(front, plan.path);
      front.setLineDash(t < 1 ? [grown * total, total * 2] : []);
      front.strokeStyle = SEA;
      front.lineWidth = 7;
      front.stroke();
      front.strokeStyle = ROUTE;
      front.lineWidth = 3;
      front.stroke();
      front.setLineDash([]);

      stops.forEach((s, i) => {
        const [x, y] = [px(graph!.x[s]), py(graph!.y[s])];
        const lost = plan!.missed.includes(s);
        front.beginPath();
        front.arc(x, y, i === 0 ? 8 : 5.5, 0, 7);
        front.fillStyle = i === 0 ? ROUTE : SEA;
        front.fill();
        front.lineWidth = 2.5;
        front.strokeStyle = lost ? "rgb(238 242 244 / 0.35)" : PAPER;
        front.stroke();
      });

      if (t === 1 && !still) {
        for (let v = 0; v < VANS; v++) {
          const [x, y] = pointAt((travelled + (v * plan.length) / VANS) % plan.length);
          front.beginPath();
          front.arc(x, y, 4, 0, 7);
          front.fillStyle = PAPER;
          front.fill();
        }
      }

      for (const c of closures) {
        const pop = age(c.at, 250);
        const [x, y, r] = [px(c.x), py(c.y), 11 * pop];
        front.beginPath();
        front.arc(x, y, r, 0, 7);
        front.fillStyle = PAPER;
        front.fill();
        front.beginPath();
        front.moveTo(x - r * 0.38, y - r * 0.38);
        front.lineTo(x + r * 0.38, y + r * 0.38);
        front.moveTo(x + r * 0.38, y - r * 0.38);
        front.lineTo(x - r * 0.38, y + r * 0.38);
        front.strokeStyle = SEA;
        front.lineWidth = 2.5;
        front.stroke();
      }
    }

    // Close a road the trip is using, a different part of it each time
    function closeOnRoute(now: number) {
      if (!plan || plan.path.length < 20) return;
      const before = { closures, plan, along, travelled };
      // Skip any spot that would cut a stop off, so there is always a way around to show
      for (let tries = 0; tries < 12; tries++) {
        turn++;
        const spot = pointAt(before.plan.length * ((0.18 + turn * 0.381966) % 1));
        closures = [{ x: (spot[0] - ox) / scale, y: (spot[1] - oy) / scale, at: now }];
        replan(now);
        if (plan.missed.length === 0) return;
        ({ closures, plan, along, travelled } = before);
      }
      replan(now);
    }

    function tick(now: number) {
      frame = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (plan && now - drawnAt > 1400) travelled = (travelled + dt * SPEED) % plan.length;
      if (demo && now > nextDemo) {
        closeOnRoute(now);
        nextDemo = now + 7000;
      }
      drawFront(now);
      run();
    }
    function run() {
      if (!frame && seen && !halted && plan) frame = requestAnimationFrame(tick);
    }

    function layout() {
      const r = box.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (!map) return void load();
      [w, h] = [r.width, r.height];
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      for (const c of [base.current!, top.current!]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      back.setTransform(dpr, 0, 0, dpr, 0, 0);
      front.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (framing === "side") {
        // The coast meets the middle of the screen; the sea to its left carries the name
        scale = Math.max(h / 5300, w / 8600);
        ox = w * 0.53 + 2900 * scale;
        oy = h * 0.6;
      } else {
        scale = Math.max(h / 5000, w / 5200);
        ox = w * 0.5 + 1000 * scale;
        oy = h * 0.5 + 500 * scale;
      }
      drawBase();

      const blocked = [...(box.closest("section") ?? box).querySelectorAll("[data-map-avoid]")].map((el) => el.getBoundingClientRect());
      const free = STOPS.filter(([x, y]) => {
        const [sx, sy] = [px(x) + r.left, py(y) + r.top];
        if (px(x) < 20 || px(x) > w - 20 || py(y) < (framing === "side" ? 88 : 20) || py(y) > h - (framing === "side" ? 130 : 72)) return false;
        return !blocked.some((b) => b.width && sx > b.left - 24 && sx < b.right + 24 && sy > b.top - 24 && sy < b.bottom + 24);
      });
      stops = [...new Set(free.map(([x, y]) => nearestNode(graph!, x, y, 3)))];
      plan = null;
      const now = performance.now();
      replan(now);
      nextDemo = now + 4500;
      drawFront(now);
      setReady(true);
      run();
    }

    async function load() {
      if (loading) return;
      loading = true;
      try {
        const res = await fetch("/map/moratuwa.json");
        if (!res.ok) return;
        const data: RoadMap = await res.json();
        if (dead) return;
        map = data;
        graph = buildGraph(data);
        layout();
      } catch {
        // Offline or blocked: the page is complete without the map
      }
    }

    function onClick(e: MouseEvent) {
      if (!graph || !plan) return;
      const r = box.getBoundingClientRect();
      const [x, y] = [(e.clientX - r.left - ox) / scale, (e.clientY - r.top - oy) / scale];
      const now = performance.now();
      if (stops.some((s) => Math.hypot(graph!.x[s] - x, graph!.y[s] - y) < CLOSURE + 15)) return; // stops stay open
      const hit = closures.findIndex((c) => Math.hypot(c.x - x, c.y - y) * scale < 18);
      if (hit >= 0) closures = closures.filter((_, i) => i !== hit);
      else if (roadsNear(graph, x, y, 14 / scale).length) closures = [...(demo ? [] : closures), { x, y, at: now }].slice(-5);
      else return;
      demo = false;
      replan(now);
      // Enough closures can wall the start in: reopen the oldest until the trip has somewhere to go
      while (plan.order.length < 2 && closures.length) {
        closures = closures.slice(1);
        replan(now);
      }
      drawFront(now);
    }

    controls.current = {
      closeNext: () => {
        demo = false;
        closeOnRoute(performance.now());
        drawFront(performance.now());
      },
      setPaused: (p) => {
        halted = p || still;
        last = performance.now();
        run();
        if (halted && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
          drawnAt = -1e6;
          drawFront(performance.now());
        }
      },
    };

    const size = new ResizeObserver(layout);
    size.observe(box);
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      last = performance.now();
      nextDemo = Math.max(nextDemo, last + 1500);
      if (seen) run();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    view.observe(box);
    const canvas = top.current!;
    canvas.addEventListener("click", onClick);
    return () => {
      dead = true;
      size.disconnect();
      view.disconnect();
      canvas.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
    };
  }, [framing]);

  const button =
    "focus-ring pointer-events-auto inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-bg/80 px-3 text-sm text-soft transition-colors duration-150 hover:bg-surface-2 hover:text-fg";

  return (
    <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
      <div ref={wrap} className="absolute inset-0">
        <canvas ref={base} aria-hidden className="absolute inset-0 h-full w-full" />
        <canvas
          ref={top}
          role="img"
          aria-label="Map of Moratuwa with a delivery round trip that re-plans itself when a road is closed"
          className="absolute inset-0 h-full w-full cursor-crosshair"
        />
      </div>
      {framing === "side" && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
        </>
      )}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex max-w-[1320px] flex-wrap items-center gap-2 ${
          framing === "side" ? "px-5 pb-6 md:px-8" : "p-3"
        }`}
      >
        <button type="button" onClick={() => controls.current?.closeNext()} className={button}>
          <Split className="h-4 w-4 text-route" strokeWidth={1.5} /> Close a road
        </button>
        <button
          type="button"
          aria-label={paused ? "Play the map" : "Pause the map"}
          onClick={() => {
            controls.current?.setPaused(!paused);
            setPaused(!paused);
          }}
          className={`${button} w-9 justify-center !px-0 motion-reduce:hidden`}
        >
          {paused ? <Play className="h-4 w-4" strokeWidth={1.5} /> : <Pause className="h-4 w-4" strokeWidth={1.5} />}
        </button>
        <span className="ml-1 font-mono text-xs tabular-nums text-soft">{readout}</span>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
          className="focus-ring pointer-events-auto ml-auto rounded text-[11px] text-muted hover:text-fg"
        >
          © OpenStreetMap contributors
        </a>
      </div>
    </div>
  );
}
