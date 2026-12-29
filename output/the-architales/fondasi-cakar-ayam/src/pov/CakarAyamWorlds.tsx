import React from "react";
import { Foliage, TexOver, type TexLayer } from "../components/Texture";
import {
  box,
  castShadow,
  corners,
  cylinder,
  daySky,
  feetShadow,
  flat,
  lightFace,
  rectY,
  sprite,
  texTf,
  tipXf,
  type Env,
  type Node,
} from "./engine";
import { T, mixHex } from "./host";
import { figure } from "./person";
import {
  forceArrow3D,
  jakartaAncolMapQuad,
  padRingNode,
  screenChip,
  sourceCardQuad,
  worldPlaque,
  worldRuler,
} from "./CakarAyamProps";
import { depthOf, faceTurn, norm, polyPts, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

export const ENV_DAY: Env = {
  mode: "sun",
  light: norm(v(0.55, 0.85, -0.35)),
  fog: { near: 42, span: 110, max: 0.38, color: C.skyLow },
  warm: C.sunLight,
};

export const ENV_ROOM: Env = {
  mode: "room",
  light: norm(v(-0.25, 0.9, -0.3)),
  warm: C.sunLight,
  warmAmt: 0.08,
};

export const ENV_TENSION: Env = {
  mode: "sun",
  light: norm(v(-0.3, 0.78, -0.4)),
  fog: { near: 26, span: 80, max: 0.48, color: C.nightSkyLow },
  warm: C.forcePassive,
};

export const ENV_AHA: Env = {
  mode: "room",
  light: norm(v(0.35, 0.88, -0.35)),
  warm: C.forcePassive,
  warmAmt: 0.07,
};

export const ENV_GOLD: Env = {
  mode: "sun",
  light: norm(v(-0.65, 0.55, 0.45)),
  fog: { near: 36, span: 95, max: 0.36, color: C.sunLight },
  warm: C.sunLight,
};

/** World-pinned textured polygon: grain stays locked to the 3D plane via texTf. */
const texturedPoly = (
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  seed: number,
  key: string,
  stroke = 0,
): React.ReactNode => {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const shape = (
    <polygon
      points={p}
      fill={fill}
      stroke={stroke > 0 ? T.outline : "none"}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  );
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
};

/** World-pinned textured node for painter-sorted walls, slabs, cloth, and tables. */
const texturedNode = (
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  seed: number,
  key: string,
  stroke = 2.6,
  bias = 0,
): Node | null => {
  const el = texturedPoly(cs, pts, fill, layers, seed, key, stroke);
  if (!el) return null;
  const cx = pts.reduce((s, q) => s + q.x, 0) / pts.length;
  const cy = pts.reduce((s, q) => s + q.y, 0) / pts.length;
  const cz = pts.reduce((s, q) => s + q.z, 0) / pts.length;
  return { d: depthOf(cs, v(cx, cy, cz)) + bias, el };
};

/** Low organic coastal shrub / swamp bush using Foliage texture (never tall vertical stalks). */
const addLowShrub = (
  nodes: Node[],
  cs: CamSpace,
  x: number,
  y: number,
  z: number,
  heightM: number,
  color: string,
  seed: number,
  key: string,
) => {
  const s = sprite(
    cs,
    v(x, y, z),
    heightM,
    120,
    key,
    <g>
      <Foliage cx={-38} cy={-30} r={34} fill={mixHex(color, C.swampGrassDark, 0.25)} seed={seed} />
      <Foliage cx={36} cy={-28} r={32} fill={mixHex(color, C.swampGrassDark, 0.25)} seed={seed + 1} />
      <Foliage cx={0} cy={-44} r={44} fill={color} seed={seed + 2} />
    </g>,
  );
  if (s) nodes.push(s);
};

/** Yellow safety hard hat positioned accurately on top of Kit.tsx RIG.head (-566). */
const renderHardHat = (fx: number, fy: number, sc: number) => (
  <g transform={`translate(${fx.toFixed(1)} ${(fy - 586 * sc).toFixed(1)}) scale(${sc.toFixed(4)})`}>
    <path d="M -68 10 Q 0 -76 68 10 Z" fill={C.safetyYellow} stroke={T.outline} strokeWidth={5.5} strokeLinejoin="round" />
    <rect x={-78} y={4} width={156} height={15} rx={7} fill={C.safetyYellow} stroke={T.outline} strokeWidth={5} />
    <path d="M -18 -50 L -10 2 M 18 -50 L 10 2" stroke={T.outline} strokeWidth={3.5} opacity={0.45} />
  </g>
);

/** Subtle dusk/night sky gradient (non-day skies keep their own smooth gradient). */
const atmosphericSky = (topColor: string, midColor: string, lowColor: string, id: string): React.ReactNode => (
  <g key={id}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={topColor} />
        <stop offset="0.52" stopColor={midColor} />
        <stop offset="1" stopColor={lowColor} />
      </linearGradient>
    </defs>
    <rect x={-100} y={-100} width={1280} height={2120} fill={`url(#${id})`} />
  </g>
);

/** Widebody airliner built from 3D boxes, gliding along z on Soekarno-Hatta runway. */
const addWidebodyAircraft = (
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  cx: number,
  y: number,
  cz: number,
  key: string,
) => {
  nodes.push(box(cs, { x0: cx - 1.9, x1: cx + 1.9, y0: y + 1.9, y1: y + 5.1, z0: cz - 13, z1: cz + 14, color: C.airplaneBody }, `${key}-fuse`, env));
  nodes.push(box(cs, { x0: cx - 1.4, x1: cx + 1.4, y0: y + 2.1, y1: y + 4.4, z0: cz - 16.5, z1: cz - 13, color: C.airplaneBody }, `${key}-nose`, env));
  nodes.push(box(cs, { x0: cx - 1.1, x1: cx + 1.1, y0: y + 3.4, y1: y + 4.1, z0: cz - 15.8, z1: cz - 13.6, color: C.panel }, `${key}-windshield`, env));
  nodes.push(box(cs, { x0: cx - 1.96, x1: cx + 1.96, y0: y + 3.1, y1: y + 3.55, z0: cz - 13.2, z1: cz + 13.2, color: C.airplaneAccent }, `${key}-stripe`, env));
  nodes.push(box(cs, { x0: cx - 16.5, x1: cx - 1.8, y0: y + 2.2, y1: y + 2.85, z0: cz - 2.2, z1: cz + 3.2, color: C.airplaneWing }, `${key}-wingL`, env));
  nodes.push(box(cs, { x0: cx + 1.8, x1: cx + 16.5, y0: y + 2.2, y1: y + 2.85, z0: cz - 2.2, z1: cz + 3.2, color: C.airplaneWing }, `${key}-wingR`, env));
  nodes.push(box(cs, { x0: cx - 7.8, x1: cx - 5.4, y0: y + 0.9, y1: y + 2.2, z0: cz - 3.6, z1: cz + 0.4, color: C.towerSteel }, `${key}-engL`, env));
  nodes.push(box(cs, { x0: cx + 5.4, x1: cx + 7.8, y0: y + 0.9, y1: y + 2.2, z0: cz - 3.6, z1: cz + 0.4, color: C.towerSteel }, `${key}-engR`, env));
  nodes.push(box(cs, { x0: cx - 0.35, x1: cx + 0.35, y0: y + 4.9, y1: y + 10.6, z0: cz + 9.2, z1: cz + 14.2, color: C.airplaneAccent }, `${key}-tail`, env));
  nodes.push(box(cs, { x0: cx - 6.2, x1: cx + 6.2, y0: y + 3.8, y1: y + 4.3, z0: cz + 10.5, z1: cz + 13.8, color: C.airplaneWing }, `${key}-htail`, env));
  const gears: [number, number][] = [
    [cx, cz - 10.5],
    [cx - 3.0, cz + 0.8],
    [cx + 3.0, cz + 0.8],
  ];
  gears.forEach(([gx, gz], gi) => {
    nodes.push(box(cs, { x0: gx - 0.35, x1: gx + 0.35, y0: y, y1: y + 2.0, z0: gz - 0.45, z1: gz + 0.45, color: C.asphaltDark }, `${key}-gear-${gi}`, env));
  });
  const sh = castShadow(cs, env, corners({ x0: cx - 15, x1: cx + 15, y0: y + 2.2, y1: y + 4.8, z0: cz - 14, z1: cz + 13, color: C.airplaneBody }), `${key}-sh`, y, 0.24);
  if (sh) ground.push(sh);
};

/** 3D steel lattice electrical transmission tower (with optional tilt for sinking Ancol swamp footing). */
const addTransmissionTower = (
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  cx: number,
  y0: number,
  cz: number,
  height: number,
  tiltDeg: number,
  key: string,
) => {
  const xf = Math.abs(tiltDeg) > 0.05 ? tipXf(v(cx, y0, cz), tiltDeg, 1, 0.25) : undefined;
  const baseHalf = height * 0.14;
  const topHalf = height * 0.035;
  const levels = 4;
  nodes.push(
    box(
      cs,
      {
        x0: cx - baseHalf * 1.18,
        x1: cx + baseHalf * 1.18,
        y0: y0 - 0.8,
        y1: y0 + 0.65,
        z0: cz - baseHalf * 1.18,
        z1: cz + baseHalf * 1.18,
        color: C.concreteMid,
        tex: true,
        xf,
      },
      `${key}-foot`,
      env,
    ),
  );
  for (let i = 0; i < levels; i++) {
    const t0 = i / levels;
    const t1 = (i + 1) / levels;
    const ya = y0 + 0.6 + t0 * (height - 0.6);
    const yb = y0 + 0.6 + t1 * (height - 0.6);
    const hHalf = baseHalf + (topHalf - baseHalf) * ((t0 + t1) / 2);
    const thick = Math.max(0.18, 0.34 - t0 * 0.12);
    const cols: [number, number][] = [
      [-hHalf, -hHalf],
      [hHalf, -hHalf],
      [-hHalf, hHalf],
      [hHalf, hHalf],
    ];
    cols.forEach(([ox, oz], ci) => {
      nodes.push(
        box(
          cs,
          {
            x0: cx + ox - thick,
            x1: cx + ox + thick,
            y0: ya,
            y1: yb,
            z0: cz + oz - thick,
            z1: cz + oz + thick,
            color: i % 2 === 0 ? C.towerSteel : C.towerSteelDark,
            xf,
          },
          `${key}-leg-${i}-${ci}`,
          env,
        ),
      );
    });
    nodes.push(
      box(
        cs,
        {
          x0: cx - hHalf,
          x1: cx + hHalf,
          y0: yb - 0.25,
          y1: yb + 0.15,
          z0: cz - hHalf,
          z1: cz + hHalf,
          color: C.towerSteelDark,
          xf,
        },
        `${key}-ring-${i}`,
        env,
      ),
    );
  }
  [0.68, 0.86].forEach((ratio, ai) => {
    const armY = y0 + height * ratio;
    const armW = height * (ai === 0 ? 0.34 : 0.26);
    nodes.push(
      box(
        cs,
        {
          x0: cx - armW,
          x1: cx + armW,
          y0: armY - 0.28,
          y1: armY + 0.28,
          z0: cz - 0.38,
          z1: cz + 0.38,
          color: C.towerSteel,
          xf,
        },
        `${key}-arm-${ai}`,
        env,
      ),
    );
  });
};

/** 3D Cakar Ayam monolithic concrete slab + short cylindrical concrete pipes in mud cutaway. */
const addCakarAyamGrid = (
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  opts: {
    xVals: number[];
    zVals: number[];
    slabTopY: number;
    slabThick: number;
    pipeDepth: number;
    pipeRadius: number;
    glowMix?: number;
    key: string;
  },
) => {
  const { xVals, zVals, slabTopY, slabThick, pipeDepth, pipeRadius, glowMix = 0, key } = opts;
  const x0 = Math.min(...xVals) - pipeRadius * 1.45;
  const x1 = Math.max(...xVals) + pipeRadius * 1.45;
  const z0 = Math.min(...zVals) - pipeRadius * 1.45;
  const z1 = Math.max(...zVals) + pipeRadius * 1.45;
  const slabBotY = slabTopY - slabThick;
  const slabColor = glowMix > 0 ? mixHex(C.concreteLight, C.accent, glowMix * 0.45) : C.concreteLight;
  const pipeColor = glowMix > 0 ? mixHex(C.concreteMid, C.forcePassive, glowMix * 0.35) : C.concreteMid;

  nodes.push(
    box(
      cs,
      {
        x0,
        x1,
        y0: slabBotY,
        y1: slabTopY,
        z0,
        z1,
        color: slabColor,
        tex: true,
      },
      `${key}-slab`,
      env,
    ),
  );
  nodes.push(
    box(
      cs,
      {
        x0: x0 - 0.04,
        x1: x1 + 0.04,
        y0: slabBotY + slabThick * 0.38,
        y1: slabBotY + slabThick * 0.62,
        z0: z0 - 0.05,
        z1: z0 + 0.06,
        color: C.rebarSteel,
      },
      `${key}-rebar`,
      env,
    ),
  );
  xVals.forEach((px, xi) => {
    zVals.forEach((pz, zi) => {
      const pipe = cylinder(
        cs,
        env,
        v(px, 0, pz),
        pipeRadius,
        slabBotY - pipeDepth,
        slabBotY + 0.02,
        pipeColor,
        `${key}-p-${xi}-${zi}`,
        { top: C.concreteDark, seg: 14 },
      );
      if (pipe) nodes.push(pipe);
      const rim = cylinder(
        cs,
        env,
        v(px, 0, pz),
        pipeRadius * 0.72,
        slabBotY - pipeDepth - 0.06,
        slabBotY - pipeDepth + 0.04,
        C.swampMudDark,
        `${key}-pb-${xi}-${zi}`,
        { seg: 10 },
      );
      if (rim) nodes.push(rim);
    });
  });
};

/** Coastal coconut palm tree with fibrous roots gripping soft soil (S04a). */
const addCoconutPalm = (
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  cx: number,
  groundY: number,
  cz: number,
  f: number,
  key: string,
) => {
  const sway = Math.sin(f * 0.08) * 0.28;
  const segs = 7;
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const ya = groundY + t0 * 7.6;
    const yb = groundY + t1 * 7.6;
    const leanX = Math.pow(t1, 1.4) * (1.1 + sway);
    const r = 0.34 - t0 * 0.14;
    const segNode = cylinder(cs, env, v(cx + leanX, 0, cz), r, ya, yb + 0.08, C.palmTrunk, `${key}-tr-${i}`, {
      seg: 10,
    });
    if (segNode) nodes.push(segNode);
  }
  const crownPos = v(cx + 1.15 + sway, groundY + 7.2, cz);
  const crown = sprite(
    cs,
    crownPos,
    4.6,
    240,
    `${key}-crown`,
    <g transform={`rotate(${(sway * 9).toFixed(1)} 0 -40)`}>
      {[-68, -32, 0, 32, 68].map((ang, fi) => (
        <g key={fi} transform={`rotate(${ang} 0 -52)`}>
          <path
            d="M 0 -52 Q 48 -135 128 -78 Q 62 -68 0 -42 Z"
            fill={fi % 2 === 0 ? C.palmFrond : C.swampGrass}
            stroke={T.outline}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M 0 -52 Q -48 -135 -128 -78 Q -62 -68 0 -42 Z"
            fill={fi % 2 === 0 ? C.swampGrass : C.palmFrond}
            stroke={T.outline}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        </g>
      ))}
      <Foliage cx={0} cy={-78} r={54} fill={C.palmFrond} seed={41} />
      <circle cx={-12} cy={-40} r={11} fill={C.woodDark} stroke={T.outline} strokeWidth={3.5} />
      <circle cx={10} cy={-38} r={11} fill={C.woodDark} stroke={T.outline} strokeWidth={3.5} />
    </g>,
  );
  if (crown) nodes.push(crown);

  const rootSprite = sprite(
    cs,
    v(cx, groundY - 2.3, cz - 0.15),
    2.45,
    180,
    `${key}-roots`,
    <g>
      <ellipse cx={0} cy={-90} rx={115} ry={66} fill={C.swampMudLight} stroke={T.outline} strokeWidth={4.5} opacity={0.92} />
      {[-88, -66, -46, -28, -12, 8, 26, 46, 66, 88].map((rx, ri) => (
        <path
          key={ri}
          d={`M 0 -170 Q ${(rx * 0.55).toFixed(0)} -112 ${rx} ${(-44 - (ri % 3) * 14).toFixed(0)}`}
          fill="none"
          stroke={C.palmRoot}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
      ))}
    </g>,
  );
  if (rootSprite) nodes.push(rootSprite);
};

