import React from "react";
import { Easing, interpolate } from "remotion";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import {
  affineTo,
  box,
  cylinder,
  daySky,
  feetShadow,
  flat,
  flatNode,
  rectY,
  sprite,
  texTf,
  type Env,
  type Node,
} from "./engine";
import { figure } from "./person";
import { H, W, depthOf, faceTurn, len, norm, polyPts, v, type CamSpace, type V3 } from "./proj";
import type { PovRenderContext, PovSceneResult } from "../scenes/PovScene";

const C = T.c;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Textured world polygon pinned with texTf so storybook grain moves cleanly with the 3D camera. */
function texQuad(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric" | "grass")[],
  key: string,
  stroke = 0,
  seed = 7,
  opacity = 1,
): React.ReactNode {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const shape = (
    <polygon
      points={p}
      fill={fill}
      stroke={stroke ? T.outline : "none"}
      strokeWidth={stroke}
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
}

/** Textured flat node that depth-sorts with 3D solids. */
function texQuadNode(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric" | "grass")[],
  key: string,
  stroke = 0,
  seed = 11,
  opacity = 1,
  depthBias = 0,
): Node | null {
  const el = texQuad(cs, pts, fill, layers, key, stroke, seed, opacity);
  if (!el) return null;
  const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
  const cz = pts.reduce((s, p) => s + p.z, 0) / pts.length;
  return { d: depthOf(cs, v(cx, cy, cz)) + depthBias, el };
}

/**
 * World-pinned untextured surface (maps, gauges, signs, plaques) mapped with affineTo.
 * Scales an explicit pixel coordinate space (bw x bh) matching the physical aspect ratio of U x V
 * so typography, circles, and borders never stretch or overflow.
 */
function worldBoard(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  key: string,
  draw: (bw: number, bh: number) => React.ReactNode,
  depthBias = 0,
  bw = 320,
): Node | null {
  const tf = affineTo(cs, o, U, V);
  if (!tf) return null;
  const uLen = Math.max(0.01, len(U));
  const vLen = Math.max(0.01, len(V));
  const bh = Math.max(40, Math.round((bw * vLen) / uLen));
  const mid = v(o.x + (U.x + V.x) * 0.5, o.y + (U.y + V.y) * 0.5, o.z + (U.z + V.z) * 0.5);
  return {
    d: depthOf(cs, mid) + depthBias,
    el: (
      <g key={key} transform={tf}>
        <g transform={`scale(${(1 / bw).toFixed(6)} ${(1 / bh).toFixed(6)})`}>{draw(bw, bh)}</g>
      </g>
    ),
  };
}

/** Reusable crisp 2-line architectural plaque rendered in true aspect-ratio coordinates. */
function renderPlaque(
  bw: number,
  bh: number,
  title: string,
  subtitle: string,
  opts: { bg: string; border: string; titleColor: string; subColor: string; opacity?: number },
) {
  const titleSize = Math.min(Math.round(bh * 0.32), Math.round((bw * 0.76) / Math.max(8, title.length * 0.62)));
  const subSize = Math.min(Math.round(bh * 0.20), Math.round((bw * 0.78) / Math.max(10, subtitle.length * 0.60)));
  return (
    <g opacity={opts.opacity ?? 1}>
      <rect x={3} y={3} width={bw - 6} height={bh - 6} rx={Math.min(18, bh * 0.16)} fill={opts.bg} stroke={opts.border} strokeWidth={5} />
      <text
        x={bw / 2}
        y={bh * 0.46}
        textAnchor="middle"
        fill={opts.titleColor}
        fontFamily={T.font}
        fontSize={titleSize}
        fontWeight={900}
      >
        {title}
      </text>
      <text
        x={bw / 2}
        y={bh * 0.8}
        textAnchor="middle"
        fill={opts.subColor}
        fontFamily={T.fontBody}
        fontSize={subSize}
        fontWeight={700}
      >
        {subtitle}
      </text>
    </g>
  );
}

/** Clean low curved riverbank grass clump (no tall vertical stem). */
function LowGrassClump({ color, highlight }: { color: string; highlight: string }) {
  return (
    <g>
      <path d="M-44,0 Q-40,-34 -56,-56 Q-26,-38 -20,0 Z" fill={color} stroke={T.outline} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-22,0 Q-16,-48 -24,-74 Q-4,-42 0,0 Z" fill={highlight} stroke={T.outline} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-4,0 Q6,-52 16,-72 Q18,-36 14,0 Z" fill={color} stroke={T.outline} strokeWidth={3} strokeLinejoin="round" />
      <path d="M12,0 Q26,-36 48,-54 Q34,-26 32,0 Z" fill={highlight} stroke={T.outline} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
}

/** European river cargo barge (Binnenschiff) with hull, wheelhouse, and colored containers. */
function addCargoBarge(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  cx: number,
  waterY: number,
  cz: number,
  lenX: number,
  widZ: number,
  key: string,
  tiltDeg = 0,
  depthBias = 0,
) {
  const halfX = lenX * 0.5;
  const halfZ = widZ * 0.5;
  const rad = (tiltDeg * Math.PI) / 180;
  const cosR = Math.cos(rad);
  const sinR = Math.sin(rad);
  const xf =
    Math.abs(tiltDeg) > 0.05
      ? (p: V3) => {
          const dy = p.y - waterY;
          const dz = p.z - cz;
          return v(p.x, waterY + dy * cosR - dz * sinR, cz + dy * sinR + dz * cosR);
        }
      : undefined;

  const pushBox = (spec: Parameters<typeof box>[1], k: string) => {
    const n = box(cs, spec, k, env);
    nodes.push({ ...n, d: n.d + depthBias });
  };

  pushBox(
    { x0: cx - halfX, x1: cx + halfX, y0: waterY - 0.5, y1: waterY + 0.55, z0: cz - halfZ, z1: cz + halfZ, color: C.hullRed, xf },
    `${key}-hull-low`,
  );
  pushBox(
    {
      x0: cx - halfX * 0.96,
      x1: cx + halfX * 0.96,
      y0: waterY + 0.55,
      y1: waterY + 1.4,
      z0: cz - halfZ * 0.96,
      z1: cz + halfZ * 0.96,
      color: C.hullNavy,
      xf,
    },
    `${key}-hull-top`,
  );
  pushBox(
    {
      x0: cx + halfX * 0.85,
      x1: cx + halfX * 1.12,
      y0: waterY - 0.15,
      y1: waterY + 1.2,
      z0: cz - halfZ * 0.68,
      z1: cz + halfZ * 0.68,
      color: C.hullNavy,
      xf,
    },
    `${key}-bow`,
  );
  pushBox(
    {
      x0: cx - halfX * 0.88,
      x1: cx - halfX * 0.54,
      y0: waterY + 1.4,
      y1: waterY + 3.2,
      z0: cz - halfZ * 0.72,
      z1: cz + halfZ * 0.72,
      color: C.cabinWhite,
      win: { rows: 1, cols: 3, color: C.waterCanalSurface },
      xf,
    },
    `${key}-cabin`,
  );

  const colors = [C.cargoOrange, C.cargoBlue, C.cargoGreen, C.cargoOrange];
  const slotW = (lenX * 0.62) / 4;
  for (let i = 0; i < 4; i++) {
    const x0 = cx - halfX * 0.42 + i * slotW + 0.12;
    const x1 = x0 + slotW - 0.22;
    const h = i % 2 === 0 ? 1.55 : 1.25;
    pushBox(
      {
        x0,
        x1,
        y0: waterY + 1.4,
        y1: waterY + 1.4 + h,
        z0: cz - halfZ * 0.74,
        z1: cz + halfZ * 0.74,
        color: colors[i],
        xf,
      },
      `${key}-cont-${i}`,
    );
  }
}

/** Smaller lower-river boat sailing on the River Elbe below the bridge. */
function addLowerBoat(nodes: Node[], cs: CamSpace, env: Env, cx: number, cz: number, key: string) {
  nodes.push(
    box(
      cs,
      { x0: cx - 3.2, x1: cx + 3.2, y0: -0.2, y1: 0.65, z0: cz - 1.1, z1: cz + 1.1, color: C.deckCream },
      `${key}-hull`,
      env,
    ),
  );
  nodes.push(
    box(
      cs,
      {
        x0: cx - 1.8,
        x1: cx + 0.6,
        y0: 0.65,
        y1: 1.7,
        z0: cz - 0.85,
        z1: cz + 0.85,
        color: C.cabinWhite,
        win: { rows: 1, cols: 2, color: C.waterElbeMid },
      },
      `${key}-cab`,
      env,
    ),
  );
}

/** Reusable River Elbe valley + Magdeburg Water Bridge 3D set (Set A). */
function buildElbeBridgeBase(
  cs: CamSpace,
  env: Env,
  absFrame: number,
  opts: {
    skyMode: "day" | "overcast" | "gold" | "aha";
    shallow?: boolean;
    showBridge?: boolean;
    bridgeShipX?: number;
    lowerBoatX?: number;
    showWalkwayProps?: boolean;
  },
) {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  if (opts.skyMode === "day") {
    ground.push(...daySky(cs, absFrame, env.light, "elbe-day-sky"));
  } else if (opts.skyMode === "gold") {
    ground.push(
      <g key="elbe-gold-sky">
        <defs>
          <linearGradient id="elbe-gold-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.goldSkyTop} />
            <stop offset="0.58" stopColor={C.goldSkyLow} />
            <stop offset="1" stopColor={C.sunLight} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#elbe-gold-grad)" />
      </g>,
    );
  } else if (opts.skyMode === "overcast") {
    ground.push(<rect key="ov-sky" width={W} height={H} fill="url(#elbe-overcast-sky)" />);
  } else {
    ground.push(<rect key="aha-sky" width={W} height={H} fill="url(#elbe-aha-sky)" />);
  }

  // Far green Saxony-Anhalt floodplain meadow (beyond river)
  ground.push(
    texQuad(
      cs,
      rectY(-70, 70, 28, 95, 0.55),
      opts.skyMode === "gold" ? mixHex(C.bankGrass, C.accent, 0.22) : C.bankGrass,
      ["grass"],
      "far-meadow",
      0,
      3,
    ),
  );

  // River Elbe water plane
  const riverCol = opts.shallow
    ? C.waterElbeShallow
    : opts.skyMode === "gold"
      ? mixHex(C.waterElbeMid, C.accent, 0.28)
      : C.waterElbeMid;
  ground.push(flat(cs, rectY(-70, 70, -8, 28, 0.0), riverCol, "elbe-river"));

  // Animated water ripples on River Elbe
  for (let i = 0; i < 8; i++) {
    const rx = -32 + ((i * 9.5 + absFrame * 0.09) % 64);
    const rz = -3 + (i % 4) * 7.2;
    const rippleCol = opts.skyMode === "gold" ? C.sunLight : C.waterHighlight;
    ground.push(flat(cs, rectY(rx, rx + 5.2, rz, rz + 0.38, 0.04), rippleCol, `elbe-rip-${i}`, 0, 0.42));
  }

  // Exposed sandbars when shallow (S03a)
  if (opts.shallow) {
    const bars: [number, number, number, number][] = [
      [-14, 2, -4, 4],
      [6, 22, 6, 15],
      [-20, -4, 14, 22],
    ];
    bars.forEach(([x0, x1, z0, z1], bi) => {
      ground.push(texQuad(cs, rectY(x0, x1, z0, z1, 0.12), C.sandbarMud, ["sand", "patches"], `sandbar-${bi}`, 1.4, 21 + bi));
    });
  }

  // Near grassy bank + stone river promenade
  ground.push(texQuad(cs, rectY(-65, 65, -45, -8, 0.58), C.bankGrass, ["grass"], "near-bank-grass", 0, 9));
  ground.push(
    texQuad(cs, rectY(-50, 50, -34, -10.5, 0.62), C.walkwayPaving, ["patches", "sand"], "near-river-path", 1.5, 13),
  );

  // Foreground wooden bench, harbor cloth pennant & low grass clumps along near riverbank
  if (opts.showWalkwayProps) {
    nodes.push(
      box(cs, { x0: -6.8, x1: -4.8, y0: 0.62, y1: 1.12, z0: -16.8, z1: -15.9, color: C.woodDesk, tex: true }, "bank-bench", env),
    );
    const benchTop = texQuadNode(
      cs,
      rectY(-6.8, -4.8, -16.8, -15.9, 1.13),
      C.woodDesk,
      ["wood"],
      "bank-bench-wood",
      1.5,
      19,
      1,
      -0.05,
    );
    if (benchTop) nodes.push(benchTop);

    // Harbor flagpole + cloth pennant (fabric!) — null-safe when behind camera!
    const pole = cylinder(cs, env, v(-1.2, 0.62, -13.6), 0.08, 0.62, 3.2, C.steelRailing, "pennant-pole");
    if (pole) nodes.push(pole);
    const sway = Math.sin(absFrame * 0.12) * 0.14;
    const penPts = [
      v(-1.15, 3.15, -13.6),
      v(0.15 + sway, 2.95, -13.4),
      v(0.0 + sway, 2.3, -13.4),
      v(-1.15, 2.4, -13.6),
    ];
    const penNode = texQuadNode(cs, penPts, C.clothAccent, ["fabric"], "harbor-pennant", 2, 27);
    if (penNode) nodes.push(penNode);

    // Clean low curved grass clumps along river grass border (z = -9.2, behind the stone path!)
    const tufts: [number, number][] = [
      [-9.0, -9.2],
      [-5.2, -8.8],
      [-0.8, -9.0],
      [3.8, -9.1],
      [8.4, -8.9],
    ];
    tufts.forEach(([tx, tz], ti) => {
      const sp = sprite(
        cs,
        v(tx, 0.58, tz),
        0.58,
        74,
        `bank-tuft-${ti}`,
        <LowGrassClump color={C.bankGrassDark} highlight={C.bankGrass} />,
      );
      if (sp) nodes.push(sp);
    });
  }

  // Concrete piers & 918m steel water trough crossing River Elbe
  if (opts.showBridge !== false) {
    const pierXs = [-24, -10, 4, 18, 32];
    pierXs.forEach((px, pi) => {
      nodes.push(
        box(
          cs,
          { x0: px - 1.5, x1: px + 1.5, y0: -0.2, y1: 6.5, z0: 10.5, z1: 15.5, color: C.concretePierLight, tex: true },
          `pier-${pi}`,
          env,
        ),
      );
      nodes.push(
        box(
          cs,
          { x0: px - 2.1, x1: px + 2.1, y0: 6.1, y1: 6.8, z0: 9.8, z1: 16.2, color: C.concretePierMid, tex: true },
          `pier-cap-${pi}`,
          env,
        ),
      );
    });

    // Steel water trough segmented so painter's algorithm sorts cleanly with ships!
    const segs: [number, number][] = [
      [-48, -16],
      [-16, 16],
      [16, 48],
    ];
    segs.forEach(([sx0, sx1], si) => {
      nodes.push(
        box(
          cs,
          { x0: sx0, x1: sx1, y0: 6.8, y1: 7.7, z0: 8.6, z1: 17.4, color: C.steelTroughDark, tex: true },
          `trough-floor-${si}`,
          env,
        ),
      );
      nodes.push(
        box(
          cs,
          { x0: sx0, x1: sx1, y0: 7.7, y1: 10.8, z0: 8.6, z1: 9.5, color: C.steelTroughMid, tex: true },
          `trough-wall-near-${si}`,
          env,
        ),
      );
      nodes.push(
        box(
          cs,
          { x0: sx0, x1: sx1, y0: 7.7, y1: 10.8, z0: 16.5, z1: 17.4, color: C.steelTroughLight, tex: true },
          `trough-wall-far-${si}`,
          env,
        ),
      );
    });

    // Pedestrian walkway deck cantilevered along near side (y = 8.4, z = 6.6..8.6)
    const walkDeck = texQuadNode(
      cs,
      rectY(-48, 48, 6.6, 8.6, 8.4),
      C.walkwayPaving,
      ["patches", "sand"],
      "bridge-walkway-deck",
      1.6,
      33,
    );
    if (walkDeck) nodes.push(walkDeck);
    nodes.push(
      box(
        cs,
        { x0: -48, x1: 48, y0: 9.35, y1: 9.55, z0: 6.62, z1: 6.82, color: C.steelRailing },
        "walkway-rail-top",
        env,
      ),
    );
    const canalCol = opts.skyMode === "gold" ? mixHex(C.waterCanalSurface, C.accent, 0.25) : C.waterCanalSurface;
    const waterTop = flatNode(cs, rectY(-48, 48, 9.5, 16.5, 10.5), canalCol, "trough-water-top", 0, 0.96);
    if (waterTop) nodes.push(waterTop);

    // Upper cargo barge gliding on the elevated water bridge (sits visibly above canal water)
    if (opts.bridgeShipX !== undefined) {
      addCargoBarge(nodes, cs, env, opts.bridgeShipX, 10.5, 13.0, 17.5, 4.4, "bridge-barge");
    }
  }

  if (opts.lowerBoatX !== undefined) {
    addLowerBoat(nodes, cs, env, opts.lowerBoatX, 3.0, "elbe-boat");
  }

  return { ground, nodes };
}

/** Shared office / Archimedes lab room backdrop (Set B). */
function buildLabRoomBase(cs: CamSpace, env: Env, mode: "day" | "aha") {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  ground.push(<rect key="lab-bg" width={W} height={H} fill={mode === "day" ? C.skyLow : C.nightSkyTop} />);
  ground.push(
    texQuad(
      cs,
      rectY(-4, 10, -6, 6, 0),
      mode === "day" ? C.walkwayPaving : mixHex(C.panelNight, C.concretePierDark, 0.4),
      ["patches"],
      "lab-floor",
      0,
      41,
    ),
  );
  ground.push(
    texQuad(
      cs,
      [v(-4, 0, 2.6), v(10, 0, 2.6), v(10, 5.2, 2.6), v(-4, 5.2, 2.6)],
      mode === "day" ? C.mapPaper : mixHex(C.nightSkyTop, C.nightSkyLow, 0.35),
      ["plaster"],
      "lab-back-wall",
      0,
      43,
    ),
  );
  ground.push(
    texQuad(
      cs,
      [v(6.2, 0, -6), v(6.2, 0, 2.6), v(6.2, 5.2, 2.6), v(6.2, 5.2, -6)],
      mode === "day" ? mixHex(C.mapPaper, C.concretePierLight, 0.25) : C.nightSkyTop,
      ["plaster"],
      "lab-right-wall",
      0,
      45,
    ),
  );

  if (mode === "day") {
    ground.push(
      flat(cs, [v(1.6, 1.45, 2.55), v(4.9, 1.45, 2.55), v(4.9, 3.35, 2.55), v(1.6, 3.35, 2.55)], C.skyTop, "lab-win", 3),
    );
  }

  // Wooden work table (give top a slight positive depthBias so props on top ALWAYS sort in front!)
  const legs: [number, number][] = [
    [1.95, -1.05],
    [4.0, -1.05],
    [1.95, 0.35],
    [4.0, 0.35],
  ];
  legs.forEach(([lx, lz], li) => {
    const leg = box(cs, { x0: lx - 0.06, x1: lx + 0.06, y0: 0, y1: 0.7, z0: lz - 0.06, z1: lz + 0.06, color: C.woodDark }, `leg-${li}`, env);
    nodes.push({ ...leg, d: leg.d + 0.6 });
  });
  const deskBox = box(
    cs,
    { x0: 1.85, x1: 4.15, y0: 0.7, y1: 0.78, z0: -1.15, z1: 0.45, color: C.woodDesk, tex: true },
    "desk-top-box",
    env,
  );
  nodes.push({ ...deskBox, d: deskBox.d + 0.5 });

  const deskWood = texQuadNode(cs, rectY(1.85, 4.15, -1.15, 0.45, 0.785), C.woodDesk, ["wood"], "desk-top-wood", 1.8, 49, 1, 0.45);
  if (deskWood) nodes.push(deskWood);

  const cloth = texQuadNode(
    cs,
    rectY(1.9, 4.1, -1.14, -0.92, 0.79),
    C.clothAccent,
    ["fabric"],
    "desk-cloth-runner",
    1.2,
    53,
    1,
    0.35,
  );
  if (cloth) nodes.push(cloth);

  return { ground, nodes };
}

// ============================================================================
// SCENE 01 — HOOK: KAPAL KARGO DI ATAS SUNGAI ELBE + INDIKATOR BEBAN TETAP
// ============================================================================
export function buildS01World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;

  if (shotId === "S01a") {
    const env: Env = { mode: "sun", light: norm(v(0.55, 0.75, -0.35)), warm: C.sunLight };
    const shipX = interpolate(shotLocalFrame, [0, 120], [-8.5, 7.5], { extrapolateRight: "clamp" });
    const boatX = interpolate(shotLocalFrame, [0, 120], [-10.0, 3.5], { extrapolateRight: "clamp" });
    const { ground, nodes } = buildElbeBridgeBase(cs, env, absFrame, {
      skyMode: "day",
      showBridge: true,
      bridgeShipX: shipX,
      lowerBoatX: boatX,
      showWalkwayProps: true,
    });

    const turnP = clamp01(shotLocalFrame / 32);
    const prevP = clamp01((shotLocalFrame - 1) / 32);
    const faceNow = faceTurn({ x: 0.4, z: 0.9 }, { x: 0.2, z: 0.98 }, turnP);
    const faceWas = faceTurn({ x: 0.4, z: 0.9 }, { x: 0.2, z: 0.98 }, prevP);
    const pedPos = v(-3.6, 0.62, -15.4);
    ground.push(feetShadow(cs, env, pedPos, "s01-ped-sh"));
    const ped = figure(
      cs,
      pedPos,
      faceNow,
      { kind: "kamu", tilt: -10, handR: { x: 112, y: -498 }, fingerR: 1 },
      "s01-ped",
      undefined,
      1,
      shotLocalFrame > 0 ? faceWas : undefined,
    );
    if (ped) nodes.push(ped);

    // Bridge fascia sign cleanly below walkway railing (zero railing overlap!)
    const sign = worldBoard(
      cs,
      v(-4.2, 8.35, 6.5),
      v(10.5, 0, 0),
      v(0, -2.5, 0),
      "s01a-sign",
      (bw, bh) =>
        renderPlaque(bw, bh, "SUNGAI ELBE · JERMAN", "JEMBATAN AIR 918 M", {
          bg: C.panel,
          border: C.accent,
          titleColor: C.accent,
          subColor: C.text,
        }),
      -1.8,
    );
    if (sign) nodes.push(sign);

    return { ground, nodes, background: "url(#pov-sky)" };
  }

  // S01b: Close-up 3/4 on concrete pier & crisp glowing green "BEBAN PILAR / TETAP SAMA" indicator
  const env: Env = { mode: "room", light: norm(v(0.4, 0.8, -0.4)), warm: C.waterHighlight, warmAmt: 0.08 };
  const ground: React.ReactNode[] = [
    <rect key="s01b-bg" width={W} height={H} fill="url(#elbe-aha-sky)" />,
    flat(cs, rectY(-30, 30, -15, 25, 0), C.waterElbeDeep, "s01b-water"),
  ];
  const nodes: Node[] = [];

  nodes.push(
    box(cs, { x0: -1.6, x1: 1.6, y0: 0, y1: 6.2, z0: -1.1, z1: 2.3, color: C.concretePierLight, tex: true }, "s01b-pier", env),
  );
  nodes.push(
    box(cs, { x0: -2.2, x1: 2.2, y0: 5.9, y1: 6.65, z0: -1.6, z1: 2.8, color: C.concretePierMid, tex: true }, "s01b-cap", env),
  );
  // Compact trough stub (no near-plane clipping!)
  nodes.push(
    box(cs, { x0: -7.5, x1: 7.5, y0: 6.65, y1: 9.2, z0: -1.6, z1: 3.2, color: C.steelTroughMid, tex: true }, "s01b-trough", env),
  );
  const passX = interpolate(shotLocalFrame, [0, 105], [-3.8, 3.2], { extrapolateRight: "clamp" });
  addCargoBarge(nodes, cs, env, passX, 9.25, 0.8, 8.2, 2.4, "s01b-barge");

  // Crisp 320x190 aspect-matched meter panel on front pier face
  const pulse = 0.85 + 0.15 * Math.sin(shotLocalFrame * 0.22);
  const meterPanel = worldBoard(
    cs,
    v(-1.4, 5.7, -1.65),
    v(2.8, 0, 0),
    v(0, -1.65, 0),
    "s01b-meter",
    (bw, bh) => (
      <g>
        <rect x={4} y={4} width={bw - 8} height={bh - 8} rx={16} fill={C.panelNight} stroke={C.meterGreen} strokeWidth={6} />
        <text x={bw / 2} y={48} textAnchor="middle" fill={C.textSecondary} fontFamily={T.fontBody} fontSize={26} fontWeight={700}>
          BEBAN PILAR
        </text>
        <rect x={28} y={66} width={bw - 56} height={34} rx={10} fill={C.steelTroughDark} />
        <rect x={34} y={72} width={(bw - 68) * 0.68} height={22} rx={7} fill={C.meterGreen} opacity={pulse} />
        <text x={bw / 2} y={148} textAnchor="middle" fill={C.meterGreen} fontFamily={T.font} fontSize={38} fontWeight={900}>
          TETAP SAMA
        </text>
      </g>
    ),
    -1.2,
  );
  if (meterPanel) nodes.push(meterPanel);

  return {
    ground,
    nodes,
    background: C.nightSkyTop,
    defs: (
      <linearGradient id="elbe-aha-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={C.nightSkyTop} />
        <stop offset="1" stopColor={C.nightSkyLow} />
      </linearGradient>
    ),
  };
}

// ============================================================================
// SCENE 02 — SKALA & GEOGRAFI: PETA MAGDEBURG 2003 + BENTANG 918 M × 4,25 M
// ============================================================================
export function buildS02World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;

  if (shotId === "S02a") {
    const env: Env = { mode: "room", light: norm(v(-0.4, 0.9, -0.3)), warm: C.sunLight, warmAmt: 0.12 };
    const { ground, nodes } = buildLabRoomBase(cs, env, "day");

    // Flat Germany Canal Map ON TOP of wooden desk (depthBias = -1.6 so it ALWAYS sits cleanly above desk!)
    const pinPulse = 1 + 0.2 * Math.sin(shotLocalFrame * 0.24);
    const mapPop = clamp01(shotLocalFrame / 16);
    const mapBoard = worldBoard(
      cs,
      v(2.05, 0.80, 0.26),
      v(1.9, 0, 0),
      v(0, 0, -1.12),
      "s02a-map",
      (bw, bh) => (
        <g>
          <rect x={2} y={2} width={bw - 4} height={bh - 4} rx={8} fill={C.mapPaper} stroke={T.outline} strokeWidth={4} />
          {/* Germany silhouette */}
          <path
            d={`M${bw * 0.34},${bh * 0.10} L${bw * 0.64},${bh * 0.12} L${bw * 0.76},${bh * 0.28} L${bw * 0.73},${bh * 0.54} L${bw * 0.80},${bh * 0.74} L${bw * 0.65},${bh * 0.90} L${bw * 0.33},${bh * 0.88} L${bw * 0.22},${bh * 0.68} L${bw * 0.26},${bh * 0.40} Z`}
            fill={C.mapLand}
            stroke={T.outline}
            strokeWidth={3}
          />
          {/* River Elbe */}
          <path
            d={`M${bw * 0.39},${bh * 0.14} Q${bw * 0.52},${bh * 0.36} ${bw * 0.56},${bh * 0.50} T${bw * 0.73},${bh * 0.78}`}
            fill="none"
            stroke={C.mapRiver}
            strokeWidth={9}
            strokeLinecap="round"
          />
          {/* Mittelland & Elbe-Havel Canals */}
          <path
            d={`M${bw * 0.22},${bh * 0.46} L${bw * 0.54},${bh * 0.44} L${bw * 0.78},${bh * 0.40}`}
            fill="none"
            stroke={C.mapCanal}
            strokeWidth={7}
            strokeDasharray="12 5"
          />
          {/* Pulsing pin at Magdeburg */}
          <circle cx={bw * 0.54} cy={bh * 0.44} r={18 * pinPulse} fill={C.accent} opacity={0.38} />
          <circle cx={bw * 0.54} cy={bh * 0.44} r={9} fill={C.mapDetourRed} stroke={C.text} strokeWidth={3} />
          {/* Crisp labels — shifted right so 100% inside safe-area margin */}
          <rect x={44} y={10} width={182} height={32} rx={7} fill={C.panel} opacity={mapPop} />
          <text x={135} y={32} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontSize={16} fontWeight={900}>
            MAGDEBURG, JERMAN
          </text>
          <text x={bw * 0.23} y={bh * 0.60} fill={C.panel} fontFamily={T.fontBody} fontSize={13} fontWeight={800}>
            Mittelland
          </text>
          <text x={bw * 0.62} y={bh * 0.33} fill={C.panel} fontFamily={T.fontBody} fontSize={13} fontWeight={800}>
            Elbe-Havel
          </text>
          <text x={bw * 0.58} y={bh * 0.69} fill={C.mapRiver} fontFamily={T.fontBody} fontSize={13} fontWeight={800}>
            Sungai Elbe
          </text>
        </g>
      ),
      -1.6,
    );
    if (mapBoard) nodes.push(mapBoard);

    // Standing plaque "DIBUKA RESMI / 2003" cleanly above back edge of map
    nodes.push(
      box(cs, { x0: 2.38, x1: 3.62, y0: 0.80, y1: 1.38, z0: 0.28, z1: 0.37, color: C.panel }, "s02a-plaque-box", env),
    );
    const plaque = worldBoard(
      cs,
      v(2.41, 1.35, 0.27),
      v(1.18, 0, 0),
      v(0, -0.52, 0),
      "s02a-plaque",
      (bw, bh) =>
        renderPlaque(bw, bh, "DIBUKA 2003", "KANAL MITTELLAND · ELBE", {
          bg: C.panel,
          border: C.accent,
          titleColor: C.accent,
          subColor: C.text,
        }),
      -1.8,
    );
    if (plaque) nodes.push(plaque);

    return { ground, nodes, background: C.skyLow };
  }

  // S02b: Wide elevated 3/4 view along 918m steel trough + pedestrian scale + crisp dimension banner
  const env: Env = { mode: "sun", light: norm(v(0.5, 0.75, -0.4)), warm: C.sunLight };
  const shipX = interpolate(shotLocalFrame, [0, 145], [-6.0, 9.0], { extrapolateRight: "clamp" });
  const { ground, nodes } = buildElbeBridgeBase(cs, env, absFrame, {
    skyMode: "day",
    showBridge: true,
    bridgeShipX: shipX,
    lowerBoatX: -4.0,
    showWalkwayProps: true,
  });

  const pedPos = v(-3.5, 8.4, 7.6);
  const ped = figure(cs, pedPos, { x: 0.4, z: 0.9 }, { kind: "kamu", tilt: -6 }, "s02b-ped");
  if (ped) nodes.push(ped);

  const scalePop = interpolate(shotLocalFrame, [6, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const dimBoard = worldBoard(
    cs,
    v(-10.5, 18.0, 9.2),
    v(19.0, 0, 0),
    v(0, -5.2, 0),
    "s02b-dim-board",
    (bw, bh) =>
      renderPlaque(bw, bh, "PANJANG 918 METER", "AIR 4,25 M · LEBAR 34 M", {
        bg: C.panel,
        border: C.accent,
        titleColor: C.accent,
        subColor: C.text,
        opacity: scalePop,
      }),
    -1.2,
  );
  if (dimBoard) nodes.push(dimBoard);

  return { ground, nodes, background: "url(#pov-sky)" };
}

// ============================================================================
// SCENE 03 — ANCAMAN: SUNGAI ELBE SURUT (MEMUTAR 12 KM) + BEBAN PILAR (? TON)
// ============================================================================
export function buildS03World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;

  const defs = (
    <linearGradient id="elbe-overcast-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.stormSkyTop} />
      <stop offset="1" stopColor={C.stormSkyLow} />
    </linearGradient>
  );

  if (shotId === "S03a") {
    const env: Env = { mode: "sun", light: norm(v(-0.4, 0.7, -0.5)), warm: C.stormSkyLow };
    const { ground, nodes } = buildElbeBridgeBase(cs, env, absFrame, {
      skyMode: "overcast",
      shallow: true,
      showBridge: false,
      showWalkwayProps: true,
    });

    addCargoBarge(nodes, cs, env, 1.5, 0.25, 6.5, 13.5, 3.6, "s03a-stalled-barge", 5.5);

    const signPop = clamp01(shotLocalFrame / 18);
    const detourBoard = worldBoard(
      cs,
      v(-5.5, 8.2, 5.2),
      v(12.2, 0, 0),
      v(0, -3.6, 0),
      "s03a-detour-board",
      (bw, bh) =>
        renderPlaque(bw, bh, "MEMUTAR 12 KM", "SUNGAI ELBE SURUT", {
          bg: C.panelNight,
          border: C.forceDownRed,
          titleColor: C.forceDownRed,
          subColor: C.text,
          opacity: signPop,
        }),
      -1.2,
    );
    if (detourBoard) nodes.push(detourBoard);

    return { ground, nodes, background: "url(#elbe-overcast-sky)", defs };
  }

  // S03b: Low dramatic angle under concrete pier looking up at heavy ship + pulsing red "? TON" arrows
  const env: Env = { mode: "sun", light: norm(v(0.3, 0.7, -0.6)), warm: C.stormSkyLow };
  const ground: React.ReactNode[] = [
    <rect key="s03b-sky" width={W} height={H} fill="url(#elbe-overcast-sky)" />,
    flat(cs, rectY(-40, 40, -18, 30, 0), C.waterElbeDeep, "s03b-river"),
    texQuad(cs, rectY(-30, 30, -24, -4, 0.55), C.walkwayPaving, ["patches", "sand"], "s03b-bank", 0, 61),
  ];
  const nodes: Node[] = [];

  nodes.push(
    box(cs, { x0: -2.6, x1: 0.4, y0: 0, y1: 6.2, z0: 2.2, z1: 6.2, color: C.concretePierLight, tex: true }, "s03b-pier", env),
  );
  nodes.push(
    box(cs, { x0: -3.2, x1: 1.0, y0: 5.9, y1: 6.7, z0: 1.6, z1: 6.8, color: C.concretePierMid, tex: true }, "s03b-cap", env),
  );
  // Segmented trough + barge cleanly above trough top (zero overlap!)
  const troughSegs: [number, number][] = [
    [-24, -8],
    [-8, 8],
    [8, 22],
  ];
  troughSegs.forEach(([sx0, sx1], si) => {
    nodes.push(
      box(
        cs,
        { x0: sx0, x1: sx1, y0: 6.7, y1: 9.8, z0: 1.6, z1: 7.2, color: C.steelTroughDark, tex: true },
        `s03b-trough-${si}`,
        env,
      ),
    );
  });
  addCargoBarge(nodes, cs, env, -1.8, 9.95, 4.6, 13.0, 3.4, "s03b-barge", 0, 3.2);

  const arrowBob = Math.sin(shotLocalFrame * 0.28) * 0.18;
  const loadBoard = worldBoard(
    cs,
    v(-4.2, 6.2 + arrowBob, 1.4),
    v(6.0, 0, 0),
    v(0, -3.4, 0),
    "s03b-load-board",
    (bw, bh) => (
      <g>
        <rect x={4} y={4} width={bw - 8} height={bh - 8} rx={16} fill={C.panelNight} stroke={C.forceDownRed} strokeWidth={6} />
        {[0.25, 0.5, 0.75].map((rx, ai) => {
          const ax = bw * rx;
          return (
            <path
              key={ai}
              d={`M${ax - 10},20 L${ax + 10},20 L${ax + 10},60 L${ax + 22},60 L${ax},84 L${ax - 22},60 L${ax - 10},60 Z`}
              fill={C.forceDownRed}
            />
          );
        })}
        <text x={bw / 2} y={132} textAnchor="middle" fill={C.forceDownRed} fontFamily={T.font} fontSize={38} fontWeight={900}>
          BEBAN +? TON
        </text>
        <text x={bw / 2} y={162} textAnchor="middle" fill={C.text} fontFamily={T.fontBody} fontSize={21} fontWeight={700}>
          PILAR MENAHAN KAPAL?
        </text>
      </g>
    ),
    -1.2,
  );
  if (loadBoard) nodes.push(loadBoard);

  return { ground, nodes, background: "url(#elbe-overcast-sky)", defs };
}

// ============================================================================
// SCENE 04 — RAHASIA: BASKOM TIMBANGAN + PENAMPANG PALUNG 4,25 M + BEBAN KONSTAN
// ============================================================================
export function buildS04World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;

  const defs = (
    <linearGradient id="elbe-aha-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.nightSkyTop} />
      <stop offset="1" stopColor={C.nightSkyLow} />
    </linearGradient>
  );

  if (shotId === "S04a" || shotId === "S04b") {
    const env: Env = { mode: "room", light: norm(v(-0.3, 0.9, -0.35)), warm: C.waterHighlight, warmAmt: 0.1 };
    const { ground, nodes } = buildLabRoomBase(cs, env, "aha");

    nodes.push(
      box(cs, { x0: 2.66, x1: 3.34, y0: 0.78, y1: 0.99, z0: -0.68, z1: -0.12, color: C.scaleBody }, "s04-scale-body", env),
    );
    nodes.push(
      box(cs, { x0: 3.38, x1: 3.9, y0: 0.78, y1: 0.86, z0: -0.68, z1: -0.12, color: C.trayCatch }, "s04-catch-tray", env),
    );

    const basin = cylinder(cs, env, v(3.0, 0.99, -0.4), 0.30, 0.99, 1.25, C.basinBlue, "s04-basin", {
      top: C.waterCanalSurface,
      seg: 18,
    });
    if (basin) nodes.push(basin);

    const dropP = shotId === "S04a" ? clamp01(shotLocalFrame / 55) : 1;
    const boatY = interpolate(dropP, [0, 1], [1.46, 1.23], { easing: Easing.out(Easing.cubic) });
    const boatBob = shotId === "S04b" ? Math.sin(shotLocalFrame * 0.18) * 0.012 : 0;
    nodes.push(
      box(
        cs,
        {
          x0: 2.86,
          x1: 3.14,
          y0: boatY + boatBob,
          y1: boatY + 0.1 + boatBob,
          z0: -0.49,
          z1: -0.31,
          color: C.toyBoatWood,
        },
        "s04-toy-boat",
        env,
      ),
    );
    nodes.push(
      box(
        cs,
        {
          x0: 2.93,
          x1: 3.06,
          y0: boatY + 0.1 + boatBob,
          y1: boatY + 0.18 + boatBob,
          z0: -0.45,
          z1: -0.35,
          color: C.cabinWhite,
        },
        "s04-toy-cab",
        env,
      ),
    );

    const spillAmt = shotId === "S04a" ? clamp01((dropP - 0.55) / 0.45) : 1;
    if (spillAmt > 0.05) {
      const pool = flatNode(
        cs,
        rectY(3.42, 3.86, -0.64, -0.16, 0.865 + spillAmt * 0.02),
        C.waterDisplaced,
        "s04-spill-pool",
        0,
        0.92,
      );
      if (pool) nodes.push({ ...pool, d: pool.d - 0.25 });
      const stream = flatNode(
        cs,
        [v(3.29, 1.25, -0.45), v(3.31, 1.25, -0.35), v(3.52, 0.87, -0.34), v(3.50, 0.87, -0.46)],
        C.waterDisplaced,
        "s04-spill-stream",
        0,
        0.9,
      );
      if (stream) nodes.push({ ...stream, d: stream.d - 0.25 });
    }

    // Aspect-matched crisp scale dial on front (-z) face so BOTH S04a & S04b read left-to-right with zero obstruction!
    const needleJitter = shotId === "S04b" ? Math.sin(shotLocalFrame * 0.6) * Math.exp(-shotLocalFrame * 0.08) * 6 : 0;
    const dial = worldBoard(
      cs,
      v(2.68, 0.98, -0.695),
      v(0.64, 0, 0),
      v(0, -0.19, 0),
      "s04-scale-dial",
      (bw, bh) => (
        <g>
          <rect x={3} y={3} width={bw - 6} height={bh - 6} rx={12} fill={C.scaleFace} stroke={T.outline} strokeWidth={4} />
          <circle cx={bh * 0.62} cy={bh / 2} r={bh * 0.37} fill={C.mapPaper} stroke={T.outline} strokeWidth={4} />
          <g transform={`translate(${(bh * 0.62).toFixed(1)} ${(bh / 2).toFixed(1)}) rotate(${needleJitter.toFixed(1)})`}>
            <line x1={0} y1={5} x2={0} y2={-(bh * 0.3)} stroke={C.scaleNeedle} strokeWidth={5} strokeLinecap="round" />
            <circle cx={0} cy={0} r={5} fill={T.outline} />
          </g>
          <text x={bw * 0.66} y={bh * 0.44} textAnchor="middle" fill={C.panelNight} fontFamily={T.font} fontSize={23} fontWeight={900}>
            JARUM
          </text>
          <text x={bw * 0.66} y={bh * 0.78} textAnchor="middle" fill={C.meterGreen} fontFamily={T.font} fontSize={23} fontWeight={900}>
            TETAP!
          </text>
        </g>
      ),
      -0.4,
      260,
    );
    if (dial) nodes.push(dial);

    // Compact, 100%-in-frame label above the basin (left-to-right in BOTH S04a and S04b!)
    const deskLabel = worldBoard(
      cs,
      shotId === "S04b" ? v(2.68, 1.86, -0.76) : v(2.42, 1.98, 0.25),
      shotId === "S04b" ? v(0.56, 0, 0.72) : v(1.18, 0, 0),
      v(0, -0.34, 0),
      "s04-analogy-label",
      (bw, bh) =>
        renderPlaque(bw, bh, "BASKOM + TIMBANGAN", shotId === "S04b" ? "AIR TUMPAH = BERAT PERAHU" : "PENUH AIR DI TIMBANGAN", {
          bg: C.panelNight,
          border: C.accent,
          titleColor: C.accent,
          subColor: C.text,
        }),
      -0.4,
    );
    if (deskLabel) nodes.push(deskLabel);

    return { ground, nodes, background: "url(#elbe-aha-sky)", defs };
  }

  if (shotId === "S04c") {
    const env: Env = { mode: "room", light: norm(v(-0.4, 0.85, -0.4)), warm: C.waterHighlight, warmAmt: 0.1 };
    const ground: React.ReactNode[] = [<rect key="s04c-bg" width={W} height={H} fill="url(#elbe-aha-sky)" />];
    const nodes: Node[] = [];

    nodes.push(
      box(cs, { x0: -1.4, x1: 1.4, y0: 2.0, y1: 5.5, z0: -1.4, z1: 1.8, color: C.concretePierLight, tex: true }, "s04c-pier", env),
    );
    nodes.push(
      box(cs, { x0: -3.8, x1: 3.8, y0: 5.5, y1: 6.05, z0: -1.5, z1: 2.1, color: C.steelTroughDark, tex: true }, "s04c-bot", env),
    );
    nodes.push(
      box(cs, { x0: -3.8, x1: 3.8, y0: 6.05, y1: 8.35, z0: 1.6, z1: 2.1, color: C.steelTroughMid, tex: true }, "s04c-back", env),
    );
    nodes.push(
      box(
        cs,
        { x0: -3.75, x1: 3.75, y0: 6.06, y1: 8.0, z0: -1.45, z1: 1.59, color: C.waterCanalSurface, opacity: 0.6, glow: true },
        "s04c-water",
        env,
      ),
    );

    const hullBob = Math.sin(shotLocalFrame * 0.16) * 0.05;
    addCargoBarge(nodes, cs, env, 0.0, 7.15 + hullBob, 0.35, 2.5, 1.4, "s04c-barge");

    const flowShift = Math.sin(shotLocalFrame * 0.2) * 9;
    const cutDiagram = worldBoard(
      cs,
      v(-2.2, 7.8, -1.52),
      v(4.4, 0, 0),
      v(0, -1.8, 0),
      "s04c-cutaway-arrows",
      (bw, bh) => (
        <g>
          <line x1={8} y1={bh * 0.18} x2={bw - 8} y2={bh * 0.18} stroke={C.waterHighlight} strokeWidth={4} strokeDasharray="10 6" />
          <g transform={`translate(${(-flowShift).toFixed(1)} 0)`}>
            <path
              d={`M${bw * 0.36},${bh * 0.48} L${bw * 0.18},${bh * 0.48} L${bw * 0.18},${bh * 0.34} L${bw * 0.06},${bh * 0.56} L${bw * 0.18},${bh * 0.78} L${bw * 0.18},${bh * 0.64} L${bw * 0.36},${bh * 0.64} Z`}
              fill={C.waterDisplaced}
            />
          </g>
          <g transform={`translate(${flowShift.toFixed(1)} 0)`}>
            <path
              d={`M${bw * 0.64},${bh * 0.48} L${bw * 0.82},${bh * 0.48} L${bw * 0.82},${bh * 0.34} L${bw * 0.94},${bh * 0.56} L${bw * 0.82},${bh * 0.78} L${bw * 0.82},${bh * 0.64} L${bw * 0.64},${bh * 0.64} Z`}
              fill={C.waterDisplaced}
            />
          </g>
        </g>
      ),
      -0.8,
    );
    if (cutDiagram) nodes.push(cutDiagram);

    // Compact Archimedes plaque cleanly in front of the pier below the water trough & ABOVE caption band (zero barge occlusion, 100% inside safe area!)
    const cutPlaque = worldBoard(
      cs,
      v(-1.75, 5.45, -1.65),
      v(3.5, 0, 0),
      v(0, -1.05, 0),
      "s04c-plaque",
      (bw, bh) =>
        renderPlaque(bw, bh, "PRINSIP ARCHIMEDES", "AIR 4,25 M TERGESER = BERAT KAPAL", {
          bg: C.panelNight,
          border: C.waterDisplaced,
          titleColor: C.accent,
          subColor: C.text,
        }),
      -2.4,
    );
    if (cutPlaque) nodes.push(cutPlaque);

    return { ground, nodes, background: "url(#elbe-aha-sky)", defs };
  }

  // S04d: Elevated 3/4 view confirming constant load & mini source citation
  const env: Env = { mode: "sun", light: norm(v(0.4, 0.8, -0.4)), warm: C.waterHighlight };
  const shipX = interpolate(shotLocalFrame, [0, 100], [-6.0, 6.0], { extrapolateRight: "clamp" });
  const { ground, nodes } = buildElbeBridgeBase(cs, env, absFrame, {
    skyMode: "aha",
    showBridge: true,
    bridgeShipX: shipX,
    showWalkwayProps: false,
  });

  const meterBoard = worldBoard(
    cs,
    v(-8.5, 17.5, 8.6),
    v(16.5, 0, 0),
    v(0, -4.6, 0),
    "s04d-meter-board",
    (bw, bh) =>
      renderPlaque(bw, bh, "BEBAN PILAR = KONSTAN", "SUMBER: WSV · TU DRESDEN · OPENSTAX", {
        bg: C.panelNight,
        border: C.meterGreen,
        titleColor: C.meterGreen,
        subColor: C.textSecondary,
      }),
    -1.2,
  );
  if (meterBoard) nodes.push(meterBoard);

  return { ground, nodes, background: "url(#elbe-aha-sky)", defs };
}

