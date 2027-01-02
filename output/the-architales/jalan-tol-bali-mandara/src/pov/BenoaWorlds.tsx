import React from "react";
import { Foliage, GrassTuft } from "../components/Texture";
import { T, mixHex } from "../theme";
import { box, cylinder, daySky, flat, flatNode, rectY, type Env, type Node } from "./engine";
import { pushFlowArrow, pushTexturedGround, texturedQuadNode, worldBoard } from "./BenoaProps";
import { project, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

/** Sky & horizon backdrop for Teluk Benoa: day uses daySky, storm uses dark blue-grey, sunset uses warm gold gradient. */
export function pushCoastalSky(
  ground: React.ReactNode[],
  cs: CamSpace,
  frame: number,
  mode: "day" | "storm" | "analytical" | "gold",
  sun: V3,
) {
  if (mode === "day") {
    ground.push(...daySky(cs, frame, sun, "benoa-day-sky"));
    return;
  }
  const topCol =
    mode === "storm"
      ? C.nightSkyTop
      : mode === "analytical"
        ? mixHex(C.nightSkyTop, C.seaDeep, 0.45)
        : C.goldSkyTop;
  const lowCol =
    mode === "storm"
      ? C.nightSkyLow
      : mode === "analytical"
        ? mixHex(C.seaDeep, C.coatingCyan, 0.25)
        : C.goldSkyLow;

  const gid = `benoa-sky-${mode}`;
  ground.push(
    <g key={gid}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={topCol} />
          <stop offset="0.62" stopColor={lowCol} />
          <stop offset="1" stopColor={mixHex(lowCol, C.seaDeep, 0.35)} />
        </linearGradient>
      </defs>
      <rect x={-120} y={-120} width={1320} height={2160} fill={`url(#${gid})`} />
    </g>,
  );

  if (mode === "gold") {
    const sp = project(cs, v(cs.cam.pos.x + sun.x * 80, cs.cam.pos.y + sun.y * 28, cs.cam.pos.z + sun.z * 80));
    if (sp) {
      ground.push(
        <g key="bali-sunset-disc">
          <circle cx={sp.x} cy={sp.y} r={340} fill={C.sunLight} opacity={0.28} />
          <circle cx={sp.x} cy={sp.y} r={140} fill={C.sunLight} opacity={0.62} />
          <circle cx={sp.x} cy={sp.y} r={66} fill={C.text} opacity={0.9} />
        </g>,
      );
    }
  }
}

/** Open Teluk Benoa sea surface with animated white wave crests & distant Bali coastline / mangrove belt. */
export function pushTelukBenoaSea(
  ground: React.ReactNode[],
  cs: CamSpace,
  frame: number,
  seaY: number,
  mode: "day" | "storm" | "analytical" | "gold",
) {
  const farColor =
    mode === "storm"
      ? mixHex(C.seaDeep, C.nightSkyTop, 0.52)
      : mode === "gold"
        ? mixHex(C.seaMid, C.goldSkyLow, 0.34)
        : mode === "analytical"
          ? mixHex(C.seaDeep, C.nightSkyTop, 0.35)
          : C.seaDeep;
  const nearColor =
    mode === "storm"
      ? mixHex(C.seaMid, C.nightSkyTop, 0.45)
      : mode === "gold"
        ? mixHex(C.seaLight, C.accent, 0.28)
        : mode === "analytical"
          ? C.seaMid
          : C.seaLight;

  const farSea = flat(cs, rectY(-180, 180, 22, 220, seaY), farColor, "sea-far");
  const nearSea = flat(cs, rectY(-180, 180, -65, 24, seaY), nearColor, "sea-near");
  if (farSea) ground.push(farSea);
  if (nearSea) ground.push(nearSea);

  pushTexturedGround(ground, cs, rectY(-48, 48, -32, 32, seaY + 0.01), nearColor, ["sand"], "sea-tex", 17, 0);

  const foamCol = mode === "gold" ? C.sunLight : mode === "storm" ? C.windStreak : C.seaFoam;
  const waveSpeed = mode === "storm" ? 0.16 : 0.07;
  for (let i = 0; i < 18; i++) {
    const wx = -44 + ((i * 17) % 88);
    const wz = -22 + i * 5.2 + Math.sin(frame * waveSpeed + i * 1.1) * 1.1;
    const wLen = 3.2 + (i % 4) * 1.6;
    const p0 = project(cs, v(wx - wLen, seaY + 0.03, wz));
    const p1 = project(cs, v(wx + wLen, seaY + 0.03, wz));
    if (p0 && p1 && p0.z > 2 && p0.z < 140) {
      ground.push(
        <line
          key={`wave-${i}`}
          x1={p0.x}
          y1={p0.y}
          x2={p1.x}
          y2={p1.y}
          stroke={foamCol}
          strokeWidth={Math.max(1.5, Math.min(5.5, 48 / p0.z))}
          strokeLinecap="round"
          opacity={mode === "gold" ? 0.55 : 0.42}
        />,
      );
    }
  }

  const coastPts = [v(-160, seaY, 150), v(-65, seaY + 9, 150), v(-10, seaY + 13, 150), v(58, seaY + 8, 150), v(160, seaY, 150)];
  const coast = flat(cs, coastPts, mode === "gold" ? mixHex(C.coastFar, C.goldSkyTop, 0.35) : C.coastFar, "bali-coast-far");
  if (coast) ground.push(coast);

  const mangPts = [v(-120, seaY, 118), v(-75, seaY + 3.4, 118), v(-30, seaY + 2.8, 118), v(18, seaY + 3.8, 118), v(72, seaY + 2.6, 118), v(120, seaY, 118)];
  const mang = flat(cs, mangPts, mode === "storm" ? C.panelNight : C.mangroveFar, "bali-mangrove-far");
  if (mang) ground.push(mang);
}

/**
 * Main Bali Mandara Sea-Toll deck (separated motorcycle lane on left, car lanes on right, concrete barriers).
 * Outer concrete piles are drawn BEFORE the deck surface in `ground` so they sit strictly under the overhang and never poke through the road.
 */
export function pushSeaTollDeck(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  opts: {
    deckY: number;
    seaY: number;
    zMin: number;
    zMax: number;
    showPiles?: boolean;
    showTollGate?: boolean;
    showMangroveEdge?: boolean;
  },
) {
  const { deckY, seaY, zMin, zMax, showPiles = true, showTollGate = false, showMangroveEdge = false } = opts;

  // Draw outer concrete piles underneath deck overhang into `ground` BEFORE road asphalt so they are properly occluded by the deck!
  if (showPiles && deckY > seaY + 0.5) {
    const pileNodes: Node[] = [];
    for (let z = zMin + 3; z < zMax; z += 7.5) {
      for (const px of [-6.0, 9.0]) {
        const p = cylinder(cs, env, v(px, seaY, z), 0.44, seaY - 0.3, deckY - 0.55, C.concreteMid, `pile-${px}-${z}`, { seg: 10 });
        if (p) pileNodes.push(p);
      }
    }
    pileNodes.sort((a, b) => b.d - a.d);
    for (const pn of pileNodes) ground.push(pn.el);
  }

  // Deck slab apron drawn into `ground` right under asphalt (occludes pile tops cleanly)
  if (deckY > seaY + 0.5) {
    const apronL = flat(cs, [v(-6.5, deckY - 0.72, zMin), v(-6.5, deckY - 0.72, zMax), v(-6.5, deckY, zMax), v(-6.5, deckY, zMin)], C.concreteDark, "apron-l", 1.6);
    const apronR = flat(cs, [v(9.55, deckY - 0.72, zMin), v(9.55, deckY - 0.72, zMax), v(9.55, deckY, zMax), v(9.55, deckY, zMin)], C.concreteDark, "apron-r", 1.6);
    if (apronL) ground.push(apronL);
    if (apronR) ground.push(apronR);
  }

  // Textured asphalt surface for motorcycle lane (-6.2..-1.6) and car lanes (-1.0..+9.2)
  pushTexturedGround(ground, cs, rectY(-6.2, -1.6, zMin, zMax, deckY), C.asphalt, ["patches", "sand"], "moto-lane-asphalt", 11, 0);
  pushTexturedGround(ground, cs, rectY(-1.0, 9.2, zMin, zMax, deckY), C.asphaltDark, ["patches", "sand"], "car-lane-asphalt", 19, 0);

  // Dashed white lane markings on motorcycle lane and car lane
  for (let z = Math.floor(zMin); z < zMax; z += 5.5) {
    const m1 = flat(cs, rectY(-4.02, -3.82, z, z + 2.4, deckY + 0.02), C.laneWhite, `ml-${z}`, 0, 0.85);
    const c1 = flat(cs, rectY(3.9, 4.15, z, z + 2.6, deckY + 0.02), C.laneWhite, `cl-${z}`, 0, 0.9);
    const c2 = flat(cs, rectY(-0.85, -0.68, z, z + 4.8, deckY + 0.02), C.accent, `ce-${z}`, 0, 0.85);
    if (m1) ground.push(m1);
    if (c1) ground.push(c1);
    if (c2) ground.push(c2);
  }

  // Concrete outer sea parapet, center divider separating motorcycles from cars, and right parapet
  const segLen = 16;
  for (let z = zMin; z < zMax; z += segLen) {
    const z1 = Math.min(zMax, z + segLen);
    nodes.push(
      box(cs, { x0: -6.5, x1: -6.12, y0: deckY - 0.55, y1: deckY + 0.92, z0: z, z1, color: C.concreteLight, tex: true }, `par-l-${z}`, env),
      box(cs, { x0: -1.62, x1: -1.04, y0: deckY, y1: deckY + 0.86, z0: z, z1, color: C.concreteMid, tex: true }, `div-c-${z}`, env),
      box(cs, { x0: 9.15, x1: 9.55, y0: deckY - 0.55, y1: deckY + 0.92, z0: z, z1, color: C.concreteLight, tex: true }, `par-r-${z}`, env),
    );
  }

  // Streetlight poles along central divider
  for (let z = zMin + 10; z < zMax; z += 22) {
    const pole = cylinder(cs, env, v(-1.33, deckY, z), 0.07, deckY + 0.85, deckY + 5.2, C.anemometerMetal, `lamp-${z}`, { seg: 8 });
    if (pole) nodes.push(pole);
    nodes.push(
      box(cs, { x0: -2.2, x1: -0.45, y0: deckY + 5.05, y1: deckY + 5.22, z0: z - 0.12, z1: z + 0.12, color: C.sunLight, glow: true }, `lhead-${z}`, env),
    );
  }

  // Optional toll gate booth, canopy & wooden safety rail (S01b & S04d)
  if (showTollGate) {
    nodes.push(
      box(cs, { x0: -6.8, x1: -5.9, y0: deckY, y1: deckY + 4.3, z0: 0.8, z1: 2.4, color: C.officeWall, tex: true }, "gate-col-l", env),
      box(cs, { x0: -1.8, x1: -0.8, y0: deckY, y1: deckY + 4.3, z0: 0.8, z1: 2.5, color: C.officeWall, tex: true }, "gate-col-m", env),
      box(cs, { x0: 6.4, x1: 7.4, y0: deckY, y1: deckY + 4.3, z0: 0.8, z1: 2.4, color: C.officeWall, tex: true }, "gate-col-r", env),
      box(cs, { x0: -7.4, x1: 8.0, y0: deckY + 4.2, y1: deckY + 5.15, z0: 0.0, z1: 3.2, color: C.uniformNavy, tex: true }, "gate-canopy", env),
      box(cs, { x0: -7.4, x1: 8.0, y0: deckY + 4.08, y1: deckY + 4.24, z0: -0.05, z1: 3.25, color: C.accent }, "gate-trim", env),
    );
    const railPts = [v(-6.0, deckY + 0.35, -3.6), v(-5.6, deckY + 0.35, 0.5), v(-5.6, deckY + 1.05, 0.5), v(-6.0, deckY + 1.05, -3.6)];
    const rNode = texturedQuadNode(cs, railPts, C.woodDesk, ["wood"], "gate-wood-rail", 29, 1.5);
    if (rNode) nodes.push(rNode);
  }

  // Optional coastal foreground foliage tufts at road approach edge (fulfills grass/leaf)
  if (showMangroveEdge) {
    const p1 = project(cs, v(-6.8, deckY + 0.25, -5.5));
    const p2 = project(cs, v(9.8, deckY + 0.25, -5.5));
    if (p1 && p1.z > 2) {
      nodes.push({
        d: p1.z,
        el: (
          <g key="fg-mangrove-l">
            <Foliage cx={p1.x} cy={p1.y} r={Math.min(58, 280 / p1.z)} fill={C.grassDark} />
            <GrassTuft x={p1.x + 14} y={p1.y + 24} fill={C.grassLight} />
          </g>
        ),
      });
    }
    if (p2 && p2.z > 2) {
      nodes.push({
        d: p2.z,
        el: (
          <g key="fg-mangrove-r">
            <Foliage cx={p2.x} cy={p2.y} r={Math.min(58, 280 / p2.z)} fill={C.grassDark} />
            <GrassTuft x={p2.x - 14} y={p2.y + 24} fill={C.grassLight} />
          </g>
        ),
      });
    }
  }
}

/** Set B (S02a): Coastal monitoring room with plastered walls, sea window, wooden map table & crisp pixel-proportioned South Bali Y-route map. */
export function buildControlRoomWorld(
  cs: CamSpace,
  env: Env,
  frame: number,
  pinPop: number,
  datePop: number,
) {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  pushCoastalSky(ground, cs, frame, "day", v(0.4, 0.55, 0.72));

  const winSea = flat(cs, [v(-12, 0.2, 6), v(16, 0.2, 6), v(16, 1.35, 6), v(-12, 1.35, 6)], C.seaLight, "win-sea");
  if (winSea) ground.push(winSea);

  pushTexturedGround(ground, cs, rectY(-2, 8, -5, 3, 0), C.concreteMid, ["patches", "sand"], "room-floor", 21, 0);
  const backWallLow = texturedQuadNode(cs, [v(-1, 0, 2.2), v(7, 0, 2.2), v(7, 1.15, 2.2), v(-1, 1.15, 2.2)], C.officeWall, ["plaster"], "wall-back-lo", 22, 1.6);
  const backWallTop = texturedQuadNode(cs, [v(-1, 2.55, 2.2), v(7, 2.55, 2.2), v(7, 3.6, 2.2), v(-1, 3.6, 2.2)], C.officeWall, ["plaster"], "wall-back-hi", 23, 1.6);
  const sideWallR = texturedQuadNode(cs, [v(5.4, 0, -4.0), v(5.4, 0, 2.2), v(5.4, 3.6, 2.2), v(5.4, 3.6, -4.0)], mixHex(C.officeWall, C.concreteMid, 0.16), ["plaster"], "wall-right", 24, 1.6);
  if (backWallLow) nodes.push(backWallLow);
  if (backWallTop) nodes.push(backWallTop);
  if (sideWallR) nodes.push(sideWallR);

  nodes.push(
    box(cs, { x0: 1.9, x1: 4.1, y0: 0.70, y1: 0.78, z0: -1.05, z1: 0.25, color: C.woodDesk, tex: true }, "desk-top", env),
    box(cs, { x0: 2.0, x1: 2.12, y0: 0, y1: 0.70, z0: -0.95, z1: -0.83, color: C.woodDark }, "desk-l1", env),
    box(cs, { x0: 3.88, x1: 4.0, y0: 0, y1: 0.70, z0: -0.95, z1: -0.83, color: C.woodDark }, "desk-l2", env),
    box(cs, { x0: 2.0, x1: 2.12, y0: 0, y1: 0.70, z0: 0.05, z1: 0.17, color: C.woodDark }, "desk-l3", env),
    box(cs, { x0: 3.88, x1: 4.0, y0: 0, y1: 0.70, z0: 0.05, z1: 0.17, color: C.woodDark }, "desk-l4", env),
  );
  const woodTop = texturedQuadNode(cs, rectY(1.92, 4.08, -1.03, 0.23, 0.785), C.woodDesk, ["wood"], "desk-wood-tex", 25, 1.2);
  const cloth = texturedQuadNode(cs, rectY(2.05, 3.95, -0.95, 0.15, 0.79), C.clothBlue, ["fabric"], "desk-cloth-tex", 26, 1.2);
  if (woodTop) nodes.push(woodTop);
  if (cloth) nodes.push(cloth);

  const pulseR = 18 + Math.sin(frame * 0.22) * 5;
  const mapNode = worldBoard(
    cs,
    v(2.14, 0.796, 0.08),
    v(1.72, 0, 0),
    v(0, 0, -0.98),
    "bali-benoa-map",
    (w, h) => (
      <g>
        <rect x={2} y={2} width={w - 4} height={h - 4} rx={14} fill={C.mapPaper} stroke={T.outline} strokeWidth={5} />
        <rect x={16} y={14} width={w - 32} height={h - 28} rx={10} fill={C.mapSea} />
        {/* South Bali landmasses */}
        <path d={`M 16 14 L ${w * 0.48} 14 L ${w * 0.36} ${h * 0.42} L ${w * 0.26} ${h * 0.72} L 16 ${h - 14} Z`} fill={C.mapLand} stroke={T.outline} strokeWidth={3} />
        <path d={`M ${w * 0.22} ${h - 14} L ${w * 0.48} ${h * 0.78} L ${w * 0.88} ${h * 0.75} L ${w - 16} ${h - 14} Z`} fill={C.mapLand} stroke={T.outline} strokeWidth={3} />
        <path d={`M ${w * 0.78} 14 L ${w - 16} 14 L ${w - 16} ${h * 0.40} L ${w * 0.82} ${h * 0.28} Z`} fill={C.mapLand} stroke={T.outline} strokeWidth={3} />
        {/* Y-shaped Bali Mandara Toll Road over Teluk Benoa */}
        <path
          d={`M ${w * 0.30} ${h * 0.48} L ${w * 0.58} ${h * 0.50} L ${w * 0.78} ${h * 0.24} M ${w * 0.58} ${h * 0.50} L ${w * 0.64} ${h * 0.82}`}
          fill="none"
          stroke={C.mapRoute}
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={w * 0.30} cy={h * 0.48} r={10} fill={C.accent} stroke={T.outline} strokeWidth={3} />
        <circle cx={w * 0.78} cy={h * 0.24} r={10} fill={C.accent} stroke={T.outline} strokeWidth={3} />
        <circle cx={w * 0.64} cy={h * 0.82} r={10} fill={C.accent} stroke={T.outline} strokeWidth={3} />
        <text x={w * 0.17} y={h * 0.42} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontWeight={900} fontSize={18}>
          Ngurah Rai
        </text>
        <text x={w * 0.76} y={h * 0.17} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontWeight={900} fontSize={18}>
          Benoa
        </text>
        <text x={w * 0.64} y={h * 0.92} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontWeight={900} fontSize={18}>
          Nusa Dua
        </text>
        {pinPop > 0.05 && (
          <g opacity={pinPop}>
            <circle cx={w * 0.58} cy={h * 0.50} r={pulseR * 1.4} fill="none" stroke={C.mapRoute} strokeWidth={4} opacity={0.7} />
            <circle cx={w * 0.58} cy={h * 0.50} r={14} fill={C.mapRoute} stroke={C.text} strokeWidth={4} />
            <rect x={w * 0.38} y={h * 0.57} width={w * 0.42} height={36} rx={9} fill={C.panel} stroke={C.accent} strokeWidth={3} />
            <text x={w * 0.59} y={h * 0.57 + 25} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={20}>
              TELUK BENOA
            </text>
          </g>
        )}
        {datePop > 0.05 && (
          <g opacity={datePop}>
            <rect x={24} y={24} width={215} height={58} rx={10} fill={C.panel} stroke={C.accent} strokeWidth={3} />
            <text x={131} y={49} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={20}>
              23 SEPT 2013
            </text>
            <text x={131} y={71} textAnchor="middle" fill={C.text} fontFamily={T.fontBody} fontWeight={700} fontSize={15}>
              Provinsi Bali · 12,7 km
            </text>
          </g>
        )}
      </g>
    ),
    1,
    540,
  );
  if (mapNode) nodes.push(mapNode);

  return { ground, nodes };
}

/** Set B (S04a): Coastal stilt-house analogy stage (wood stilt house over freely flowing tidal water). */
export function buildStiltAnalogyWorld(cs: CamSpace, env: Env, frame: number) {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  pushCoastalSky(ground, cs, frame, "analytical", v(0.2, 0.7, 0.5));

  const backW = texturedQuadNode(cs, [v(-6, 0, 3.2), v(6, 0, 3.2), v(6, 5.2, 3.2), v(-6, 5.2, 3.2)], C.panelNight, ["plaster"], "stilt-wall", 41, 1.4);
  if (backW) nodes.push(backW);
  pushTexturedGround(ground, cs, rectY(-6, 6, -5, 3.5, 0), C.seaBed, ["sand", "patches"], "stilt-floor", 42, 0);
  const mat = texturedQuadNode(cs, rectY(-2.4, 2.4, -2.1, -1.35, 0.02), C.clothBlue, ["fabric"], "stilt-cloth", 43, 1.2);
  if (mat) nodes.push(mat);

  const water = flat(cs, rectY(-2.6, 2.6, -1.3, 1.6, 0.24), C.seaLight, "stilt-water", 1.2, 0.72);
  if (water) ground.push(water);

  const flowShift = (frame * 0.045) % 1.4;
  for (let i = 0; i < 4; i++) {
    const z = -0.8 + i * 0.52;
    const x0 = -2.0 + flowShift;
    pushFlowArrow(nodes, cs, v(x0, 0.34, z), v(x0 + 1.45, 0.34, z), C.coatingCyan, `stilt-flow-${i}`, 6.5, 0.9);
  }

  for (const sx of [-1.05, -0.35, 0.35, 1.05]) {
    for (const sz of [-0.65, 0.65]) {
      const stilt = cylinder(cs, env, v(sx, 0, sz), 0.08, 0.0, 0.96, C.woodDark, `stilt-${sx}-${sz}`, { seg: 8 });
      if (stilt) nodes.push(stilt);
    }
  }
  nodes.push(
    box(cs, { x0: -1.35, x1: 1.35, y0: 0.92, y1: 1.08, z0: -0.9, z1: 0.9, color: C.woodDesk, tex: true }, "stilt-deck", env),
    box(cs, { x0: -1.12, x1: 1.12, y0: 1.08, y1: 1.88, z0: -0.74, z1: 0.74, color: C.stiltWood, tex: true }, "stilt-body", env),
    box(cs, { x0: -0.24, x1: 0.24, y0: 1.08, y1: 1.66, z0: -0.76, z1: -0.72, color: C.woodDark }, "stilt-door", env),
  );
  const rFront = flatNode(cs, [v(-1.45, 1.86, -0.95), v(1.45, 1.86, -0.95), v(1.22, 2.42, 0), v(-1.22, 2.42, 0)], C.stiltRoof, "stilt-roof-f", 2.2);
  const rBack = flatNode(cs, [v(-1.45, 1.86, 0.95), v(1.45, 1.86, 0.95), v(1.22, 2.42, 0), v(-1.22, 2.42, 0)], mixHex(C.stiltRoof, C.woodDark, 0.35), "stilt-roof-b", 2.2);
  if (rFront) nodes.push(rFront);
  if (rBack) nodes.push(rBack);

  return { ground, nodes };
}

/** Set B (S04b): Under-deck forest of 13,991 concrete piles planted into Teluk Benoa with tidal flow passing freely. */
export function buildUnderdeckPilesWorld(cs: CamSpace, env: Env, frame: number) {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  pushCoastalSky(ground, cs, frame, "analytical", v(0.3, 0.5, 0.8));
  pushTelukBenoaSea(ground, cs, frame, 0.0, "analytical");

  nodes.push(
    box(cs, { x0: -9.5, x1: 11.5, y0: 4.85, y1: 5.55, z0: -12, z1: 52, color: C.concreteDark, tex: true }, "underdeck-soffit", env),
  );
  for (let z = -6; z <= 42; z += 6) {
    nodes.push(
      box(cs, { x0: -8.5, x1: 10.5, y0: 4.35, y1: 4.88, z0: z - 0.55, z1: z + 0.55, color: C.concreteMid, tex: true }, `pilecap-${z}`, env),
    );
    for (const px of [-6.0, -1.5, 3.0, 7.5]) {
      const pile = cylinder(cs, env, v(px, 0, z), 0.44, -0.2, 4.45, C.concreteLight, `upile-${px}-${z}`, { seg: 10 });
      if (pile) nodes.push(pile);
      const band = cylinder(cs, env, v(px, 0, z), 0.49, 0.0, 1.35, C.coatingCyan, `uband-${px}-${z}`, { seg: 10, glow: true });
      if (band) nodes.push({ d: band.d - 0.05, el: band.el });
    }
  }

  const drift = (frame * 0.09) % 5.5;
  for (let i = 0; i < 6; i++) {
    const z = -4 + i * 6.5;
    const x0 = -7.5 + drift;
    pushFlowArrow(nodes, cs, v(x0, 0.35, z), v(x0 + 4.8, 0.35, z), C.coatingCyan, `tide-arrow-${i}`, 7, 0.85);
  }

  return { ground, nodes };
}

/** Set B (S04c): Close-up 3D cutaway of one concrete pile showing glowing anti-corrosion coating repelling salt droplets. */
export function buildPileCutawayWorld(cs: CamSpace, env: Env, frame: number, shieldProgress: number) {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  pushCoastalSky(ground, cs, frame, "analytical", v(0.4, 0.6, 0.6));

  pushTexturedGround(ground, cs, rectY(-8, 8, -8, 8, -0.4), C.seaBed, ["sand", "patches"], "cut-seabed", 51, 0);
  const wPlane = flat(cs, rectY(-8, 8, -8, 8, 0.82), C.seaMid, "cut-water", 1.2, 0.68);
  if (wPlane) ground.push(wPlane);

  // Inner concrete spun pile core (y = -0.4..3.1)
  const core = cylinder(cs, env, v(0, 0, 0), 0.58, -0.4, 3.05, C.concreteLight, "hero-pile-core", { seg: 18 });
  if (core) nodes.push(core);

  const cap = box(cs, { x0: -1.1, x1: 1.1, y0: 2.85, y1: 3.22, z0: -1.1, z1: 1.1, color: C.concreteMid, tex: true }, "hero-pile-cap", env);
  nodes.push(cap);

  // Rising protective anti-corrosion sleeve sorted slightly IN FRONT of core (`d - 0.12`) so the glowing protective wrap is unmistakably visible!
  const shieldTop = 0.25 + Math.max(0.08, Math.min(1, shieldProgress)) * 2.15;
  const sleeve = cylinder(cs, env, v(0, 0, 0), 0.66, 0.05, shieldTop, C.coatingShield, "hero-shield-outer", { seg: 18, glow: true });
  const rim = cylinder(cs, env, v(0, 0, 0), 0.70, Math.max(0.1, shieldTop - 0.2), shieldTop + 0.04, C.coatingCyan, "hero-shield-rim", { seg: 18, glow: true });
  if (sleeve) nodes.push({ d: sleeve.d - 0.12, el: <g key="shield-wrap" opacity={0.86}>{sleeve.el}</g> });
  if (rim) nodes.push({ d: rim.d - 0.16, el: rim.el });

  // Incoming corrosive salt droplets bouncing off the glowing protective shield
  for (let i = 0; i < 8; i++) {
    const t = (frame * 0.032 + i * 0.21) % 1;
    const side = i % 2 === 0 ? -1 : 1;
    const hit = t < 0.55;
    const dist = hit ? 2.4 - (t / 0.55) * 1.55 : 0.85 + ((t - 0.55) / 0.45) * 1.25;
    const y = 0.95 + (i % 4) * 0.34 + (hit ? 0 : (t - 0.55) * 0.55);
    const z = -0.35 + ((i * 3) % 5) * 0.16;
    const p = project(cs, v(side * dist, y, z));
    if (!p) continue;
    const r = Math.max(5, (cs.cam.f * 0.09) / p.z);
    nodes.push({
      d: p.z,
      el: (
        <g key={`salt-${i}`} opacity={hit ? 0.9 : 0.65}>
          <circle cx={p.x} cy={p.y} r={r} fill={hit ? C.corrosionRust : C.coatingCyan} stroke={T.outline} strokeWidth={1.6} />
          {!hit && <circle cx={p.x} cy={p.y} r={r * 1.7} fill="none" stroke={C.coatingCyan} strokeWidth={2} opacity={0.5} />}
        </g>
      ),
    });
  }

  return { ground, nodes };
}