/** Wooden drafting / geotech table with fabric cloth drape (clean painter order: legs behind top & cloth). */
const addDraftingBench = (
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  cx: number,
  cz: number,
  key: string,
) => {
  const x0 = cx - 1.1;
  const x1 = cx + 1.1;
  const z0 = cz - 0.65;
  const z1 = cz + 0.65;
  // Legs pushed slightly back in painter order so cloth & tabletop always sit cleanly above them
  [
    [x0 + 0.12, z0 + 0.12],
    [x1 - 0.12, z0 + 0.12],
    [x0 + 0.12, z1 - 0.12],
    [x1 - 0.12, z1 - 0.12],
  ].forEach(([lx, lz], li) => {
    const leg = box(cs, { x0: lx - 0.06, x1: lx + 0.06, y0: 0, y1: 0.72, z0: lz - 0.06, z1: lz + 0.06, color: C.woodDark }, `${key}-leg-${li}`, env);
    nodes.push({ ...leg, d: leg.d + 0.6 });
  });
  const apron = box(cs, { x0, x1, y0: 0.7, y1: 0.78, z0, z1, color: C.woodDark }, `${key}-edge`, env);
  nodes.push({ ...apron, d: apron.d + 0.35 });
  const topPts = rectY(x0, x1, z0, z1, 0.78);
  const topNode = texturedNode(cs, topPts, lightFace(C.woodDesk, v(0, 1, 0), env), ["wood"], 14, `${key}-top`, 3.2, 0.15);
  if (topNode) nodes.push(topNode);
  // Fabric cloth runner along left side of table (explicit fabric texture pinned via texTf)
  const clothTop = rectY(x0 + 0.02, x0 + 0.36, z0 + 0.02, z1 - 0.02, 0.79);
  const clothFront = [v(x0 + 0.02, 0.79, z0 + 0.02), v(x0 + 0.36, 0.79, z0 + 0.02), v(x0 + 0.36, 0.36, z0 + 0.02), v(x0 + 0.02, 0.36, z0 + 0.02)];
  const cTopNode = texturedNode(cs, clothTop, C.clothAccent, ["fabric"], 27, `${key}-ctop`, 2.4, -0.1);
  const cFrontNode = texturedNode(cs, clothFront, mixHex(C.clothAccent, C.panel, 0.18), ["fabric"], 28, `${key}-cfront`, 2.4, -0.15);
  if (cTopNode) nodes.push(cTopNode);
  if (cFrontNode) nodes.push(cFrontNode);
};

