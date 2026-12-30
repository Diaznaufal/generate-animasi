import React from "react";
import { Easing, interpolate } from "remotion";
import { T, mixHex } from "../theme";
import {
  box,
  daySky,
  flat,
  flatNode,
  type Env,
  type Node,
} from "./engine";
import { faceTurn, H, norm, project, v, W, type CamSpace, type Facing } from "./proj";
import type { PovRenderContext, PovSceneResult } from "../scenes/PovScene";
import {
  ballastCutawayNodes,
  ballJointChamberNodes,
  bosScreenNode,
  bottleDemoNodes,
  cargoShipNodes,
  dikeGrassNodes,
  harborCrateNodes,
  harborWindsockNodes,
  maeslantGateNodes,
  netherlandsMapNode,
  portTechnician,
  sourceCardMiniNode,
  texturedQuad,
  texturedQuadNode,
  woodTableNodes,
  worldPlaque,
} from "./MaeslantProps";

const C = T.c;

const ENV_DAY: Env = {
  mode: "sun",
  light: norm(v(0.55, 0.78, -0.35)),
  fog: { near: 42, span: 90, max: 0.35, color: C.skyLow },
  warm: C.sunLight,
};

const ENV_COLD: Env = {
  mode: "room",
  light: norm(v(0.35, 0.85, -0.4)),
  warm: C.bosGlow,
  warmAmt: 0.08,
};

const ENV_ROOM: Env = {
  mode: "room",
  light: norm(v(-0.4, 0.9, -0.3)),
  warm: C.sunLight,
  warmAmt: 0.07,
};

const ENV_STORM: Env = {
  mode: "sun",
  light: norm(v(-0.4, 0.7, -0.5)),
  fog: { near: 28, span: 65, max: 0.45, color: C.nightSkyLow },
  warm: C.bosGlow,
};

