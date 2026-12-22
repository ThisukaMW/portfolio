// Turns OpenStreetMap roads around Moratuwa into the small road graph the hero draws and routes on.
// Usage: node scripts/build-map.mjs [saved-overpass.json]
// Map data © OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright
import { readFile, writeFile } from "node:fs/promises";

const BBOX = [6.752, 79.855, 6.838, 79.95]; // south, west, north, east
const ORIGIN = { lat: 6.795, lon: 79.9 };
const ROADS = ["trunk", "primary", "secondary", "tertiary", "unclassified", "residential"];
const QUERY = `[out:json][timeout:60][bbox:${BBOX}];
(way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential)(_link)?$"];
way["natural"="coastline"];way["natural"="water"];relation["natural"="water"];);out geom;`;

const raw = process.argv[2]
  ? JSON.parse(await readFile(process.argv[2], "utf8"))
  : await (
      await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: { "User-Agent": "map-build-script/1.0" },
        body: new URLSearchParams({ data: QUERY }),
      })
    ).json();

// Metres east / south of the origin, which is flat enough at this size
const M = 111_320;
const toXY = ({ lat, lon }) => [
  Math.round((lon - ORIGIN.lon) * M * Math.cos((ORIGIN.lat * Math.PI) / 180)),
  Math.round((ORIGIN.lat - lat) * M),
];

function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dy);
  let far = 0;
  let at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = [pts[i][0] - a[0], pts[i][1] - a[1]];
    const d = len ? Math.abs(px * dy - py * dx) / len : Math.hypot(px, py);
    if (d > far) [far, at] = [d, i];
  }
  if (far <= tol) return [a, b];
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)];
}

const ways = raw.elements.filter((e) => e.type === "way" && ROADS.includes(e.tags?.highway?.replace("_link", "")));

// A graph node is a road end or any point shared by two roads
const uses = new Map();
for (const w of ways)
  w.nodes.forEach((n, i) => uses.set(n, (uses.get(n) ?? 0) + (i === 0 || i === w.nodes.length - 1 ? 2 : 1)));

let edges = [];
for (const w of ways) {
  const kind = ROADS.indexOf(w.tags.highway.replace("_link", ""));
  let from = 0;
  for (let i = 1; i < w.nodes.length; i++) {
    if (uses.get(w.nodes[i]) < 2) continue;
    edges.push({ a: w.nodes[from], b: w.nodes[i], kind, pts: w.geometry.slice(from, i + 1).map(toXY) });
    from = i;
  }
}

// Keep the one connected network, so every stop can be reached
const next = new Map();
for (const e of edges) for (const [p, q] of [[e.a, e.b], [e.b, e.a]]) next.set(p, [...(next.get(p) ?? []), q]);
const seen = new Set();
let main = new Set();
for (const s of next.keys()) {
  if (seen.has(s)) continue;
  const group = new Set([s]);
  const stack = [s];
  while (stack.length) {
    for (const q of next.get(stack.pop())) {
      if (group.has(q)) continue;
      group.add(q);
      stack.push(q);
    }
  }
  group.forEach((n) => seen.add(n));
  if (group.size > main.size) main = group;
}
edges = edges.filter((e) => main.has(e.a) && e.a !== e.b);

const ids = new Map();
const nodes = [];
const idOf = (osm, [x, y]) => {
  if (!ids.has(osm)) {
    ids.set(osm, ids.size);
    nodes.push(x, y);
  }
  return ids.get(osm);
};
// [from, to, kind, then each bend as a step from the previous point]
const packed = edges.map((e) => {
  const a = idOf(e.a, e.pts[0]);
  const b = idOf(e.b, e.pts[e.pts.length - 1]);
  const pts = simplify(e.pts, 4);
  const bends = pts.slice(1, -1).flatMap(([x, y], i) => [x - pts[i][0], y - pts[i][1]]);
  return [a, b, e.kind, ...bends];
});

const ring = (geometry) => simplify(geometry.filter(Boolean).map(toXY), 8).flat();
const area = (r) => {
  let s = 0;
  for (let i = 0; i < r.length; i += 2) s += r[i] * r[(i + 3) % r.length] - r[(i + 2) % r.length] * r[i + 1];
  return Math.abs(s / 2);
};
const water = raw.elements
  .filter((e) => e.tags?.natural === "water")
  .flatMap((e) => (e.type === "way" ? [e.geometry] : joinRings(e.members.filter((m) => m.role === "outer" && m.geometry).map((m) => m.geometry))))
  .map(ring)
  .filter((r) => area(r) > 6000);

function joinRings(parts) {
  const same = (p, q) => p && q && p.lat === q.lat && p.lon === q.lon;
  const rings = [];
  const left = parts.map((p) => p.filter(Boolean)).filter((p) => p.length > 1);
  while (left.length) {
    let line = left.shift();
    for (let i = 0; i < left.length; ) {
      const p = left[i];
      const end = line[line.length - 1];
      if (same(end, p[0])) line = [...line, ...p.slice(1)];
      else if (same(end, p[p.length - 1])) line = [...line, ...p.slice(0, -1).reverse()];
      else if (same(line[0], p[p.length - 1])) line = [...p, ...line.slice(1)];
      else if (same(line[0], p[0])) line = [...p.slice(1).reverse(), ...line];
      else { i++; continue; }
      left.splice(i, 1);
      i = 0;
    }
    rings.push(line);
  }
  return rings;
}
const coast = raw.elements.filter((e) => e.tags?.natural === "coastline").map((e) => ring(e.geometry));

const out = JSON.stringify({ nodes, edges: packed, coast, water });
await writeFile(new URL("../public/map/moratuwa.json", import.meta.url), out);
console.log(`${nodes.length / 2} junctions, ${packed.length} roads, ${water.length} lakes, ${(out.length / 1024).toFixed(0)} KB`);