// ======================================================================== SCENE WORLD BUILDERS

/** S01: Soekarno-Hatta daylight runway (S01a) cutting down to 2m Cakar Ayam cutaway in dark mud (S01b). */
export const buildS01World = (cs: CamSpace, absFrame: number, shotId: string, shotLocalFrame: number) => {
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  let overlay: React.ReactNode = null;

  if (shotId === "S01a") {
    const env = ENV_DAY;
    ground.push(...daySky(cs, absFrame, env.light, "s01-sky"));
    const grassField = texturedPoly(cs, rectY(-70, 70, -40, 120, -0.04), C.swampGrass, ["grass", "patches"], 11, "s01-grass");
    if (grassField) ground.push(grassField);
    const runway = texturedPoly(cs, rectY(-14, 18, -35, 110, 0), C.asphaltDark, ["patches", "sand"], 12, "s01-runway", 3);
    if (runway) ground.push(runway);
    for (let z = -22; z <= 88; z += 11) {
      const dash = flat(cs, rectY(1.4, 2.6, z, z + 5.5, 0.02), C.runwayLine, `s01-dash-${z}`);
      if (dash) ground.push(dash);
    }
    nodes.push(box(cs, { x0: 19, x1: 25, y0: 0, y1: 18, z0: 46, z1: 52, color: C.concreteMid, tex: true }, "s01-atc-shaft", env));
    nodes.push(box(cs, { x0: 17.2, x1: 26.8, y0: 18, y1: 22, z0: 44.5, z1: 53.5, color: C.panel, win: { rows: 1, cols: 4, color: C.forcePassive } }, "s01-atc-cab", env));
    nodes.push(box(cs, { x0: -26, x1: -14, y0: 0, y1: 9.5, z0: 36, z1: 56, color: C.concreteDark, tex: true }, "s01-hangar", env));
    // Wooden tool crate & fabric windsock in foreground left
    const crateTop = texturedNode(cs, rectY(-4.1, -2.9, -12.1, -11.1, 0.68), C.woodDesk, ["wood"], 15, "s01-crate-top", 2.5, -0.05);
    if (crateTop) nodes.push(crateTop);
    nodes.push(box(cs, { x0: -4.1, x1: -2.9, y0: 0, y1: 0.68, z0: -12.1, z1: -11.1, color: C.woodDark }, "s01-crate", env));
    nodes.push(box(cs, { x0: -6.1, x1: -5.9, y0: 0, y1: 4.2, z0: -8.1, z1: -7.9, color: C.concreteLight }, "s01-pole", env));
    const sway = Math.sin(absFrame * 0.16) * 0.25;
    const sockPts = [v(-5.9, 4.1, -8.0), v(-4.2, 3.85 + sway, -7.7), v(-4.2, 3.4 + sway, -7.7), v(-5.9, 3.55, -8.0)];
    const sockNode = texturedNode(cs, sockPts, C.clothAccent, ["fabric"], 19, "s01-windsock", 2.2);
    if (sockNode) nodes.push(sockNode);
    // Low organic shrubs on left grass shoulder (never passing near camera center)
    addLowShrub(nodes, cs, -6.4, 0, -10.5, 0.9, C.swampGrassDark, 3, "s01-bush-0");
    // Widebody aircraft smoothly rolling down runway
    const planeZ = 4 + shotLocalFrame * 0.22;
    addWidebodyAircraft(nodes, ground, cs, env, 2.5, 0, planeZ, "s01-jet");
    // Modern runway technician with hard hat properly positioned on top of head
    const techPos = v(-2.6, 0, -13.2);
    const sh = feetShadow(cs, env, techPos, "s01-tech-sh");
    if (sh) ground.push(sh);
    const tech = figure(cs, techPos, { x: 0.35, z: 0.94 }, { kind: "kamu" }, "s01-tech", renderHardHat);
    if (tech) nodes.push(tech);
    return { nodes, ground, background: C.skyTop, overlay };
  }

  // S01b: Subsurface 3D cutaway below runway asphalt showing thin concrete slab + 2m short pipes gripping dark swamp mud
  const env = ENV_AHA;
  ground.push(atmosphericSky(C.nightSkyTop, C.swampMudDark, C.panelNight, "s01b-bg"));
  const topAsphalt = texturedPoly(cs, rectY(-14, 18, -6, 26, 0.16), C.asphaltMid, ["patches"], 21, "s01b-asphalt", 2.5);
  if (topAsphalt) ground.push(topAsphalt);
  const mudWall = texturedNode(
    cs,
    [v(-14, 0, 12), v(18, 0, 12), v(18, -6.5, 12), v(-14, -6.5, 12)],
    C.swampMudDark,
    ["sand", "patches"],
    22,
    "s01b-mudwall",
    2.5,
  );
  if (mudWall) nodes.push(mudWall);
  const mudFloor = texturedPoly(cs, rectY(-16, 20, -12, 16, -4.6), C.swampMudLight, ["sand", "patches"], 23, "s01b-mudfloor");
  if (mudFloor) ground.push(mudFloor);
  addCakarAyamGrid(nodes, cs, env, {
    xVals: [-3.2, -0.6, 2.0, 4.6],
    zVals: [0.0, 2.6, 5.2],
    slabTopY: 0.02,
    slabThick: 0.22,
    pipeDepth: 2.0,
    pipeRadius: 0.58,
    glowMix: 0.25,
    key: "s01b-ca",
  });
  nodes.push(box(cs, { x0: -0.2, x1: 1.6, y0: 0.16, y1: 1.45, z0: 1.6, z1: 3.6, color: C.asphaltDark }, "s01b-tire", env));
  const rulerReveal = Math.min(1, shotLocalFrame / 18);
  const depthRuler = worldRuler(cs, v(-4.6, -0.2, -0.2), v(-4.6, -2.2, -0.2), "2 meter", C.accent, "s01b-r2m", rulerReveal);
  if (depthRuler) nodes.push(depthRuler);
  overlay = screenChip(680, 340, "PELAT TIPIS & PIPA 2 M", "Penopang Pesawat Ratusan Ton", C.accent, rulerReveal, "s01b-chip");
  return { nodes, ground, background: C.swampMudDark, overlay };
};

