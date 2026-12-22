import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { buildGraph, nearestNode, planRoute, roadsNear, type RoadMap } from "../src/lib/road-graph.ts";

// A square block: 0-1-2-3 around the edge, with a short cut 0-2 through the middle
const square: RoadMap = {
  nodes: [0, 0, 100, 0, 100, 100, 0, 100],
  edges: [
    [0, 1, 3],
    [1, 2, 3],
    [2, 3, 3],
    [3, 0, 3],
    [0, 2, 3, 50, 50],
  ],
  coast: [],
  water: [],
};
const map: RoadMap = JSON.parse(await readFile(new URL("../public/map/moratuwa.json", import.meta.url), "utf8"));

test("takes the short cut, then goes around it once it is closed", () => {
  const g = buildGraph(square);
  const none = new Uint8Array(g.edges.length);
  assert.equal(Math.round(planRoute(g, [0, 2], none).length), Math.round(2 * Math.SQRT2 * 100));

  const closed = none.slice();
  closed[4] = 1;
  const detour = planRoute(g, [0, 2], closed);
  assert.equal(Math.round(detour.length), 400);
  assert.ok(!detour.edges.includes(4));
});

test("skips a stop that no open road reaches, and still serves the rest", () => {
  const g = buildGraph(square);
  const closed = new Uint8Array(g.edges.length);
  closed[0] = closed[1] = 1; // both roads into corner 1
  const plan = planRoute(g, [0, 1, 2], closed);
  assert.deepEqual(plan.missed, [1]);
  assert.deepEqual([...plan.order].sort(), [0, 2]);
});

test("finds the road under a click, and nothing far away from one", () => {
  const g = buildGraph(square);
  assert.deepEqual(roadsNear(g, 30, 31, 5), [4]);
  assert.deepEqual(roadsNear(g, 900, 900, 5), []);
});

test("can keep a stop on a through road instead of the nearest lane", () => {
  const g = buildGraph({ ...square, edges: [[0, 1, 5], [1, 2, 0], [2, 3, 0], [3, 0, 5]] });
  assert.equal(nearestNode(g, 1, 1), 0);
  assert.equal(nearestNode(g, 40, 1, 3), 1);
});

test("on the real map: visits every stop, never uses a closed road, and is a joined-up line", () => {
  const g = buildGraph(map);
  const stops = [[-1350, -300], [-2700, -2300], [-650, -300], [1300, -1500], [-700, 1300], [200, -2600]].map(([x, y]) => nearestNode(g, x, y));
  const open = planRoute(g, stops, new Uint8Array(g.edges.length));
  assert.equal(open.missed.length, 0);
  assert.equal(new Set(open.order).size, stops.length);

  const closed = new Uint8Array(g.edges.length);
  for (const e of open.edges.slice(40, 44)) closed[e] = 1;
  const again = planRoute(g, stops, closed);
  assert.equal(again.missed.length, 0);
  assert.ok(again.edges.every((e) => !closed[e]));
  assert.ok(again.path.length > 100);
  const last = again.path.length - 2;
  assert.deepEqual([again.path[0], again.path[1]], [again.path[last], again.path[last + 1]]);
});
