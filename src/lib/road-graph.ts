// Route planning on a small road graph: shortest paths between stops, then the order to visit them in.

export type RoadMap = {
  nodes: number[]; // x, y in metres
  edges: number[][]; // [from, to, kind, then each bend as a step from the previous point]
  coast: number[][];
  water: number[][];
};

type Edge = { a: number; b: number; kind: number; pts: number[]; length: number };

export type Graph = {
  count: number;
  x: Float32Array;
  y: Float32Array;
  edges: Edge[];
  // Roads leaving node n are links[first[n]] up to links[first[n + 1]]
  first: Int32Array;
  links: Int32Array;
};

export type Plan = { order: number[]; missed: number[]; edges: number[]; path: number[]; length: number };

// Main roads are quicker than lanes, so a metre on them costs less. Same order as ROADS in scripts/build-map.mjs
const COST = [0.7, 0.75, 0.85, 0.9, 1.1, 1.25];

export function buildGraph(map: RoadMap): Graph {
  const count = map.nodes.length / 2;
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    x[i] = map.nodes[2 * i];
    y[i] = map.nodes[2 * i + 1];
  }

  const edges = map.edges.map(([a, b, kind, ...steps]) => {
    const pts = [x[a], y[a]];
    for (let i = 0; i < steps.length; i += 2) pts.push(pts[pts.length - 2] + steps[i], pts[pts.length - 1] + steps[i + 1]);
    pts.push(x[b], y[b]);
    let length = 0;
    for (let i = 2; i < pts.length; i += 2) length += Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]);
    return { a, b, kind, pts, length };
  });

  const first = new Int32Array(count + 1);
  for (const e of edges) {
    first[e.a + 1]++;
    first[e.b + 1]++;
  }
  for (let i = 0; i < count; i++) first[i + 1] += first[i];
  const at = first.slice();
  const links = new Int32Array(edges.length * 2);
  edges.forEach((e, i) => {
    links[at[e.a]++] = i;
    links[at[e.b]++] = i;
  });
  return { count, x, y, edges, first, links };
}

// Dijkstra with a binary heap
function shortestFrom(g: Graph, source: number, closed: Uint8Array) {
  const cost = new Float64Array(g.count).fill(Infinity);
  const via = new Int32Array(g.count).fill(-1);
  const heap: number[] = [source];
  const key: number[] = [0];
  cost[source] = 0;

  while (heap.length) {
    const node = heap[0];
    const c = key[0];
    const lastNode = heap.pop()!;
    const lastKey = key.pop()!;
    if (heap.length) {
      let i = 0;
      for (;;) {
        let child = 2 * i + 1;
        if (child >= heap.length) break;
        if (child + 1 < heap.length && key[child + 1] < key[child]) child++;
        if (key[child] >= lastKey) break;
        heap[i] = heap[child];
        key[i] = key[child];
        i = child;
      }
      heap[i] = lastNode;
      key[i] = lastKey;
    }
    if (c > cost[node]) continue;

    for (let l = g.first[node]; l < g.first[node + 1]; l++) {
      const id = g.links[l];
      if (closed[id]) continue;
      const e = g.edges[id];
      const to = e.a === node ? e.b : e.a;
      const next = c + e.length * COST[e.kind];
      if (next >= cost[to]) continue;
      cost[to] = next;
      via[to] = id;
      let i = heap.length;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (key[parent] <= next) break;
        heap[i] = heap[parent];
        key[i] = key[parent];
        i = parent;
      }
      heap[i] = to;
      key[i] = next;
    }
  }
  return { cost, via };
}

// A round trip from stops[0] past every stop that can be reached on open roads
export function planRoute(g: Graph, stops: number[], closed: Uint8Array): Plan {
  const trees = stops.map((s) => shortestFrom(g, s, closed));
  const cost = (i: number, j: number) => trees[i].cost[stops[j]];
  const missed = stops.filter((_, i) => i > 0 && !isFinite(cost(0, i)));

  // Put each stop where it adds the least, then uncross the loop until nothing improves (2-opt)
  const tour = [0];
  stops.forEach((s, i) => {
    if (i === 0 || missed.includes(s)) return;
    let best = Infinity;
    let slot = 1;
    for (let k = 0; k < tour.length; k++) {
      const from = tour[k];
      const to = tour[(k + 1) % tour.length];
      const added = cost(from, i) + cost(i, to) - cost(from, to);
      if (added < best) [best, slot] = [added, k + 1];
    }
    tour.splice(slot, 0, i);
  });
  for (let better = true; better; ) {
    better = false;
    for (let i = 0; i < tour.length - 2; i++) {
      for (let j = i + 2; j < tour.length; j++) {
        const [a, b, c, d] = [tour[i], tour[i + 1], tour[j], tour[(j + 1) % tour.length]];
        if (a === d || cost(a, c) + cost(b, d) >= cost(a, b) + cost(c, d) - 1e-6) continue;
        tour.splice(i + 1, j - i, ...tour.slice(i + 1, j + 1).reverse());
        better = true;
      }
    }
  }

  const edges: number[] = [];
  const path: number[] = [g.x[stops[0]], g.y[stops[0]]];
  let length = 0;
  if (tour.length > 1) {
    tour.forEach((from, k) => {
      const leg: [number, number][] = []; // road, and the node it is left at
      let node = stops[tour[(k + 1) % tour.length]];
      while (node !== stops[from]) {
        const id = trees[from].via[node];
        leg.push([id, node]);
        node = g.edges[id].a === node ? g.edges[id].b : g.edges[id].a;
      }
      for (const [id, end] of leg.reverse()) {
        const { pts, b } = g.edges[id];
        edges.push(id);
        length += g.edges[id].length;
        if (b === end) for (let i = 2; i < pts.length; i += 2) path.push(pts[i], pts[i + 1]);
        else for (let i = pts.length - 4; i >= 0; i -= 2) path.push(pts[i], pts[i + 1]);
      }
    });
  }
  return { order: tour.map((i) => stops[i]), missed, edges, path, length };
}

// `maxKind` 3 keeps to through roads, so a stop is never down a lane
export function nearestNode(g: Graph, x: number, y: number, maxKind = COST.length) {
  let best = Infinity;
  let at = 0;
  for (let i = 0; i < g.count; i++) {
    const d = (g.x[i] - x) ** 2 + (g.y[i] - y) ** 2;
    if (d >= best) continue;
    for (let l = g.first[i]; l < g.first[i + 1]; l++) {
      if (g.edges[g.links[l]].kind > maxKind) continue;
      [best, at] = [d, i];
      break;
    }
  }
  return at;
}

// Every road that passes within `reach` metres of a point
export function roadsNear(g: Graph, x: number, y: number, reach: number) {
  const found: number[] = [];
  g.edges.forEach(({ pts }, id) => {
    for (let i = 2; i < pts.length; i += 2) {
      const [ax, ay] = [pts[i - 2], pts[i - 1]];
      const [dx, dy] = [pts[i] - ax, pts[i + 1] - ay];
      const len = dx * dx + dy * dy;
      const t = len ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
      if (Math.hypot(ax + t * dx - x, ay + t * dy - y) <= reach) {
        found.push(id);
        return;
      }
    }
  });
  return found;
}