/** S02: Drafting room map table (S02a) + Ancol 1961 swamp with 7 steel transmission towers (S02b). */
export const buildS02World = (cs: CamSpace, absFrame: number, shotId: string, shotLocalFrame: number) => {
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];

  if (shotId === "S02a") {
    const env = ENV_ROOM;
    ground.push(...daySky(cs, absFrame, ENV_DAY.light, "s02a-win-sky"));
    const floor = texturedPoly(cs, rectY(-4, 10, -8, 8, 0), C.concreteMid, ["patches", "sand"], 31, "s02a-floor");
    if (floor) ground.push(floor);
    const wallLeft = texturedNode(cs, [v(-2, 0, 2.6), v(1.6, 0, 2.6), v(1.6, 4.2, 2.6), v(-2, 4.2, 2.6)], C.concreteLight, ["plaster"], 32, "s02a-wl", 2.5);
    const wallRight = texturedNode(cs, [v(5.0, 0, 2.6), v(9.0, 0, 2.6), v(9.0, 4.2, 2.6), v(5.0, 4.2, 2.6)], C.concreteLight, ["plaster"], 33, "s02a-wr", 2.5);
    const wallBot = texturedNode(cs, [v(1.6, 0, 2.6), v(5.0, 0, 2.6), v(5.0, 1.4, 2.6), v(1.6, 1.4, 2.6)], C.concreteLight, ["plaster"], 34, "s02a-wb", 2.5);
    const wallTop = texturedNode(cs, [v(1.6, 3.2, 2.6), v(5.0, 3.2, 2.6), v(5.0, 4.2, 2.6), v(1.6, 4.2, 2.6)], C.concreteLight, ["plaster"], 35, "s02a-wt", 2.5);
    [wallLeft, wallRight, wallBot, wallTop].forEach((n) => n && nodes.push(n));
    addDraftingBench(nodes, cs, env, 3.0, -0.4, "s02a-desk");
    // Illustrated Jakarta Utara - Ancol map lying cleanly on top of wooden desk via affineTo
    const pinReveal = Math.min(1, Math.max(0, (shotLocalFrame - 12) / 16));
    const mapNode = jakartaAncolMapQuad(cs, v(2.38, 0.80, 0.14), v(1.56, 0, 0), v(0, 0, -1.04), absFrame, pinReveal, "s02a-map");
    if (mapNode) nodes.push(mapNode);
    // Crisp aspect-correct Sedyatmo name plaque on back rim of desk
    const cardReveal = Math.min(1, Math.max(0, (shotLocalFrame - 20) / 16));
    const namePlaque = worldPlaque(
      cs,
      v(2.05, 1.42, 0.28),
      v(2.05, 0, 0),
      v(0, -0.52, 0),
      "Prof. Dr. Ir. Sedyatmo",
      "Ancol · 1961 · 7 Menara Listrik",
      C.accent,
      "s02a-name",
      C.panel,
      cardReveal,
    );
    if (namePlaque) nodes.push(namePlaque);
    return { nodes, ground, background: C.skyTop };
  }

  // S02b: Wide 3/4 view across 1961 Ancol coastal swamp with 7 steel transmission towers
  const env = ENV_DAY;
  ground.push(...daySky(cs, absFrame, env.light, "s02b-sky"));
  const swampBase = texturedPoly(cs, rectY(-90, 90, -60, 120, 0), C.swampMudLight, ["sand", "patches"], 38, "s02b-swamp");
  if (swampBase) ground.push(swampBase);
  const waterPool = flat(cs, rectY(-55, 65, -20, 95, 0.04), C.swampWater, "s02b-water", 0, 0.72);
  if (waterPool) ground.push(waterPool);
  const towerPositions: [number, number][] = [
    [-14, -4],
    [-8, 6],
    [-2, 16],
    [4, 26],
    [10, 36],
    [16, 46],
    [22, 56],
  ];
  towerPositions.forEach(([tx, tz], ti) => {
    addTransmissionTower(nodes, cs, env, tx, 0, tz, 16.5, 0, `s02b-tw-${ti}`);
  });
  // Low lush coastal swamp shrubs filling lower foreground cleanly
  [
    [-19, -22, 2.2],
    [-11, -18, 2.0],
    [-2, -21, 2.1],
    [8, -17, 1.9],
  ].forEach(([rx, rz, rh], ri) => {
    addLowShrub(nodes, cs, rx, 0, rz, rh, C.swampGrass, 17 + ri, `s02b-bush-${ri}`);
  });
  const counterReveal = Math.min(1, shotLocalFrame / 18);
  const overlay = screenChip(700, 340, "1961 · 7 MENARA LISTRIK", "Rawa Ancol, Jakarta Utara", C.accent, counterReveal, "s02b-chip");
  return { nodes, ground, background: C.skyTop, overlay };
};