// ============================================================================
// SCENE 05 — WARISAN: 24.000 TON BAJA, DUA KANAL JERMAN & PAYOFF SENJA EMAS
// ============================================================================
export function buildS05World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const env: Env = { mode: "sun", light: norm(v(-0.6, 0.42, 0.65)), warm: C.accent };

  if (shotId === "S05a") {
    const shipX = interpolate(shotLocalFrame, [0, 175], [-6.5, 9.5], { extrapolateRight: "clamp" });
    const { ground, nodes } = buildElbeBridgeBase(cs, env, absFrame, {
      skyMode: "gold",
      showBridge: true,
      bridgeShipX: shipX,
      lowerBoatX: 2.0,
      showWalkwayProps: true,
    });

    const turnP = clamp01(shotLocalFrame / 28);
    const prevP = clamp01((shotLocalFrame - 1) / 28);
    const faceNow = faceTurn({ x: -0.2, z: 0.98 }, { x: 0.45, z: 0.89 }, turnP);
    const faceWas = faceTurn({ x: -0.2, z: 0.98 }, { x: 0.45, z: 0.89 }, prevP);
    const ped = figure(
      cs,
      v(-2.2, 8.4, 7.6),
      faceNow,
      { kind: "kamu", tilt: -4 },
      "s05a-ped",
      undefined,
      1,
      shotLocalFrame > 0 ? faceWas : undefined,
    );
    if (ped) nodes.push(ped);

    const cardPop = clamp01(shotLocalFrame / 20);
    const card = worldBoard(
      cs,
      v(-5.6, 15.6, 8.4),
      v(12.2, 0, 0),
      v(0, -3.5, 0),
      "s05a-heritage-card",
      (bw, bh) =>
        renderPlaque(bw, bh, "24.000 TON BAJA · 68.000 m³ BETON", "KANAL MITTELLAND ↔ ELBE-HAVEL", {
          bg: C.panelGold,
          border: C.accent,
          titleColor: C.accent,
          subColor: C.text,
          opacity: cardPop,
        }),
      -1.2,
    );
    if (card) nodes.push(card);

    return { ground, nodes, background: "url(#pov-sky)" };
  }

  // S05b: Golden twilight pull-back panorama
  const shipX = interpolate(shotLocalFrame, [0, 175], [-4.0, 11.0], { extrapolateRight: "clamp" });
  const boatX = interpolate(shotLocalFrame, [0, 175], [-12.0, 4.0], { extrapolateRight: "clamp" });
  const { ground, nodes } = buildElbeBridgeBase(cs, env, absFrame, {
    skyMode: "gold",
    showBridge: true,
    bridgeShipX: shipX,
    lowerBoatX: boatX,
    showWalkwayProps: true,
  });

  const closingSign = worldBoard(
    cs,
    v(-12.5, 19.2, 9.2),
    v(22.5, 0, 0),
    v(0, -5.8, 0),
    "s05b-closing-sign",
    (bw, bh) =>
      renderPlaque(bw, bh, "JEMBATAN AIR MAGDEBURG", "MENYAMBUNG DUA KANAL SEJAK 2003", {
        bg: C.panelGold,
        border: C.accent,
        titleColor: C.accent,
        subColor: C.text,
      }),
    -1.2,
  );
  if (closingSign) nodes.push(closingSign);

  return { ground, nodes, background: "url(#pov-sky)" };
}
