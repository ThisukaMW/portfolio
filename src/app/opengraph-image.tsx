import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/portfolio";
import { buildGraph, nearestNode, planRoute, type RoadMap } from "@/lib/road-graph";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public/profile.jpg"))).toString("base64")}`;

// The hero's map and route as a still picture
async function mapPicture() {
  const map: RoadMap = JSON.parse(await readFile(join(process.cwd(), "public/map/moratuwa.json"), "utf8"));
  const graph = buildGraph(map);
  const x = (v: number) => (v * 0.135 + 1060).toFixed(1);
  const y = (v: number) => (v * 0.135 + 390).toFixed(1);
  const path = (p: number[]) => "M" + Array.from({ length: p.length / 2 }, (_, i) => `${x(p[2 * i])} ${y(p[2 * i + 1])}`).join("L");
  const roads = (from: number, to: number) => graph.edges.filter((e) => e.kind >= from && e.kind <= to).map((e) => path(e.pts)).join("");
  const stops = [[-1350, -300], [-2700, -2350], [-1900, -1650], [-2300, -650], [-2150, 500], [-1700, 1650], [-720, -1450], [180, -2500], [1250, -1350]];
  const nodes = stops.map(([a, b]) => nearestNode(graph, a, b, 3));
  const plan = planRoute(graph, nodes, new Uint8Array(graph.edges.length));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="none">
    <path d="${path([map.coast[0][0], -9000, ...map.coast[0], map.coast[0].at(-2)!, 9000, 9000, 9000, 9000, -9000])}Z" fill="#111c26"/>
    ${map.water.map((w) => `<path d="${path(w)}Z" fill="#0a1118"/>`).join("")}
    <path d="${roads(4, 5)}" stroke="#eef2f4" stroke-opacity=".08"/>
    <path d="${roads(0, 3)}" stroke="#eef2f4" stroke-opacity=".22" stroke-width="1.5"/>
    <path d="${path(plan.path)}" stroke="#ff6a48" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    ${nodes.map((n) => `<circle cx="${x(graph.x[n])}" cy="${y(graph.y[n])}" r="7" fill="#0a1118" stroke="#eef2f4" stroke-width="3.5"/>`).join("")}
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const map = await mapPicture();

// The preview card shown when the site link is shared on LinkedIn, WhatsApp, etc.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#eef2f4", background: "#0a1118" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={map} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} alt="" />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 820,
            height: 630,
            background: "linear-gradient(90deg, #0a1118 60%, rgba(10,17,24,0))",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#b3bdc6", marginBottom: 28 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#4cc38a" }} />
            {profile.status}
          </div>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -3 }}>{profile.firstName}</div>
          <div style={{ fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>{profile.lastName}</div>
          <div style={{ fontSize: 30, marginTop: 28 }}>{`${profile.role} · ${profile.focus}`}</div>
          <div style={{ display: "flex", gap: 28, marginTop: 36, fontSize: 21, color: "#ff6a48" }}>
            {["CodeArena'26 Champion", "5× hackathon finalist", "Full-stack + AI"].map((t) => (
              <div key={t} style={{ display: "flex", whiteSpace: "nowrap" }}>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 56,
            display: "flex",
            padding: 8,
            borderRadius: 24,
            background: "#101a23",
            border: "1px solid rgba(238,242,244,.14)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} width={250} height={270} style={{ borderRadius: 16, objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    { ...size },
  );
}