/** S03: Soft Ancol swamp mud threatening conventional tower footing (S03a) & subsurface sinking + 5 towers left (S03b). */
export const buildS03World = (cs: CamSpace, absFrame: number, shotId: string, shotLocalFrame: number) => {
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const env = ENV_TENSION;

  if (shotId === "S03a") {
    ground.push(atmosphericSky(C.nightSkyTop, C.nightSkyLow, C.swampMudDark, "s03a-sky"));
    const mudPlane = texturedPoly(cs, rectY(-60, 60, -40, 80, 0), C.swampMudLight, ["sand", "patches"], 41, "s03a-mud");
    if (mudPlane) ground.push(mudPlane);
    const pool = flat(cs, rectY(-28, 28, -18, 36, 0.05), C.swampWater, "s03a-pool", 0, 0.65);
    if (pool) ground.push(pool);
    const tilt = 4 + Math.min(10, shotLocalFrame * 0.14);
    const sinkY = -Math.min(0.65, shotLocalFrame * 0.009);
    addTransmissionTower(nodes, cs, env, -1.2, sinkY, 2.5, 14.5, tilt, "s03a-tilt-tw");
    const ripple = 2.6 + Math.sin(absFrame * 0.25) * 0.22;
    const ring = padRingNode(cs, -1.2, 0.08, 2.5, ripple, C.swampMudDark, "s03a-rip", 0.55);
    if (ring) nodes.push(ring);
    const arr = forceArrow3D(cs, v(-1.2, 9.2, 2.5), v(-0.4, 4.6, 2.5), C.forceLoad, "s03a-load", Math.min(1, shotLocalFrame / 16), 12);
    if (arr) nodes.push(arr);
    // Low dark swamp bushes in lower corners
    addLowShrub(nodes, cs, -6.2, 0, -5.2, 1.4, C.swampGrassDark, 25, "s03a-b0");
    addLowShrub(nodes, cs, 5.4, 0, -4.6, 1.3, C.swampGrassDark, 26, "s03a-b1");
    const overlay = screenChip(680, 340, "TANAH RAWA LUNAK", "Fondasi Biasa Rawan Ambles", C.forceLoad, Math.min(1, shotLocalFrame / 14), "s03a-chip");
    return { nodes, ground, background: C.nightSkyTop, overlay };
  }

  // S03b: Subsurface mud cutaway showing conventional footing plunging crookedly & 5 pulsing red missing-tower markers
  ground.push(atmosphericSky(C.nightSkyTop, C.swampMudDark, C.panelNight, "s03b-bg"));
  const surfaceStrip = texturedPoly(cs, rectY(-28, 34, -8, 42, 0.04), C.swampMudLight, ["patches", "sand"], 44, "s03b-surf");
  if (surfaceStrip) ground.push(surfaceStrip);
  const mudWall = texturedNode(
    cs,
    [v(-24, 0, 14), v(28, 0, 14), v(28, -7.5, 14), v(-24, -7.5, 14)],
    C.swampMudDark,
    ["sand", "patches"],
    45,
    "s03b-mwall",
    2.5,
  );
  if (mudWall) nodes.push(mudWall);
  const drop = Math.min(1.35, shotLocalFrame * 0.012);
  const tiltDeg = 7 + Math.min(14, shotLocalFrame * 0.14);
  const xf = tipXf(v(-1.5, -1.2 - drop, 3.2), tiltDeg, 1, 0.2);
  nodes.push(
    box(
      cs,
      { x0: -4.2, x1: 1.2, y0: -2.6 - drop, y1: -0.6 - drop, z0: 1.2, z1: 5.2, color: C.concreteMid, tex: true, xf },
      "s03b-badfoot",
      env,
    ),
  );
  const a1 = forceArrow3D(cs, v(-1.5, 2.2, 3.2), v(-1.2, -0.4 - drop, 3.2), C.forceLoad, "s03b-f1", Math.min(1, shotLocalFrame / 14), 11);
  if (a1) nodes.push(a1);
  // 5 pulsing red ghost-tower silhouettes rising above the swamp surface so all 5 remaining towers are unmistakably clear
  const blink = 0.55 + 0.45 * Math.sin(absFrame * 0.35);
  [
    [3.8, 5.5],
    [6.6, 8.8],
    [9.4, 12.1],
    [12.2, 15.4],
    [15.0, 18.7],
  ].forEach(([px, pz], pi) => {
    const pad = padRingNode(cs, px, 0.12, pz, 1.35, C.forceLoad, `s03b-pad-${pi}`, blink * 0.8);
    if (pad) nodes.push(pad);
    nodes.push(
      box(
        cs,
        { x0: px - 0.55, x1: px + 0.55, y0: 0.1, y1: 4.8, z0: pz - 0.55, z1: pz + 0.55, color: C.forceLoad, opacity: 0.42 * blink, glow: true },
        `s03b-ghost-${pi}`,
        env,
      ),
    );
  });
  const overlay = screenChip(680, 340, "5 MENARA TERSISA", "Dikejar Tenggat Waktu", C.forceLoad, Math.min(1, shotLocalFrame / 12), "s03b-chip");
  return { nodes, ground, background: C.swampMudDark, overlay };
};