const ENV_GOLD: Env = {
  mode: "sun",
  light: norm(v(0.65, 0.42, -0.35)),
  fog: { near: 44, span: 95, max: 0.32, color: C.goldSkyLow },
  warm: C.sunLight,
};

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Gradient sky backdrop for underwater, storm, or golden morning shots. */
function gradientSky(
  key: string,
  topColor: string,
  midColor: string,
  bottomColor: string,
  sunPos?: { x: number; y: number; color: string },
): React.ReactNode {
  return (
    <g key={key}>
      <defs>
        <linearGradient id={`${key}-grad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="52%" stopColor={midColor} />
          <stop offset="100%" stopColor={bottomColor} />
        </linearGradient>
        {sunPos ? (
          <radialGradient id={`${key}-sun`}>
            <stop offset="0%" stopColor={C.text} stopOpacity={0.9} />
            <stop offset="30%" stopColor={sunPos.color} stopOpacity={0.55} />
            <stop offset="100%" stopColor={sunPos.color} stopOpacity={0} />
          </radialGradient>
        ) : null}
      </defs>
      <rect x={-120} y={-120} width={W + 240} height={H + 240} fill={`url(#${key}-grad)`} />
      {sunPos ? <circle cx={sunPos.x} cy={sunPos.y} r={460} fill={`url(#${key}-sun)`} /> : null}
    </g>
  );
}

/** Control room backdrop (textured plaster wall + floor + wide window showing daySky). */
function addControlRoomShell(
  cs: CamSpace,
  ground: React.ReactNode[],
  nodes: Node[],
  absFrame: number,
  key: string,
  cool = false,
) {
  ground.push(...daySky(cs, absFrame, ENV_DAY.light, `${key}-wsky`, cool ? 0.45 : 0));
  // Concrete floor
  const floorPts = [v(-6, 0, -6), v(10, 0, -6), v(10, 0, 8), v(-6, 0, 8)];
  const floorEl = texturedQuad(cs, floorPts, cool ? C.panelNight : C.concreteDark, ["patches"], 11, `${key}-floor`, 0);
  if (floorEl) ground.push(floorEl);

  // Back plaster wall with open window cut on the right
  const wallFill = cool ? mixHex(C.panel, C.concreteLight, 0.25) : C.concreteLight;
  const backLow = [v(-5, 0, 2.2), v(9, 0, 2.2), v(9, 1.3, 2.2), v(-5, 1.3, 2.2)];
  const backLeft = [v(-5, 1.3, 2.2), v(1.8, 1.3, 2.2), v(1.8, 3.6, 2.2), v(-5, 3.6, 2.2)];
  const backRight = [v(5.8, 1.3, 2.2), v(9, 1.3, 2.2), v(9, 3.6, 2.2), v(5.8, 3.6, 2.2)];
  const backTop = [v(-5, 3.2, 2.2), v(9, 3.2, 2.2), v(9, 4.4, 2.2), v(-5, 4.4, 2.2)];
  [backLow, backLeft, backRight, backTop].forEach((pts, idx) => {
    const n = texturedQuadNode(cs, pts, wallFill, ["plaster"], 17 + idx, `${key}-bw-${idx}`, 1.2);
    if (n) nodes.push(n);
  });
  // Right plaster wall
  const rightWall = [v(5.6, 0, -5), v(5.6, 0, 2.2), v(5.6, 4.2, 2.2), v(5.6, 4.2, -5)];
  const rwNode = texturedQuadNode(cs, rightWall, mixHex(wallFill, T.outline, 0.12), ["plaster"], 23, `${key}-rw`, 1.2);
  if (rwNode) nodes.push(rwNode);
}

/** Wide Nieuwe Waterweg canal surface + animated wave foam bands + distant port cranes silhouette. */
function addCanalSurface(
  cs: CamSpace,
  ground: React.ReactNode[],
  nodes: Node[],
  waterY: number,
  waterCol: string,
  foamCol: string,
  absFrame: number,
  key: string,
  cranes = true,
) {
  const waterPts = [v(-75, waterY, -65), v(75, waterY, -65), v(75, waterY, 110), v(-75, waterY, 110)];
  const wEl = flat(cs, waterPts, waterCol, `${key}-water`, 0, 1);
  if (wEl) ground.push(wEl);

  // Subtle animated horizontal shimmer / wave streaks
  for (let i = 0; i < 8; i++) {
    const wz = -10 + i * 11 + Math.sin(absFrame * 0.08 + i) * 1.4;
    const wx = Math.sin(i * 2.3 + absFrame * 0.05) * 9;
    const band = [v(wx - 11, waterY + 0.03, wz), v(wx + 11, waterY + 0.03, wz), v(wx + 10, waterY + 0.03, wz + 0.7), v(wx - 10, waterY + 0.03, wz + 0.7)];
    const bEl = flat(cs, band, foamCol, `${key}-wv-${i}`, 0, 0.28);
    if (bEl) ground.push(bEl);
  }

  // Far port cranes silhouette along the distant Rotterdam harbor horizon
  if (cranes) {
    [-26, -12, 16, 30].forEach((cx, idx) => {
      const base = project(cs, v(cx, waterY + 1, 78));
      const top = project(cs, v(cx, waterY + 18, 78));
      const boom = project(cs, v(cx + (idx % 2 === 0 ? 7 : -7), waterY + 15, 78));
      if (!base || !top || !boom) return;
      nodes.push({
        d: base.z,
        el: (
          <g key={`${key}-crane-${idx}`} opacity={0.45}>
            <line x1={base.x} y1={base.y} x2={top.x} y2={top.y} stroke={C.panel} strokeWidth={4} />
            <line x1={top.x} y1={top.y} x2={boom.x} y2={boom.y} stroke={C.panel} strokeWidth={3.5} />
          </g>
        ),
      });
    });
  }
}

// ============================================================================
// SCENE 01 — Hook: Dermaga Rotterdam + Gerbang 22 m & Irisan Tangki Pemberat
// ============================================================================
export function buildS01World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  if (shotId === "S01a") {
    ground.push(...daySky(cs, absFrame, ENV_DAY.light, "s01a-sky"));
    addCanalSurface(cs, ground, nodes, 0, C.seaSurface, C.seaFoam, absFrame, "s01a-canal", true);

    // Textured concrete harbor quay deck in foreground (y = 2.6 m)
    const quayPts = [v(-26, 2.6, -32), v(12, 2.6, -32), v(12, 2.6, -10), v(-26, 2.6, -10)];
    const quay = texturedQuad(cs, quayPts, C.concreteLight, ["patches", "sand"], 13, "s01a-quay", 1.8);
    if (quay) ground.push(quay);
    // Concrete quay front wall facing water
    const qWall = [v(-26, 0, -10), v(12, 0, -10), v(12, 2.6, -10), v(-26, 2.6, -10)];
    const qWallNode = texturedQuadNode(cs, qWall, C.concreteMid, ["plaster", "stone"], 19, "s01a-qwall", 1.8);
    if (qWallNode) nodes.push(qWallNode);

    // Green embankments flanking the canal
    const leftBank = [v(-44, 0, -10), v(-20, 0, -10), v(-20, 4.5, 45), v(-44, 4.5, 45)];
    const rightBank = [v(20, 0, -10), v(44, 0, -10), v(44, 4.5, 45), v(20, 4.5, 45)];
    [leftBank, rightBank].forEach((pts, i) => {
      const n = texturedQuadNode(cs, pts, C.dikeGrass, ["grass", "patches"], 27 + i, `s01a-bank-${i}`, 1.2);
      if (n) nodes.push(n);
    });

    // Two monumental 22m curved white Maeslantkering steel gates swinging toward center
    const closeP = interpolate(shotLocalFrame, [0, 108], [0.58, 0.94], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    nodes.push(...maeslantGateNodes(cs, ENV_DAY, -1, 18, 0, closeP, 0.4, "s01a-gate-L"));
    nodes.push(...maeslantGateNodes(cs, ENV_DAY, 1, 18, 0, closeP, 0.4, "s01a-gate-R"));

    // Foreground wooden crate, harbor windsock (fabric), dike grass tufts
    nodes.push(...harborCrateNodes(cs, ENV_DAY, -6.2, 2.6, -14.8, "s01a-crate"));
    nodes.push(...harborWindsockNodes(cs, ENV_DAY, v(-8.4, 2.6, -12.5), absFrame, "s01a-sock"));
    nodes.push(
      ...dikeGrassNodes(
        cs,
        [
          { pos: v(-7.5, 2.6, -11.2), h: 1.0 },
          { pos: v(2.5, 2.6, -11.0), h: 0.9 },
          { pos: v(6.2, 2.6, -11.5), h: 1.1 },
        ],
        "s01a-grass",
      ),
    );

    // Port technician OTS looking up toward the giant curved steel gates (smooth faceTurn >= 16 frames)
    const turnP = clamp01(shotLocalFrame / 18);
    const face: Facing = faceTurn({ x: 0.35, z: 0.94 }, { x: 0.12, z: 0.99 }, turnP);
    const wasFace: Facing | undefined =
      shotLocalFrame > 0 ? faceTurn({ x: 0.35, z: 0.94 }, { x: 0.12, z: 0.99 }, clamp01((shotLocalFrame - 1) / 18)) : undefined;
    const tech = portTechnician(cs, ENV_DAY, v(-2.4, 2.6, -15.2), face, wasFace, absFrame, "s01a-tech");
    if (tech.shadow) ground.push(tech.shadow);
    if (tech.node) nodes.push(tech.node);

    // Height scale plaque positioned clearly on the right, below cover title & above caption band
    const hPlaque = worldPlaque(
      cs,
      v(1.6, 12.8, 12.0),
      v(9.8, 0, 0),
      v(0, -3.5, 0),
      "22 m · 7 Lantai",
      "Gerbang Baja Berongga",
      C.accent,
      "s01a-plaque",
      C.panel,
    );
    if (hPlaque) nodes.push(hPlaque);

    return { nodes, ground, background: C.skyTop };
  }

  // S01b: Underwater cutaway of hollow steel gate filling with water and lowering to seabed sill
  ground.push(gradientSky("s01b-bg", C.seaSurface, C.seaDeep, C.panelNight));
  const fillP = interpolate(shotLocalFrame, [0, 92], [0.18, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const sinkP = interpolate(shotLocalFrame, [16, 98], [0.08, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  nodes.push(...ballastCutawayNodes(cs, ENV_COLD, 1.5, 3.0, fillP, sinkP, absFrame, "s01b-cut"));

  const c1 = worldPlaque(
    cs,
    v(-3.8, 3.6, 1.6),
    v(6.6, 0, 0),
    v(0, -2.35, 0),
    "Gerbang Berongga",
    "Diisi Air → Tenggelam",
    C.bosGlow,
    "s01b-card",
    C.panelNight,
  );
  if (c1) nodes.push(c1);

  return { nodes, ground, background: C.seaDeep };
}

// ============================================================================
// SCENE 02 — Lokasi: Meja Peta Hoek van Holland 1997 & Kanal 360 m + Kapal Kargo
// ============================================================================
export function buildS02World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  if (shotId === "S02a") {
    addControlRoomShell(cs, ground, nodes, absFrame, "s02a-room", false);
    // Wooden map table with terracotta cloth runner (wood + fabric textures)
    nodes.push(...woodTableNodes(cs, ENV_ROOM, 3.0, -0.4, 2.25, 1.35, 0.78, C.clothAccent, "s02a-table"));

    // Flat Netherlands map on tabletop (affineTo)
    const map = netherlandsMapNode(
      cs,
      v(2.05, 0.795, 0.16),
      v(1.42, 0, 0),
      v(0, 0, -1.04),
      absFrame,
      "s02a-map",
    );
    if (map) nodes.push(map);

    // Upright dimension plaque behind map on tabletop
    const dimCard = worldPlaque(
      cs,
      v(2.1, 1.56, 0.25),
      v(1.75, 0, 0),
      v(0, -0.62, 0),
      "210 × 22 × 15 m",
      "Maeslantkering · 1997",
      C.accent,
      "s02a-dim",
      C.panel,
    );
    if (dimCard) nodes.push(dimCard);

    return { nodes, ground, background: C.concreteLight };
  }

  // S02b: Wide high 3/4 panorama of the 360m Nieuwe Waterweg shipping canal + open gates + cargo ship
  ground.push(...daySky(cs, absFrame, ENV_DAY.light, "s02b-sky"));
  addCanalSurface(cs, ground, nodes, 0, C.seaSurface, C.seaFoam, absFrame, "s02b-canal", true);

  // Textured green embankments on both sides of the 360 m canal
  const bankL = [v(-62, 0, -40), v(-22, 0, -40), v(-22, 4.2, 70), v(-62, 4.2, 70)];
  const bankR = [v(22, 0, -40), v(62, 0, -40), v(62, 4.2, 70), v(22, 4.2, 70)];
  [bankL, bankR].forEach((pts, i) => {
    const n = texturedQuadNode(cs, pts, C.dikeGrass, ["grass", "patches"], 41 + i, `s02b-bank-${i}`, 1.2);
    if (n) nodes.push(n);
  });

  // Two open gates parked cleanly inside their curved dry docks on either side
  nodes.push(...maeslantGateNodes(cs, ENV_DAY, -1, 20, 0, 0.08, 0.0, "s02b-gate-L"));
  nodes.push(...maeslantGateNodes(cs, ENV_DAY, 1, 20, 0, 0.08, 0.0, "s02b-gate-R"));

  // Cargo container ship sailing smoothly through the 360m shipping lane
  const shipZ = interpolate(shotLocalFrame, [0, 160], [-14, 14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  nodes.push(...cargoShipNodes(cs, ENV_DAY, 0.5, 0, shipZ, 1.05, absFrame, "s02b-ship"));

  // Canal span ruler & plaque hovering clearly above the waterway
  const pLeft = project(cs, v(-19, 13.5, 16));
  const pRight = project(cs, v(19, 13.5, 16));
  if (pLeft && pRight) {
    nodes.push({
      d: (pLeft.z + pRight.z) * 0.5 - 1,
      el: (
        <g key="s02b-ruler">
          <line x1={pLeft.x} y1={pLeft.y} x2={pRight.x} y2={pRight.y} stroke={C.accent} strokeWidth={5} strokeDasharray="14 10" />
          <line x1={pLeft.x} y1={pLeft.y - 16} x2={pLeft.x} y2={pLeft.y + 16} stroke={C.accent} strokeWidth={5} />
          <line x1={pRight.x} y1={pRight.y - 16} x2={pRight.x} y2={pRight.y + 16} stroke={C.accent} strokeWidth={5} />
        </g>
      ),
    });
  }

  const spanCard = worldPlaque(
    cs,
    v(-9.5, 20.0, 14),
    v(19.5, 0, 0),
    v(0, -7.0, 0),
    "Kanal 360 m",
    "Jalur Kapal Rotterdam",
    C.accent,
    "s02b-span",
    C.panel,
  );
  if (spanCard) nodes.push(spanCard);

  return { nodes, ground, background: C.skyTop };
}

// ============================================================================
// SCENE 03 — Ancaman: Badai Laut Utara 1953 & Tembok Permanen Memutus Kapal
// ============================================================================
export function buildS03World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  ground.push(gradientSky("s03-sky", C.panelNight, C.nightSkyTop, C.nightSkyLow));

  // Slanted storm rain overlay (pure frame-driven)
  const rainLines = (
    <g key="s03-rain" opacity={0.32}>
      {Array.from({ length: 24 }, (_, i) => {
        const x0 = ((i * 97 + absFrame * 17) % (W + 200)) - 100;
        const y0 = ((i * 173 + absFrame * 48) % (H + 200)) - 100;
        return <line key={i} x1={x0} y1={y0} x2={x0 - 22} y2={y0 + 78} stroke={C.seaFoam} strokeWidth={2.4} strokeLinecap="round" />;
      })}
    </g>
  );

  if (shotId === "S03a") {
    addCanalSurface(cs, ground, nodes, 0.8 + Math.sin(absFrame * 0.2) * 0.35, C.seaStorm, C.seaFoam, absFrame, "s03a-sea", false);

    // Steep textured Dutch coastal dike embankment grounded into the sea (no floating plane, no human figures)
    nodes.push(
      box(
        cs,
        { x0: -28, x1: -12, y0: -2, y1: 6.2, z0: -18, z1: 30, color: C.concreteDark, tex: true },
        "s03a-dike-body",
        ENV_STORM,
      ),
    );
    const dikeSlope = [v(-16, 6.2, -18), v(-2.2, 0.2, -18), v(-2.2, 0.2, 30), v(-16, 6.2, 30)];
    const dikeNode = texturedQuadNode(cs, dikeSlope, C.dikeGrassDark, ["grass", "patches"], 73, "s03a-dike", 2.0);
    if (dikeNode) nodes.push(dikeNode);
    const dikeFrontFace = [v(-16, 6.2, -18), v(-2.2, 0.2, -18), v(-2.2, -2.0, -18), v(-16, -2.0, -18)];
    const dfNode = texturedQuadNode(cs, dikeFrontFace, C.concreteDark, ["stone", "sand"], 75, "s03a-dike-front", 1.8);
    if (dfNode) nodes.push(dfNode);

    const dikeCrest = [v(-28, 6.22, -18), v(-16, 6.22, -18), v(-16, 6.22, 30), v(-28, 6.22, 30)];
    const crestNode = texturedQuadNode(cs, dikeCrest, C.concreteMid, ["patches", "sand"], 79, "s03a-crest", 1.6);
    if (crestNode) nodes.push(crestNode);

    // Surging foam crest slamming up the slope
    const surgeH = 2.8 + Math.sin(absFrame * 0.24) * 1.1;
    const foamFace = [v(-5.5, 0.4, -14), v(-1.0, 0.4, -14), v(-2.2, surgeH, 24), v(-7.4, surgeH, 24)];
    const fNode = flatNode(cs, foamFace, C.seaFoam, "s03a-surge-foam", 1.5, 0.82);
    if (fNode) nodes.push(fNode);

    nodes.push(
      ...dikeGrassNodes(
        cs,
        [
          { pos: v(-11.5, 4.4, -4), h: 1.3 },
          { pos: v(-12.8, 4.9, 6), h: 1.4 },
          { pos: v(-10.2, 3.9, 14), h: 1.2 },
        ],
        "s03a-grass",
      ),
    );

    const plaque1953 = worldPlaque(
      cs,
      v(-10.5, 9.2, 3.5),
      v(9.5, 0, -4.2),
      v(0, -3.6, 0),
      "1953 · Badai Laut Utara",
      "Pesisir Belanda Terendam",
      C.forceWave,
      "s03a-1953",
      C.panelNight,
    );
    if (plaque1953) nodes.push(plaque1953);

    return { nodes, ground, background: C.panelNight, overlay: rainLines };
  }

  // S03b: Solid permanent concrete dam wall drops across canal, halting cargo ship with red blockade cross
  addCanalSurface(cs, ground, nodes, 0, C.seaStorm, C.seaFoam, absFrame, "s03b-canal", false);

  const dropY = interpolate(shotLocalFrame, [0, 32], [11.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  // Solid permanent dam wall across the channel
  nodes.push(
    box(
      cs,
      { x0: -24, x1: 24, y0: dropY - 1, y1: dropY + 14.5, z0: 9.5, z1: 14.5, color: C.concreteDark, tex: true },
      "s03b-perm-wall",
      ENV_STORM,
    ),
  );

  // Blocked cargo container ship forced to stop before the wall
  const shipZ = interpolate(shotLocalFrame, [0, 48], [-11, -5.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  nodes.push(...cargoShipNodes(cs, ENV_STORM, 1.5, 0, shipZ, 0.92, absFrame, "s03b-ship"));

  // Glowing red warning sign mounted cleanly above the ship bridge on the permanent dam face
  const xOpacity = interpolate(shotLocalFrame, [18, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const warnPlaque = worldPlaque(
    cs,
    v(-9.2, dropY + 13.4, 9.2),
    v(14.5, 0, 0),
    v(0, -5.0, 0),
    "✕ Jalur Kapal Terputus",
    "Tembok Permanen Menutup Akses",
    C.forceWave,
    "s03b-blockade",
    C.panelNight,
  );
  if (warnPlaque && xOpacity > 0.05) {
    nodes.push({ d: warnPlaque.d, el: <g key="s03b-warn-wrap" opacity={xOpacity}>{warnPlaque.el}</g> });
  }

  return { nodes, ground, background: C.panelNight, overlay: rainLines };
}

// ============================================================================
// SCENE 04 — Rahasia Teknik: Botol di Air, BOS +3 m, Katup Pemberat & Engsel 10 m
// ============================================================================
export function buildS04World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  if (shotId === "S04a") {
    addControlRoomShell(cs, ground, nodes, absFrame, "s04a-room", true);
    nodes.push(...woodTableNodes(cs, ENV_COLD, 3.0, -0.4, 2.2, 1.3, 0.78, C.clothAccent, "s04a-table"));

    // Bottle buoyancy demo: floats empty first half, fills & sinks second half
    const fillP = interpolate(shotLocalFrame, [26, 78], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    nodes.push(...bottleDemoNodes(cs, ENV_COLD, 2.95, 0.78, -0.42, fillP, absFrame, "s04a-demo"));

    const label = worldPlaque(
      cs,
      v(2.1, 2.02, 0.25),
      v(1.75, 0, 0),
      v(0, -0.58, 0),
      fillP < 0.45 ? "Kosong → Mengapung" : "Diisi Air → Tenggelam",
      "Prinsip Tangki Pemberat",
      C.bosGlow,
      "s04a-label",
      C.panelNight,
    );
    if (label) nodes.push(label);

    return { nodes, ground, background: C.panelNight };
  }

  if (shotId === "S04b") {
    ground.push(gradientSky("s04b-sky", C.panelNight, C.nightSkyTop, C.seaStorm));
    addCanalSurface(cs, ground, nodes, 0, C.seaDeep, C.seaFoam, absFrame, "s04b-canal", true);

    // Two hollow white gates floating out from dry docks and meeting at canal center
    const closeP = interpolate(shotLocalFrame, [10, 130], [0.12, 0.96], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    nodes.push(...maeslantGateNodes(cs, ENV_COLD, -1, 16, 0, closeP, 0.0, "s04b-gate-L"));
    nodes.push(...maeslantGateNodes(cs, ENV_COLD, 1, 16, 0, closeP, 0.0, "s04b-gate-R"));

    // Floating BOS +3 m NAP autonomous console mounted cleanly below the docked badge & above the closing gates
    const bos = bosScreenNode(
      cs,
      v(-11.2, 12.3, -15.0),
      v(6.6, 0, 1.4),
      v(0, -3.9, 0),
      shotLocalFrame,
      "s04b-bos",
    );
    if (bos) nodes.push(bos);

    return { nodes, ground, background: C.panelNight };
  }

  if (shotId === "S04c") {
    ground.push(gradientSky("s04c-bg", C.seaSurface, C.seaDeep, C.panelNight));
    const fillP = interpolate(shotLocalFrame, [0, 82], [0.12, 0.98], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    const sinkP = interpolate(shotLocalFrame, [18, 92], [0.05, 1.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    nodes.push(...ballastCutawayNodes(cs, ENV_COLD, -1.0, 2.5, fillP, sinkP, absFrame, "s04c-cut"));

    const tag = worldPlaque(
      cs,
      v(-5.8, 3.6, 1.0),
      v(7.8, 0, -1.4),
      v(0, -2.7, 0),
      "Katup · Tangki Pemberat",
      "Tenggelam Mengunci Dasar",
      C.accent,
      "s04c-tag",
      C.panelNight,
    );
    if (tag) nodes.push(tag);

    return { nodes, ground, background: C.seaDeep };
  }

  // S04d: Concrete onshore pivot chamber with colossal 10m / 680-ton steel ball joint + technician + source card
  ground.push(gradientSky("s04d-bg", C.panelNight, C.nightSkyTop, C.panelNight));

  // Textured concrete chamber floor (patches + stone)
  const chFloor = [v(-16, 0, -22), v(16, 0, -22), v(16, 0, 14), v(-16, 0, 14)];
  const flEl = texturedQuad(cs, chFloor, C.concreteDark, ["patches", "stone"], 91, "s04d-floor", 1.4);
  if (flEl) ground.push(flEl);

  // Monumental 10m steel ball-and-socket joint
  nodes.push(...ballJointChamberNodes(cs, ENV_COLD, v(1.8, 5.2, 3.5), absFrame, "s04d-bj"));

  // Modern port technician (1.72m) standing on foreground inspection deck for colossal 10m scale contrast
  const tech = portTechnician(
    cs,
    ENV_COLD,
    v(-2.8, 0, -7.2),
    { x: 0.45, z: 0.89 },
    undefined,
    absFrame,
    "s04d-tech",
  );
  if (tech.shadow) ground.push(tech.shadow);
  if (tech.node) nodes.push(tech.node);

  // Spec plaque + mini source card (Rijkswaterstaat; UGent)
  const bjCard = worldPlaque(
    cs,
    v(-4.8, 11.8, 0.8),
    v(9.6, 0, 0),
    v(0, -3.4, 0),
    "Engsel Bola · 10 m",
    "680 Ton · Penahan Ombak",
    C.accent,
    "s04d-card",
    C.panelNight,
  );
  if (bjCard) nodes.push(bjCard);

  const srcCard = sourceCardMiniNode(
    cs,
    v(-0.4, 1.55, -5.2),
    v(4.8, 0, 0.7),
    v(0, -1.1, 0),
    "Rijkswaterstaat; UGent",
    "s04d-src",
  );
  if (srcCard) nodes.push(srcCard);

  return { nodes, ground, background: C.panelNight };
}

// ============================================================================
// SCENE 05 — Warisan: Desember 2023 Badai Pia, Gerbang Mengapung Kembali & Payoff
// ============================================================================
export function buildS05World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  ground.push(gradientSky("s05-sky", C.goldSkyTop, C.goldSkyLow, C.sunLight, { x: 760, y: 420, color: C.sunLight }));
  addCanalSurface(cs, ground, nodes, 0, mixHex(C.seaSurface, C.goldSkyTop, 0.25), C.sunLight, absFrame, "s05-canal", true);

  if (shotId === "S05a") {
    // Foreground golden harbor quay (y = 0.0 m for technician)
    const quayPts = [v(-6, 0, -28), v(18, 0, -28), v(18, 0, -10), v(-6, 0, -10)];
    const quay = texturedQuad(cs, quayPts, C.concreteLight, ["patches", "sand"], 97, "s05a-quay", 1.6);
    if (quay) ground.push(quay);

    nodes.push(...harborCrateNodes(cs, ENV_GOLD, 3.6, 0, -14.2, "s05a-crate"));
    nodes.push(...harborWindsockNodes(cs, ENV_GOLD, v(5.8, 0, -12.8), absFrame, "s05a-sock"));
    nodes.push(
      ...dikeGrassNodes(
        cs,
        [
          { pos: v(4.5, 0, -11.2), h: 0.9 },
          { pos: v(-1.2, 0, -11.0), h: 0.85 },
        ],
        "s05a-grass",
      ),
    );

    // Gates pumping out ballast water and rising buoyant again!
    const sinkD = interpolate(shotLocalFrame, [0, 145], [3.2, 0.0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    const closeP = interpolate(shotLocalFrame, [60, 155], [0.95, 0.72], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    nodes.push(...maeslantGateNodes(cs, ENV_GOLD, -1, 14, 0, closeP, sinkD, "s05a-gate-L"));
    nodes.push(...maeslantGateNodes(cs, ENV_GOLD, 1, 14, 0, closeP, sinkD, "s05a-gate-R"));

    // Port technician turning gently (16-frame faceTurn) looking at the buoyant gates
    const turnP = clamp01(shotLocalFrame / 16);
    const face: Facing = faceTurn({ x: -0.65, z: 0.76 }, { x: -0.25, z: 0.97 }, turnP);
    const wasFace: Facing | undefined =
      shotLocalFrame > 0 ? faceTurn({ x: -0.65, z: 0.76 }, { x: -0.25, z: 0.97 }, clamp01((shotLocalFrame - 1) / 16)) : undefined;
    const tech = portTechnician(cs, ENV_GOLD, v(1.3, 0, -13.6), face, wasFace, absFrame, "s05a-tech");
    if (tech.shadow) ground.push(tech.shadow);
    if (tech.node) nodes.push(tech.node);

    // December 2023 Storm Pia badge
    const badge2023 = worldPlaque(
      cs,
      v(-8.2, 12.0, 4.0),
      v(12.2, 0, 1.6),
      v(0, -4.4, 0),
      "Desember 2023 · Badai Pia",
      "Tutup Otomatis Pertama",
      C.accent,
      "s05a-2023",
      C.panelGold,
    );
    if (badge2023) nodes.push(badge2023);

    return { nodes, ground, background: C.goldSkyTop };
  }

  // S05b: Grand golden morning pullback as gates swing back into dry docks and cargo ship glides calmly through
  const bankL = [v(-62, 0, -45), v(-22, 0, -45), v(-22, 4.2, 75), v(-62, 4.2, 75)];
  const bankR = [v(22, 0, -45), v(62, 0, -45), v(62, 4.2, 75), v(22, 4.2, 75)];
  [bankL, bankR].forEach((pts, i) => {
    const n = texturedQuadNode(cs, pts, C.dikeGrass, ["grass", "patches"], 103 + i, `s05b-bank-${i}`, 1.2);
    if (n) nodes.push(n);
  });

  const closeP = interpolate(shotLocalFrame, [0, 115], [0.72, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  nodes.push(...maeslantGateNodes(cs, ENV_GOLD, -1, 18, 0, closeP, 0, "s05b-gate-L"));
  nodes.push(...maeslantGateNodes(cs, ENV_GOLD, 1, 18, 0, closeP, 0, "s05b-gate-R"));

  const shipZ = interpolate(shotLocalFrame, [0, 165], [-16, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  nodes.push(...cargoShipNodes(cs, ENV_GOLD, 0.5, 0, shipZ, 1.05, absFrame, "s05b-ship"));

  const legacyCard = worldPlaque(
    cs,
    v(-9.5, 18.6, 14.0),
    v(19.2, 0, 0),
    v(0, -6.8, 0),
    "Maeslantkering · 1997",
    "Delta Works · Rotterdam",
    C.accent,
    "s05b-legacy",
    C.panelGold,
  );
  if (legacyCard) nodes.push(legacyCard);

  return { nodes, ground, background: C.goldSkyTop };
}