/** S04: Coconut palm roots (S04a), 10-20 cm slab + 1.2 m pipe cutaway (S04b), passive earth pressure bench (S04c), full load-spread lock (S04d). */
export const buildS04World = (cs: CamSpace, absFrame: number, shotId: string, shotLocalFrame: number) => {
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const env = ENV_AHA;

  if (shotId === "S04a") {
    ground.push(atmosphericSky(C.nightSkyTop, C.nightSkyLow, C.swampMudDark, "s04a-bg"));
    const soilTop = texturedPoly(cs, rectY(-40, 40, -25, 45, 0), C.swampGrass, ["grass", "patches"], 51, "s04a-top");
    if (soilTop) ground.push(soilTop);
    const mudSection = texturedNode(
      cs,
      [v(-12, 0, 2.6), v(10, 0, 2.6), v(10, -3.6, 2.6), v(-12, -3.6, 2.6)],
      C.swampMudDark,
      ["sand", "patches"],
      52,
      "s04a-mudcut",
      2.5,
    );
    if (mudSection) nodes.push(mudSection);
    addCoconutPalm(nodes, cs, ENV_DAY, -0.8, 0, 2.2, absFrame, "s04a-palm");
    const w1 = forceArrow3D(cs, v(-6.8, 5.4, 2.2), v(-2.6, 5.2, 2.2), C.forcePassive, "s04a-wind", Math.min(1, shotLocalFrame / 16), 9);
    if (w1) nodes.push(w1);
    const overlay = screenChip(680, 340, "AKAR POHON KELAPA", "Mencengkeram Tanah Lunak", C.accent, Math.min(1, shotLocalFrame / 14), "s04a-chip");
    return { nodes, ground, background: C.nightSkyTop, overlay };
  }

  if (shotId === "S04b") {
    ground.push(atmosphericSky(C.nightSkyTop, C.swampMudDark, C.panelNight, "s04b-bg"));
    const mudWall = texturedNode(
      cs,
      [v(-10, 0.2, 4.8), v(10, 0.2, 4.8), v(10, -4.2, 4.8), v(-10, -4.2, 4.8)],
      C.swampMudDark,
      ["sand", "patches"],
      54,
      "s04b-wall",
      2.5,
    );
    if (mudWall) nodes.push(mudWall);
    addCakarAyamGrid(nodes, cs, env, {
      xVals: [-1.1, 1.4],
      zVals: [0.4, 2.8],
      slabTopY: 0.2,
      slabThick: 0.24,
      pipeDepth: 2.0,
      pipeRadius: 0.6,
      glowMix: 0.3,
      key: "s04b-ca",
    });
    const rev = Math.min(1, shotLocalFrame / 16);
    const rSlab = worldRuler(cs, v(-2.35, 0.22, 0.2), v(-2.35, -0.06, 0.2), "10–20 cm", C.accent, "s04b-rslab", rev);
    const rPipe = worldRuler(cs, v(-1.7, -1.15, -0.35), v(-0.5, -1.15, -0.35), "1,2 meter", C.forcePassive, "s04b-rpipe", rev);
    if (rSlab) nodes.push(rSlab);
    if (rPipe) nodes.push(rPipe);
    return { nodes, ground, background: C.nightSkyTop };
  }

  if (shotId === "S04c") {
    ground.push(atmosphericSky(C.panelNight, C.nightSkyTop, C.panel, "s04c-bg"));
    const labFloor = texturedPoly(cs, rectY(-4, 10, -8, 8, 0), C.concreteDark, ["patches"], 56, "s04c-floor");
    if (labFloor) ground.push(labFloor);
    const labWall = texturedNode(cs, [v(-2, 0, 2.4), v(8, 0, 2.4), v(8, 4.2, 2.4), v(-2, 4.2, 2.4)], C.panel, ["plaster"], 57, "s04c-wall", 2.4);
    if (labWall) nodes.push(labWall);
    addDraftingBench(nodes, cs, ENV_ROOM, 3.0, -0.4, "s04c-bench");
    // Transparent mud tank sorted cleanly behind both concrete pipes
    const mudTank = box(cs, { x0: 2.38, x1: 3.62, y0: 0.79, y1: 1.32, z0: -0.72, z1: -0.04, color: C.swampMudLight, opacity: 0.36 }, "s04c-mudtank", env);
    nodes.push({ ...mudTank, d: mudTank.d + 0.35 });
    const slab = box(cs, { x0: 2.42, x1: 3.58, y0: 1.28, y1: 1.36, z0: -0.68, z1: -0.08, color: C.concreteLight, tex: true }, "s04c-slab", env);
    nodes.push({ ...slab, d: slab.d - 0.12 });
    [2.72, 3.28].forEach((mx, mi) => {
      const p = cylinder(cs, env, v(mx, 0, -0.38), 0.14, 0.84, 1.29, C.concreteMid, `s04c-mp-${mi}`, { seg: 12 });
      if (p) nodes.push({ ...p, d: p.d - 0.08 });
    });
    const prog = Math.min(1, shotLocalFrame / 14);
    const downArr = forceArrow3D(cs, v(3.0, 1.84, -0.38), v(3.0, 1.38, -0.38), C.forceLoad, "s04c-down", prog, 9);
    const passL = forceArrow3D(cs, v(2.24, 1.06, -0.38), v(2.58, 1.06, -0.38), C.forcePassive, "s04c-pl", prog, 9);
    const passR = forceArrow3D(cs, v(3.76, 1.06, -0.38), v(3.42, 1.06, -0.38), C.forcePassive, "s04c-pr", prog, 9);
    [downArr, passL, passR].forEach((n) => n && nodes.push(n));
    // Compact aspect-correct academic citation card flat on front right of bench (100% inside desk!)
    const cite = sourceCardQuad(cs, v(2.62, 0.80, -0.74), v(1.22, 0, 0), v(0, 0, -0.32), "s04c-cite");
    if (cite) nodes.push(cite);
    const overlay = screenChip(680, 340, "TEKANAN TANAH PASIF", "Lumpur Mengunci Pipa Beton", C.forcePassive, prog, "s04c-chip");
    return { nodes, ground, background: C.panelNight, overlay };
  }

  // S04d: Full Cakar Ayam pipe grid glowing cyan-gold locking slab rigid & spreading load evenly
  ground.push(atmosphericSky(C.nightSkyTop, C.swampMudDark, C.panelNight, "s04d-bg"));
  const mudBack = texturedNode(
    cs,
    [v(-18, 0.4, 14), v(20, 0.4, 14), v(20, -6.5, 14), v(-18, -6.5, 14)],
    C.swampMudDark,
    ["sand", "patches"],
    58,
    "s04d-wall",
    2.5,
  );
  if (mudBack) nodes.push(mudBack);
  const lockPulse = 0.55 + 0.45 * Math.sin(absFrame * 0.25);
  addCakarAyamGrid(nodes, cs, env, {
    xVals: [-4.0, -1.2, 1.6, 4.4, 7.2],
    zVals: [1.0, 3.8, 6.6],
    slabTopY: 0.4,
    slabThick: 0.28,
    pipeDepth: 2.2,
    pipeRadius: 0.6,
    glowMix: lockPulse,
    key: "s04d-grid",
  });
  const prog = Math.min(1, shotLocalFrame / 14);
  [-2.6, 1.6, 5.8].forEach((ax, ai) => {
    const upL = forceArrow3D(cs, v(ax, 3.4, 2.4), v(ax, 0.6, 2.4), C.accent, `s04d-load-${ai}`, prog, 10);
    if (upL) nodes.push(upL);
  });
  const lockL = forceArrow3D(cs, v(-7.2, -1.0, 1.2), v(-4.6, -1.0, 1.2), C.forcePassive, "s04d-lockL", prog, 11);
  const lockR = forceArrow3D(cs, v(10.4, -1.0, 1.2), v(7.8, -1.0, 1.2), C.forcePassive, "s04d-lockR", prog, 11);
  if (lockL) nodes.push(lockL);
  if (lockR) nodes.push(lockR);
  const overlay = screenChip(680, 340, "PELAT TETAP KAKU", "Beban Tersebar Merata", C.accent, prog, "s04d-chip");
  return { nodes, ground, background: C.nightSkyTop, overlay };
};

/** S05: Golden-hour Soekarno-Hatta runway & technician (S05a) pulling back to Tol Prof. Sedyatmo gantry (S05b). */
export const buildS05World = (cs: CamSpace, absFrame: number, shotId: string, shotLocalFrame: number) => {
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const env = ENV_GOLD;

  ground.push(atmosphericSky(mixHex(C.skyDeep, C.accentSecondary, 0.35), C.accentSecondary, C.sunLight, "s05-sunset"));
  const grass = texturedPoly(cs, rectY(-80, 80, -65, 130, -0.04), mixHex(C.swampGrass, C.accent, 0.16), ["grass", "patches"], 61, "s05-grass");
  if (grass) ground.push(grass);
  const runway = texturedPoly(cs, rectY(-14, 18, -60, 120, 0), C.asphaltDark, ["patches", "sand"], 62, "s05-runway", 3);
  if (runway) ground.push(runway);
  for (let z = -44; z <= 96; z += 11) {
    const dash = flat(cs, rectY(1.4, 2.6, z, z + 5.5, 0.02), C.runwayLine, `s05-dash-${z}`);
    if (dash) ground.push(dash);
  }
  const crateTop = texturedNode(cs, rectY(-4.4, -3.2, -7.8, -6.8, 0.68), C.woodDesk, ["wood"], 63, "s05-crate-top", 2.4, -0.05);
  if (crateTop) nodes.push(crateTop);
  nodes.push(box(cs, { x0: -4.4, x1: -3.2, y0: 0, y1: 0.68, z0: -7.8, z1: -6.8, color: C.woodDark }, "s05-crate", env));
  nodes.push(box(cs, { x0: -5.8, x1: -5.6, y0: 0, y1: 4.2, z0: -4.1, z1: -3.9, color: C.concreteLight }, "s05-pole", env));
  const sway = Math.sin(absFrame * 0.12) * 0.22;
  const sockNode = texturedNode(
    cs,
    [v(-5.6, 4.1, -4.0), v(-4.0, 3.88 + sway, -3.7), v(-4.0, 3.42 + sway, -3.7), v(-5.6, 3.55, -4.0)],
    C.clothAccent,
    ["fabric"],
    64,
    "s05-sock",
    2.2,
  );
  if (sockNode) nodes.push(sockNode);

  const planeZ = shotId === "S05a" ? 8 + shotLocalFrame * 0.14 : 18 + shotLocalFrame * 0.12;
  addWidebodyAircraft(nodes, ground, cs, env, 3.0, 0, planeZ, "s05-jet");

  // Modern technician with smooth 16-frame card turn & hard hat properly positioned on head
  const techPos = v(-1.6, 0, -6.5);
  const tSh = feetShadow(cs, env, techPos, "s05-tech-sh");
  if (tSh) ground.push(tSh);
  const turnP = Math.min(1, Math.max(0, (shotLocalFrame - 16) / 16));
  const prevTurnP = Math.min(1, Math.max(0, (shotLocalFrame - 17) / 16));
  const faceNow = faceTurn({ x: 0.72, z: 0.68 }, { x: 0.92, z: -0.38 }, turnP);
  const facePrev = shotLocalFrame > 0 ? faceTurn({ x: 0.72, z: 0.68 }, { x: 0.92, z: -0.38 }, prevTurnP) : undefined;
  const tech = figure(cs, techPos, faceNow, { kind: "kamu" }, "s05-tech", renderHardHat, 1, facePrev);
  if (tech) nodes.push(tech);

  if (shotId === "S05a") {
    const rev = Math.min(1, shotLocalFrame / 16);
    const overlay = screenChip(680, 340, "BANDARA SOEKARNO-HATTA", "Dipatenkan di Berbagai Negara", C.accent, rev, "s05a-chip");
    return { nodes, ground, background: C.accentSecondary, overlay };
  }

  // S05b: Green overhead highway gantry "TOL PROF. SEDYATMO" with clean aspect-scaled sign
  nodes.push(box(cs, { x0: -13.6, x1: -12.6, y0: 0, y1: 10.6, z0: 4.0, z1: 5.0, color: C.concreteLight, tex: true }, "s05b-gpL", env));
  nodes.push(box(cs, { x0: 14.6, x1: 15.6, y0: 0, y1: 10.6, z0: 4.0, z1: 5.0, color: C.concreteLight, tex: true }, "s05b-gpR", env));
  nodes.push(box(cs, { x0: -13.6, x1: 15.6, y0: 8.8, y1: 10.6, z0: 4.1, z1: 4.9, color: C.towerSteel }, "s05b-gbeam", env));
  const tollPlaque = worldPlaque(
    cs,
    v(-9.6, 11.9, 3.8),
    v(21.2, 0, 0),
    v(0, -4.4, 0),
    "TOL PROF. SEDYATMO",
    "Akses Bandara Soekarno-Hatta",
    C.accent,
    "s05b-toll",
    C.tollGreen,
    Math.min(1, shotLocalFrame / 14),
    -0.3,
  );
  if (tollPlaque) nodes.push(tollPlaque);

  // Low shrubs off the left grass verge (never crossing the runway asphalt)
  addLowShrub(nodes, cs, -19.5, 0, -24, 2.0, C.swampGrassDark, 33, "s05b-b0");
  addLowShrub(nodes, cs, -16.5, 0, -14, 1.8, C.swampGrassDark, 34, "s05b-b1");
  return { nodes, ground, background: C.accentSecondary };
};
