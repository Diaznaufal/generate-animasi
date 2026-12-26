import React from "react";
import { Easing, interpolate } from "remotion";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import {
  affineTo,
  box,
  castShadow,
  corners,
  cylinder,
  daySky,
  feetShadow,
  flat,
  flatNode,
  quad,
  rectY,
  strokeAt,
  texTf,
  type Env,
  type Node,
} from "./engine";
import { figure, figureWidth, handAt, hipAt, sitFor } from "./person";
import { depthOf, faceTurn, polyPts, project, scale, v, type CamSpace, type Facing, type V3 } from "./proj";

const C = T.c;

export interface WorldState {
  frame: number;
  sceneId: string;
  shotId: string;
  bulbOn: boolean;
  isNight: boolean;
  isGold: boolean;
  isRain: boolean;
  shutterClosed: number; // 0 open .. 1 closed
  doorOpen: number; // 0 closed .. 1 open
  motorProgress: number; // 0 far .. 1 parked .. 2 left
  bubblePhase: number;
  waveAmount: number;
  switchReach: number; // 0 idle .. 1 touching switch
  nursePlace: number; // 0 holding .. 1 placed on table
  older: boolean;
  clockHour: number; // 17, 0, 1
  trafficPhase: number;
}

type TexLayer =
  | "plaster"
  | "stucco"
  | "sand"
  | "wood"
  | "woodV"
  | "grass"
  | "grass2"
  | "patches"
  | "leaf"
  | "stone"
  | "fabric"
  | "slab";

/** Textured world polygon helper: pins Texture.tsx grain to the 3D plane via texTf. */
const texPoly = (
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  key: string,
  seed: number,
  stroke = 0,
): React.ReactNode => {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const shape = (
    <polygon
      points={p}
      fill={fill}
      stroke={stroke ? T.outline : "none"}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  );
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
};

const texPolyNode = (
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  key: string,
  seed: number,
  stroke = 0,
  depthBias = 0,
): Node | null => {
  const el = texPoly(cs, pts, fill, layers, key, seed, stroke);
  if (!el) return null;
  const cx = pts.reduce((s, q) => s + q.x, 0) / pts.length;
  const cy = pts.reduce((s, q) => s + q.y, 0) / pts.length;
  const cz = pts.reduce((s, q) => s + q.z, 0) / pts.length;
  return { d: depthOf(cs, v(cx, cy, cz)) + depthBias, el };
};

/** Night sky backdrop with gentle depth gradient and subtle stars. */
const nightSky = (f: number, isGold: boolean): React.ReactNode[] => {
  const top = isGold ? mixHex(C.skyDeep, C.wallWarm, 0.42) : C.skyDeep;
  const low = isGold ? mixHex(C.sunLight, C.wallWarm, 0.35) : mixHex(C.skyDeep, C.skyTop, 0.36);
  const stars = [
    [160, 260, 2.2],
    [340, 310, 1.8],
    [720, 270, 2.5],
    [910, 360, 2.0],
    [510, 220, 1.7],
    [820, 440, 1.6],
    [230, 420, 1.8],
  ];
  return [
    <g key="nsky">
      <defs>
        <linearGradient id="lbm-nsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.58" stopColor={low} />
          <stop offset="1" stopColor={C.groundShadow} />
        </linearGradient>
      </defs>
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#lbm-nsky)" />
      {!isGold &&
        stars.map(([sx, sy, r], idx) => (
          <circle
            key={idx}
            cx={sx}
            cy={sy}
            r={r}
            fill={C.bulbCore}
            opacity={0.35 + 0.35 * Math.sin(f * 0.05 + idx * 1.9)}
          />
        ))}
    </g>,
  ];
};

/** Analog wall clock mapped flat onto a wall via affineTo (100x100 local space to avoid subpixel SVG text/stroke glitches). */
const wallClockNode = (cs: CamSpace, cx: number, cy: number, z: number, hour: number, key: string, depthBias = 4.2): Node | null => {
  const r = 0.24;
  const tf = affineTo(cs, v(cx - r, cy + r, z), scale(v(r * 2, 0, 0), 1 / 100), scale(v(0, -r * 2, 0), 1 / 100));
  if (!tf) return null;
  const hourAngle = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const hx = 50 + Math.cos(hourAngle) * 24;
  const hy = 50 + Math.sin(hourAngle) * 24;
  return {
    d: depthOf(cs, v(cx, cy, z)) + depthBias,
    el: (
      <g key={key} transform={tf}>
        <circle cx={50} cy={50} r={46} fill={C.billPaper} stroke={T.outline} strokeWidth={4} />
        {[0, 3, 6, 9].map((m) => {
          const a = (m / 12) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={m}
              x1={50 + Math.cos(a) * 34}
              y1={50 + Math.sin(a) * 34}
              x2={50 + Math.cos(a) * 41}
              y2={50 + Math.sin(a) * 41}
              stroke={T.outline}
              strokeWidth={3.5}
            />
          );
        })}
        <line x1={50} y1={50} x2={50} y2={18} stroke={T.outline} strokeWidth={4} strokeLinecap="round" />
        <line x1={50} y1={50} x2={hx} y2={hy} stroke={C.thermosWarm} strokeWidth={5} strokeLinecap="round" />
        <circle cx={50} cy={50} r={4.5} fill={T.outline} />
      </g>
    ),
  };
};

/** Wall sign mapped flat onto a 300x68 local surface via affineTo so Chromium renders crisp typography. */
const flatSignNode = (
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  title: string,
  subText: string,
  bg: string,
  fg: string,
  key: string,
  depthBias = 0,
): Node | null => {
  const W_BOX = 300;
  const H_BOX = 68;
  const tf = affineTo(cs, o, scale(U, 1 / W_BOX), scale(V, 1 / H_BOX));
  if (!tf) return null;
  const mid = v(o.x + (U.x + V.x) * 0.5, o.y + (U.y + V.y) * 0.5, o.z + (U.z + V.z) * 0.5);
  return {
    d: depthOf(cs, mid) + depthBias,
    el: (
      <g key={key} transform={tf}>
        <rect x={0} y={0} width={W_BOX} height={H_BOX} rx={8} fill={bg} stroke={T.outline} strokeWidth={4} />
        <text
          x={W_BOX / 2}
          y={subText ? 34 : 44}
          textAnchor="middle"
          fill={fg}
          fontFamily={T.font}
          fontWeight={800}
          fontSize={24}
        >
          {title}
        </text>
        {subText && (
          <text
            x={W_BOX / 2}
            y={58}
            textAnchor="middle"
            fill={fg}
            opacity={0.88}
            fontFamily={T.font}
            fontWeight={700}
            fontSize={16}
          >
            {subText}
          </text>
        )}
      </g>
    ),
  };
};

/** Stylized roadside tree (trunk cylinder + layered foliage). */
const treeNodes = (cs: CamSpace, env: Env, x: number, z: number, h: number, key: string): Node[] => {
  const out: Node[] = [];
  const trunk = cylinder(cs, env, v(x, 0, z), 0.18, 0, h * 0.58, C.woodDoor, `${key}-tr`, { seg: 10 });
  if (trunk) out.push(trunk);
  const c1 = project(cs, v(x, h * 0.72, z));
  if (c1) {
    const r = (cs.cam.f * (h * 0.34)) / c1.z;
    const fill = mixHex(C.roadFoliage, env.mode === "room" ? C.shadeCool : C.sunLight, env.mode === "room" ? 0.35 : 0.15);
    const sw = strokeAt(cs, c1.z);
    const shape = (
      <g>
        <circle cx={c1.x - r * 0.45} cy={c1.y + r * 0.18} r={r * 0.72} fill={fill} stroke={T.outline} strokeWidth={sw} />
        <circle cx={c1.x + r * 0.48} cy={c1.y + r * 0.14} r={r * 0.68} fill={fill} stroke={T.outline} strokeWidth={sw} />
        <circle cx={c1.x} cy={c1.y - r * 0.2} r={r * 0.84} fill={mixHex(fill, C.sunLight, 0.12)} stroke={T.outline} strokeWidth={sw} />
      </g>
    );
    out.push({
      d: c1.z,
      el: <TexOver key={`${key}-lv`} seed={key.length * 13} shape={shape} layers={["leaf"]} />,
    });
  }
  return out;
};

/** Foreground roadside grass clump projected into 3D space. */
const grassNode = (cs: CamSpace, x: number, z: number, scaleM: number, f: number, key: string): Node | null => {
  const p = project(cs, v(x, 0, z));
  if (!p) return null;
  const h = (cs.cam.f * scaleM) / p.z;
  const sway = Math.sin(f * 0.05 + x * 2.1) * h * 0.08;
  const col = mixHex(C.roadFoliage, C.groundShadow, 0.25);
  const sw = Math.max(1.2, strokeAt(cs, p.z) * 0.7);
  const shape = (
    <path
      d={`M${(p.x - h * 0.42).toFixed(1)} ${p.y.toFixed(1)} Q${(p.x - h * 0.25 + sway).toFixed(1)} ${(p.y - h * 0.85).toFixed(1)} ${(p.x - h * 0.1 + sway).toFixed(1)} ${(p.y - h).toFixed(1)} L${p.x.toFixed(1)} ${(p.y - h * 0.45).toFixed(1)} Q${(p.x + h * 0.15 + sway).toFixed(1)} ${(p.y - h * 0.95).toFixed(1)} ${(p.x + h * 0.3 + sway).toFixed(1)} ${(p.y - h * 0.88).toFixed(1)} L${(p.x + h * 0.42).toFixed(1)} ${p.y.toFixed(1)} Z`}
      fill={col}
      stroke={T.outline}
      strokeWidth={sw}
      strokeLinejoin="round"
    />
  );
  return {
    d: p.z,
    el: <TexOver key={key} seed={Math.abs(Math.round(x * 17))} shape={shape} layers={["grass", "grass2"]} />,
  };
};

/** Stylized 3D motorcycle (two tires, body, seat, handlebar, headlight). */
const motorcycleNodes = (cs: CamSpace, env: Env, cx: number, cz: number, lightOn: boolean, key: string): Node[] => {
  const out: Node[] = [];
  out.push(
    box(
      cs,
      { x0: cx - 0.72, x1: cx + 0.68, y0: 0.42, y1: 0.86, z0: cz - 0.22, z1: cz + 0.22, color: C.crowdA },
      `${key}-body`,
      env,
    ),
  );
  const frontW = cylinder(cs, env, v(cx - 0.58, 0, cz), 0.28, 0.04, 0.56, C.waterTub, `${key}-wf`, { seg: 12 });
  const rearW = cylinder(cs, env, v(cx + 0.55, 0, cz), 0.28, 0.04, 0.56, C.waterTub, `${key}-wr`, { seg: 12 });
  if (frontW) out.push(frontW);
  if (rearW) out.push(rearW);
  out.push(
    box(
      cs,
      { x0: cx - 0.62, x1: cx - 0.46, y0: 0.86, y1: 1.12, z0: cz - 0.34, z1: cz + 0.34, color: C.zincRoof },
      `${key}-bar`,
      env,
    ),
  );
  if (lightOn) {
    const hl = project(cs, v(cx - 0.72, 0.94, cz));
    if (hl) {
      const r = Math.max(8, (cs.cam.f * 0.14) / hl.z);
      out.push({
        d: hl.z - 0.05,
        el: (
          <g key={`${key}-hl`}>
            <circle cx={hl.x} cy={hl.y} r={r * 4.2} fill="url(#lbm-bulb-halo)" opacity={0.75} />
            <circle cx={hl.x} cy={hl.y} r={r} fill={C.bulbCore} stroke={T.outline} strokeWidth={1.8} />
          </g>
        ),
      });
    }
  }
  return out;
};

/** Rain curtain streaks in screen space for S04. */
const rainOverlay = (f: number, count = 48): React.ReactNode => (
  <g key="rain-curtain" opacity={0.36}>
    {Array.from({ length: count }, (_, i) => {
      const seed = i * 97.3;
      const rx = ((seed * 31.7 + f * 3.5) % 1240) - 80;
      const ry = ((seed * 53.1 + f * 38) % 2100) - 120;
      const len = 58 + (i % 4) * 18;
      return (
        <line
          key={i}
          x1={rx}
          y1={ry}
          x2={rx - len * 0.22}
          y2={ry + len}
          stroke={C.rainStreak}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/** Floating warm steam wisps rising above a world point (porridge thermos, warm tea). */
const steamNode = (cs: CamSpace, pos: V3, f: number, key: string): Node | null => {
  const p = project(cs, pos);
  if (!p) return null;
  const s = (cs.cam.f * 0.28) / p.z;
  return {
    d: p.z - 0.02,
    el: (
      <g key={key} opacity={0.62}>
        {[0, 1, 2].map((i) => {
          const ph = (f * 0.025 + i * 0.33) % 1;
          const dy = ph * s * 1.4;
          const dx = Math.sin(ph * Math.PI * 2 + i) * s * 0.22;
          return (
            <path
              key={i}
              d={`M${(p.x + (i - 1) * s * 0.25).toFixed(1)} ${(p.y - dy * 0.4).toFixed(1)} Q${(p.x + dx + (i - 1) * s * 0.25).toFixed(1)} ${(p.y - dy).toFixed(1)} ${(p.x - dx * 0.5 + (i - 1) * s * 0.25).toFixed(1)} ${(p.y - dy - s * 0.5).toFixed(1)}`}
              fill="none"
              stroke={C.bulbCore}
              strokeWidth={Math.max(2, s * 0.08)}
              strokeLinecap="round"
              opacity={Math.sin(ph * Math.PI) * 0.8}
            />
          );
        })}
      </g>
    ),
  };
};

/** Shared warm tungsten glow gradient defs for PovFrame. */
export const WORLD_DEFS = (
  <>
    <radialGradient id="lbm-bulb-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={C.bulbCore} stopOpacity={0.95} />
      <stop offset="30%" stopColor={C.lampWarm} stopOpacity={0.55} />
      <stop offset="70%" stopColor={C.lampWarm} stopOpacity={0.18} />
      <stop offset="100%" stopColor={C.lampWarm} stopOpacity={0} />
    </radialGradient>
    <radialGradient id="lbm-floor-pool" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={C.lampWarm} stopOpacity={0.42} />
      <stop offset="65%" stopColor={C.lampWarm} stopOpacity={0.16} />
      <stop offset="100%" stopColor={C.lampWarm} stopOpacity={0} />
    </radialGradient>
  </>
);

/** Set A + Set B: Roadside, Pak Wawan's Workshop, Opposite Workshop. */
export const buildRoadsideSet = (
  cs: CamSpace,
  st: WorldState,
): { ground: React.ReactNode[]; nodes: Node[]; env: Env; overlay?: React.ReactNode } => {
  const env: Env = st.isNight
    ? {
        mode: "room",
        light: v(0.15, 0.92, -0.35),
        warm: st.bulbOn ? C.lampWarm : C.rainStreak,
        warmAmt: st.bulbOn ? (st.isGold ? 0.24 : 0.14) : 0.03,
        fog: { near: 13, span: 18, max: 0.42, color: C.groundShadow },
      }
    : {
        mode: "sun",
        light: v(-0.55, 0.65, 0.52),
        warm: C.sunLight,
        fog: { near: 14, span: 20, max: 0.3, color: C.skyLow },
      };

  const ground: React.ReactNode[] = [];
  if (!st.isNight) {
    ground.push(...daySky(cs, st.frame, env.light, "road-dsky"));
  } else {
    ground.push(...nightSky(st.frame, st.isGold));
  }

  // Far ground strip + road asphalt + workshop cement pad with pinned Texture.tsx layers
  const roadCol = st.isRain ? C.asphaltWet : st.isNight ? mixHex(C.asphaltWet, C.asphaltDry, 0.35) : C.asphaltDry;
  const shoulderCol = st.isNight ? mixHex(C.floorCement, C.groundShadow, 0.45) : C.floorCement;
  ground.push(
    texPoly(cs, rectY(-18, 18, -8, 22, -0.02), shoulderCol, ["sand", "patches"], "gnd-far", 11),
    texPoly(cs, rectY(-18, 18, 0, 7.6, 0), roadCol, ["stone", "patches"], "gnd-asphalt", 23, 0),
  );
  // Dashed centre road line
  for (let x = -12; x <= 12; x += 2.6) {
    ground.push(flat(cs, rectY(x, x + 1.3, 3.68, 3.92, 0.015), C.billPaper, `dash-${x}`, 0, st.isNight ? 0.48 : 0.75));
  }
  const floorCol = st.isNight
    ? mixHex(C.floorCement, st.bulbOn ? C.lampWarm : C.groundShadow, st.bulbOn ? 0.16 : 0.42)
    : C.floorCement;
  ground.push(texPoly(cs, rectY(-3.3, 3.3, -3.3, -0.35, 0.08), floorCol, ["stone", "patches"], "wk-floor", 31, 2));

  // Soft radial light pool on cement floor when bulb is ON
  if (st.bulbOn) {
    const pool = project(cs, v(0.0, 0.1, -1.65));
    if (pool) {
      const rx = (cs.cam.f * 3.1) / pool.z;
      const ry = rx * 0.44;
      ground.push(
        <ellipse
          key="bulb-floor-pool"
          cx={pool.x}
          cy={pool.y}
          rx={rx}
          ry={ry}
          fill="url(#lbm-floor-pool)"
          opacity={st.isGold ? 1.0 : 0.78}
        />,
      );
    }
  }

  const nodes: Node[] = [];

  // Roadside trees behind opposite shop
  for (const [tx, tz, th, k] of [
    [-5.8, 12.6, 4.4, "tr1"],
    [5.2, 13.0, 4.8, "tr2"],
    [-1.2, 14.5, 4.2, "tr3"],
    [2.8, 14.2, 4.6, "tr4"],
  ] as [number, number, number, string][]) {
    nodes.push(...treeNodes(cs, env, tx, tz, th, k));
  }

  // Opposite workshop (z = 8.4 .. 11.4)
  const oppWallCol = st.isNight ? C.wallNight : C.wallLight;
  nodes.push(
    box(cs, { x0: -3.0, x1: 3.0, y0: 0.05, y1: 3.1, z0: 8.4, z1: 11.4, color: oppWallCol, tex: true }, "opp-shop", env),
    box(cs, { x0: -3.25, x1: 3.25, y0: 3.05, y1: 3.28, z0: 7.75, z1: 11.55, color: C.zincRoof }, "opp-roof", env),
  );
  const shutterBottom = interpolate(st.shutterClosed, [0, 1], [2.15, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  nodes.push(
    box(cs, { x0: -1.75, x1: 1.75, y0: shutterBottom, y1: 2.38, z0: 8.32, z1: 8.42, color: C.zincRoof }, "opp-shutter", env),
  );
  if (st.shutterClosed < 0.95) {
    const darkDoor = flatNode(
      cs,
      quad(v(-1.7, 0.08, 8.38), v(3.4, 0, 0), v(0, 2.28, 0), 0, 1, 0, 1),
      C.groundShadow,
      "opp-door-dark",
      1,
    );
    if (darkDoor) nodes.push(darkDoor);
  }
  // Opposite workshop sign: left-to-right when viewed from z < 8 looking toward +z is +x!
  const oppSign = flatSignNode(
    cs,
    v(-1.65, 2.98, 8.28),
    v(3.3, 0, 0),
    v(0, -0.52, 0),
    "TAMBAL BAN",
    st.shutterClosed > 0.6 ? "TUTUP 17.00" : "BUKA",
    T.panel,
    C.billPaper,
    "opp-sign",
    -0.5,
  );
  if (oppSign) nodes.push(oppSign);

  // Pak Wawan's workshop walls (positive depthBias = always drawn BEHIND furniture, switch, clock, and actors!)
  const wkWallCol = st.isNight
    ? mixHex(C.wallLight, st.bulbOn ? C.lampWarm : C.wallNight, st.bulbOn ? 0.16 : 0.6)
    : C.wallLight;
  const backWall = texPolyNode(
    cs,
    [v(-3.2, 0.08, -3.2), v(3.2, 0.08, -3.2), v(3.2, 3.05, -3.2), v(-3.2, 3.05, -3.2)],
    wkWallCol,
    ["plaster", "stucco"],
    "wk-back-wall",
    41,
    2.2,
    5.0,
  );
  if (backWall) nodes.push(backWall);

  const leftWall = texPolyNode(
    cs,
    [v(-3.2, 0.08, -3.2), v(-3.2, 0.08, -0.5), v(-3.2, 2.65, -0.5), v(-3.2, 3.05, -3.2)],
    mixHex(wkWallCol, C.shadeCool, 0.15),
    ["plaster"],
    "wk-left-wall",
    43,
    2.2,
    4.8,
  );
  if (leftWall) nodes.push(leftWall);

  const doorNode = texPolyNode(
    cs,
    [v(-0.75, 0.08, -3.17), v(0.25, 0.08, -3.17), v(0.25, 2.05, -3.17), v(-0.75, 2.05, -3.17)],
    C.woodDoor,
    ["woodV"],
    "wk-door",
    47,
    2.2,
    4.5,
  );
  if (doorNode) nodes.push(doorNode);

  // Timber porch pillars
  nodes.push(
    box(cs, { x0: -3.12, x1: -2.94, y0: 0.08, y1: 2.58, z0: -0.62, z1: -0.44, color: C.woodDoor }, "wk-post-l", env),
    box(cs, { x0: 2.94, x1: 3.12, y0: 0.08, y1: 2.58, z0: -0.62, z1: -0.44, color: C.woodDoor }, "wk-post-r", env),
  );

  // Sloped corrugated zinc roof (only rendered when camera is outside or below roof so near-plane clipping never streaks across close-ups)
  if (cs.cam.pos.z > -0.8 || st.shotId === "S04_2_SakelarPadam" || st.shotId === "S02_1_BangkuBakAir") {
    const roofNode = flatNode(
      cs,
      [v(-3.35, 2.58, -0.35), v(3.35, 2.58, -0.35), v(3.35, 3.08, -3.3), v(-3.35, 3.08, -3.3)],
      C.zincRoof,
      "wk-roof",
      2.2,
    );
    if (roofNode) {
      roofNode.d += 3.5;
      nodes.push(roofNode);
    }
  }
  if (cs.cam.pos.z > 0.2) {
    nodes.push(
      box(cs, { x0: -3.35, x1: 3.35, y0: 2.48, y1: 2.60, z0: -0.40, z1: -0.30, color: C.woodDoor }, "wk-fascia", env),
    );
    // Pak Wawan's sign: viewed from z > 0 looking toward -z, left-to-right on screen is -x!
    const wkSign = flatSignNode(
      cs,
      v(1.45, 2.94, -0.25),
      v(-2.9, 0, 0),
      v(0, -0.44, 0),
      "TAMBAL BAN",
      "BUKA MALAM",
      T.panel,
      C.lampWarm,
      "wk-sign",
      -0.3,
    );
    if (wkSign) nodes.push(wkSign);
  }

  // Wall clock (0.65, 1.95, -3.14) & wall switch (1.25, 1.32, -3.14) pinned in front of back wall (+4.2/+3.8)
  const clk = wallClockNode(cs, 0.65, 1.95, -3.14, st.clockHour, "wk-clock", 4.2);
  if (clk) nodes.push(clk);

  const swPlate = box(
    cs,
    { x0: 1.15, x1: 1.35, y0: 1.22, y1: 1.42, z0: -3.18, z1: -3.12, color: C.billPaper },
    "wk-switch-plate",
    env,
  );
  swPlate.d += 3.8;
  const swRocker = box(
    cs,
    {
      x0: 1.21,
      x1: 1.29,
      y0: st.bulbOn ? 1.31 : 1.26,
      y1: st.bulbOn ? 1.37 : 1.32,
      z0: -3.13,
      z1: -3.08,
      color: st.bulbOn ? C.lampWarm : C.zincRoof,
      glow: st.bulbOn,
    },
    "wk-switch-rocker",
    env,
  );
  swRocker.d += 3.6;
  nodes.push(swPlate, swRocker);

  // Hanging yellow tungsten bulb at (0.0, 2.38, -1.65) with smooth warm radial gradient halo!
  const bulbTop = project(cs, v(0.0, 2.82, -1.65));
  const bulbPos = project(cs, v(0.0, 2.38, -1.65));
  if (bulbTop && bulbPos && bulbPos.z > 0.6) {
    const br = Math.max(8, (cs.cam.f * 0.11) / bulbPos.z);
    const swing = st.shotId === "S05_3_BohlamPadam3Malam" ? Math.sin(st.frame * 0.06) * 8 : 0;
    nodes.push({
      d: bulbPos.z,
      el: (
        <g key="wk-bulb">
          <line x1={bulbTop.x} y1={bulbTop.y} x2={bulbPos.x + swing} y2={bulbPos.y} stroke={T.outline} strokeWidth={3} />
          {st.bulbOn && (
            <circle cx={bulbPos.x + swing} cy={bulbPos.y} r={br * 7.0} fill="url(#lbm-bulb-halo)" opacity={st.isGold ? 1.0 : 0.85} />
          )}
          <circle
            cx={bulbPos.x + swing}
            cy={bulbPos.y}
            r={br}
            fill={st.bulbOn ? C.bulbCore : C.zincRoof}
            stroke={T.outline}
            strokeWidth={2.2}
          />
        </g>
      ),
    });
  }

  // Long wooden bench (x: -1.4..0.4, seat y = 0.45, z: -2.45..-1.95)
  const benchTop = texPolyNode(cs, rectY(-1.4, 0.4, -2.45, -1.95, 0.45), C.woodBench, ["wood"], "bench-top", 53, 2, 0.4);
  if (benchTop) nodes.push(benchTop);
  const benchPlank = box(cs, { x0: -1.4, x1: 0.4, y0: 0.38, y1: 0.45, z0: -2.45, z1: -1.95, color: C.woodBench }, "bench-plank", env);
  benchPlank.d += 0.45;
  const bLegL = box(cs, { x0: -1.32, x1: -1.18, y0: 0.08, y1: 0.38, z0: -2.40, z1: -2.00, color: C.woodDoor }, "bench-leg-l", env);
  bLegL.d += 0.5;
  const bLegR = box(cs, { x0: 0.18, x1: 0.32, y0: 0.08, y1: 0.38, z0: -2.40, z1: -2.00, color: C.woodDoor }, "bench-leg-r", env);
  bLegR.d += 0.5;
  nodes.push(benchPlank, bLegL, bLegR);

  const ragNode = texPolyNode(
    cs,
    [v(0.05, 0.46, -2.32), v(0.34, 0.46, -2.32), v(0.36, 0.46, -2.02), v(0.08, 0.46, -2.02)],
    C.thermosWarm,
    ["fabric"],
    "bench-rag",
    59,
    1.5,
    0.35,
  );
  if (ragNode) nodes.push(ragNode);

  // Black rubber water tub at (1.15, 0.08..0.50, -1.35)
  const tub = cylinder(cs, env, v(1.15, 0.08, -1.35), 0.38, 0.08, 0.50, C.waterTub, "water-tub", {
    top: C.waterSurface,
    seg: 16,
  });
  if (tub) nodes.push(tub);
  const tubTop = project(cs, v(1.15, 0.51, -1.35));
  if (tubTop && tubTop.z > 0.5) {
    const r = (cs.cam.f * 0.26) / tubTop.z;
    const rip = 0.4 + 0.45 * ((st.frame * 0.03) % 1);
    nodes.push({
      d: tubTop.z - 0.02,
      el: (
        <g key="tub-ripples">
          <ellipse cx={tubTop.x} cy={tubTop.y} rx={r * rip} ry={r * rip * 0.42} fill="none" stroke={C.bulbCore} strokeWidth={2} opacity={0.48 * (1 - rip * 0.5)} />
          {st.bubblePhase > 0 &&
            [0, 1, 2, 3, 4].map((bi) => {
              const bp = (st.bubblePhase + bi * 0.21) % 1;
              return (
                <circle
                  key={bi}
                  cx={tubTop.x + (bi - 2) * r * 0.22}
                  cy={tubTop.y - bp * r * 0.75}
                  r={Math.max(3, r * 0.1 * (1 - bp * 0.4))}
                  fill={C.bulbCore}
                  stroke={T.outline}
                  strokeWidth={1.2}
                  opacity={0.88 * (1 - bp * 0.3)}
                />
              );
            })}
        </g>
      ),
    });
  }

  // Old compressor box on left
  nodes.push(
    box(cs, { x0: -2.65, x1: -2.05, y0: 0.08, y1: 0.62, z0: -2.65, z1: -2.05, color: C.skyTop }, "compressor", env),
  );

  // Corner wooden table (1.50..2.20, h=0.76, z=-2.78..-2.12)
  const tableTop = texPolyNode(cs, rectY(1.50, 2.20, -2.78, -2.12, 0.76), C.woodBench, ["wood"], "corner-table-top", 61, 1.8);
  if (tableTop) nodes.push(tableTop);
  nodes.push(
    box(cs, { x0: 1.50, x1: 2.20, y0: 0.70, y1: 0.76, z0: -2.78, z1: -2.12, color: C.woodBench }, "corner-table-slab", env),
    box(cs, { x0: 1.54, x1: 1.64, y0: 0.08, y1: 0.70, z0: -2.74, z1: -2.64, color: C.woodDoor }, "ct-leg1", env),
    box(cs, { x0: 2.06, x1: 2.16, y0: 0.08, y1: 0.70, z0: -2.74, z1: -2.64, color: C.woodDoor }, "ct-leg2", env),
    box(cs, { x0: 1.54, x1: 1.64, y0: 0.08, y1: 0.70, z0: -2.26, z1: -2.16, color: C.woodDoor }, "ct-leg3", env),
    box(cs, { x0: 2.06, x1: 2.16, y0: 0.08, y1: 0.70, z0: -2.26, z1: -2.16, color: C.woodDoor }, "ct-leg4", env),
  );

  // Electric bill paper (affineTo flat on 100x100 surface) + cold glass of tea
  const billTf = affineTo(cs, v(1.58, 0.77, -2.62), scale(v(0.28, 0, 0), 1 / 100), scale(v(0, 0, 0.34), 1 / 100));
  if (billTf) {
    nodes.push({
      d: depthOf(cs, v(1.72, 0.77, -2.45)) - 0.05,
      el: (
        <g key="bill-paper" transform={billTf}>
          <rect x={0} y={0} width={100} height={100} fill={C.billPaper} stroke={T.outline} strokeWidth={4} />
          <line x1={14} y1={24} x2={86} y2={24} stroke={C.thermosWarm} strokeWidth={7} />
          <line x1={14} y1={46} x2={78} y2={46} stroke={T.outline} strokeWidth={4.5} opacity={0.6} />
          <line x1={14} y1={64} x2={68} y2={64} stroke={T.outline} strokeWidth={4.5} opacity={0.6} />
          <line x1={14} y1={82} x2={82} y2={82} stroke={T.outline} strokeWidth={5} />
        </g>
      ),
    });
  }
  const teaGlass = cylinder(cs, env, v(2.02, 0.76, -2.38), 0.055, 0.76, 0.90, C.woodDoor, "tea-glass", {
    top: C.wallWarm,
    seg: 12,
  });
  if (teaGlass) nodes.push(teaGlass);

  // Foreground roadside grass tufts
  for (const [gx, gz, gh, k] of [
    [-3.4, -0.15, 0.32, "gr1"],
    [3.4, -0.18, 0.36, "gr2"],
    [-4.8, 0.85, 0.30, "gr3"],
    [4.6, 1.35, 0.34, "gr4"],
    [-2.4, 7.85, 0.32, "gr5"],
    [2.6, 7.85, 0.34, "gr6"],
  ] as [number, number, number, string][]) {
    const gn = grassNode(cs, gx, gz, gh, st.frame, k);
    if (gn) nodes.push(gn);
  }

  // ---- Cast & scene-specific props ----
  const breathe = Math.sin(st.frame * 0.07) * 2.5;
  const seatSit = sitFor(0.45);

  if (st.shotId === "S01_1_SeberangTutup") {
    const ownerPos = v(1.9, 0.08, 7.95);
    ground.push(feetShadow(cs, env, ownerPos, "sh-opp"));
    const own = figure(
      cs,
      ownerPos,
      { x: -0.4, z: 0.9 },
      { kind: "crowd", shirt: C.crowdB, lean: 4, bob: breathe },
      "actor-opp",
    );
    if (own) nodes.push(own);
  }

  if (st.shotId === "S01_2_BohlamWawan" || st.sceneId === "S02_Rutinitas_Sepi") {
    const pPos = v(-0.5, 0.08, -2.15);
    ground.push(feetShadow(cs, env, pPos, "sh-wawan"));
    const wawan = figure(
      cs,
      pPos,
      { x: 0.15, z: 0.98 },
      { kind: "kamu", sit: seatSit, tilt: 3, bob: breathe * 0.5 },
      "actor-wawan-sit",
    );
    if (wawan) nodes.push(wawan);
  }

  if (st.sceneId === "S03_Menolong_Malam") {
    const mx =
      st.shotId === "S03_1_SorotMotorMasuk"
        ? interpolate(st.motorProgress, [0, 1], [3.6, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : st.shotId === "S03_2_BakAirMelambai"
          ? 0.25
          : interpolate(st.motorProgress, [1, 2], [0.45, -6.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const mz = st.shotId === "S03_3_SeberangGelap" ? 2.4 : 0.35;
    nodes.push(...motorcycleNodes(cs, env, mx, mz, true, "moto-worker"));

    if (st.shotId !== "S03_3_SeberangGelap") {
      const wPos = st.shotId === "S03_1_SorotMotorMasuk" ? v(mx + 0.45, 0.08, mz - 0.55) : v(-0.15, 0.08, -0.75);
      ground.push(feetShadow(cs, env, wPos, "sh-worker"));
      const worker = figure(
        cs,
        wPos,
        { x: 0.55, z: -0.82 },
        {
          kind: "crowd",
          shirt: C.crowdA,
          walk: st.shotId === "S03_1_SorotMotorMasuk" ? st.frame * 0.25 : 0,
          lean: st.shotId === "S03_1_SorotMotorMasuk" ? 8 : 2,
          tilt: st.waveAmount > 0.3 ? -5 : 3,
        },
        "actor-worker",
      );
      if (worker) nodes.push(worker);
    }

    const turnP = Easing.bezier(0.33, 0, 0.67, 1)(Math.min(1, Math.max(0, st.motorProgress * 1.6 - 0.3)));
    const prevTurnP = Easing.bezier(0.33, 0, 0.67, 1)(Math.min(1, Math.max(0, (st.motorProgress - 0.02) * 1.6 - 0.3)));
    const faceNow: Facing =
      st.shotId === "S03_1_SorotMotorMasuk"
        ? faceTurn({ x: 0.0, z: 1.0 }, { x: 0.9, z: 0.45 }, turnP)
        : { x: 0.75, z: 0.65 };
    const faceWas: Facing | undefined =
      st.shotId === "S03_1_SorotMotorMasuk"
        ? faceTurn({ x: 0.0, z: 1.0 }, { x: 0.9, z: 0.45 }, prevTurnP)
        : undefined;
    // Slightly left in S03.1 so Pak Wawan frames left-third over-the-shoulder while motorcycle enters right-center!
    const pPos = st.shotId === "S03_1_SorotMotorMasuk" ? v(-0.82, 0.08, -1.78) : v(0.62, 0.08, -1.72);
    ground.push(feetShadow(cs, env, pPos, "sh-wawan-s3"));
    const fw = figureWidth(cs, pPos, faceNow, faceWas);
    const tubTarget = handAt(cs, pPos, v(1.15, 0.48, -1.35), 0, false, fw) ?? { x: 110, y: -230 };
    const waveHand = {
      x: 118 + Math.sin(st.frame * 0.25) * 16 * st.waveAmount,
      y: -425 - st.waveAmount * 20,
    };
    const wawan = figure(
      cs,
      pPos,
      faceNow,
      {
        kind: "kamu",
        lean: st.shotId === "S03_2_BakAirMelambai" && st.waveAmount < 0.3 ? 10 : 2,
        handR: st.shotId === "S03_2_BakAirMelambai" ? (st.waveAmount > 0.35 ? waveHand : tubTarget) : undefined,
        handL: st.shotId === "S03_2_BakAirMelambai" && st.waveAmount < 0.35 ? { x: tubTarget.x - 40, y: tubTarget.y } : undefined,
        tilt: st.waveAmount > 0.35 ? -6 : 4,
      },
      "actor-wawan-s3",
      undefined,
      1,
      faceWas,
    );
    if (wawan) nodes.push(wawan);
  }

  if (st.sceneId === "S04_Keraguan_Hujan") {
    const pPos = v(0.68, 0.08, -2.55);
    ground.push(feetShadow(cs, env, pPos, "sh-wawan-s4"));
    const swTarget = handAt(cs, pPos, v(1.25, 1.32, -3.12), 0, false) ?? { x: 115, y: -395 };
    const handR =
      st.switchReach > 0.02
        ? {
            x: 84 + (swTarget.x - 84) * st.switchReach,
            y: -272 + (swTarget.y + 272) * st.switchReach,
          }
        : undefined;
    const wawan = figure(
      cs,
      pPos,
      st.bulbOn ? { x: 0.45, z: -0.9 } : { x: 0.15, z: 0.98 },
      {
        kind: "kamu",
        lean: st.bulbOn ? 3 : -2,
        tilt: st.bulbOn ? 4 : 9,
        handR,
        bob: breathe * 0.4,
      },
      "actor-wawan-s4",
    );
    if (wawan) nodes.push(wawan);
  }

  if (st.shotId === "S05_1_Kartu12Tahun") {
    const car1X = ((st.trafficPhase * 16) % 24) - 12;
    const car2X = 12 - ((st.trafficPhase * 13 + 7) % 24);
    nodes.push(
      box(cs, { x0: car1X - 1.4, x1: car1X + 1.4, y0: 0.18, y1: 1.25, z0: 1.2, z1: 2.8, color: C.crowdA }, "car-1", env),
      box(cs, { x0: car2X - 1.5, x1: car2X + 1.5, y0: 0.18, y1: 1.35, z0: 4.5, z1: 6.1, color: C.wallWarm }, "car-2", env),
    );
  }

  if (st.shotId === "S07_1_SakelarMenyala") {
    // Neighbor stands cleanly left of switch so camera sees reaching arm + wall switch + glowing bulb!
    const nPos = v(0.82, 0.08, -2.86);
    ground.push(feetShadow(cs, env, nPos, "sh-nbr-sw"));
    const swTarget = handAt(cs, nPos, v(1.25, 1.32, -3.12), 0, false) ?? { x: 110, y: -395 };
    const handR = {
      x: 84 + (swTarget.x - 84) * st.switchReach,
      y: -272 + (swTarget.y + 272) * st.switchReach,
    };
    const nbr = figure(
      cs,
      nPos,
      { x: 0.48, z: -0.88 },
      { kind: "crowd", shirt: C.crowdA, handR, lean: 4 },
      "actor-nbr-switch",
    );
    if (nbr) nodes.push(nbr);
  }

  if (st.shotId === "S07_2_BangkuPenuhPayoff") {
    // All 4 figures cleanly spaced around the wooden bench under the warm glowing yellow bulb!
    const fPos = v(-1.18, 0.08, -2.15);
    const wPos = v(-0.48, 0.08, -2.15);
    const nPos = v(0.22, 0.08, -2.15);
    const gPos = v(1.38, 0.08, -2.15);
    ground.push(
      feetShadow(cs, env, wPos, "sh-p1"),
      feetShadow(cs, env, fPos, "sh-p2"),
      feetShadow(cs, env, nPos, "sh-p3"),
      feetShadow(cs, env, gPos, "sh-p4"),
    );
    const worker = figure(
      cs,
      fPos,
      { x: 0.45, z: 0.88 },
      { kind: "crowd", shirt: C.crowdA, sit: seatSit, tilt: 5, bob: breathe * 0.5 },
      "actor-payoff-worker",
    );
    const wawan = figure(
      cs,
      wPos,
      { x: 0.15, z: 0.98 },
      { kind: "kamu", sit: seatSit, tilt: -3, bob: breathe * 0.4 },
      "actor-payoff-wawan",
    );
    const nurse = figure(
      cs,
      nPos,
      { x: -0.35, z: 0.92 },
      { kind: "istri", sit: seatSit, tilt: -5, bob: breathe * 0.45 },
      "actor-payoff-nurse",
    );
    const guest = figure(
      cs,
      gPos,
      { x: -0.75, z: 0.65 },
      { kind: "crowd", shirt: C.crowdB, lean: 4, bob: breathe * 0.4 },
      "actor-payoff-guest",
    );
    if (worker) nodes.push(worker);
    if (wawan) nodes.push(wawan);
    if (nurse) nodes.push(nurse);
    if (guest) nodes.push(guest);

    const stm = steamNode(cs, v(2.02, 0.92, -2.38), st.frame, "payoff-tea-steam");
    if (stm) nodes.push(stm);
  }

  ground.push(
    castShadow(
      cs,
      env,
      corners({ x0: -1.4, x1: 0.4, y0: 0.08, y1: 0.45, z0: -2.45, z1: -1.95, color: C.woodBench }),
      "csh-bench",
      0.08,
      0.22,
    ),
  );

  nodes.sort((a, b) => b.d - a.d);

  // Untextured screen-space overlays (rain curtain; 3 MALAM badge; 12 TAHUN time-leap card)
  let overlay: React.ReactNode = undefined;
  if (st.isRain) {
    overlay = rainOverlay(st.frame);
  } else if (st.shotId === "S02_2_AspalSepi3Malam" || st.shotId === "S05_3_BohlamPadam3Malam") {
    overlay = (
      <g key="badge-3malam" transform="translate(540 420)">
        <rect x={-165} y={-46} width={330} height={92} rx={22} fill={T.panel} stroke={C.lampWarm} strokeWidth={4} opacity={0.95} />
        <text x={0} y={14} textAnchor="middle" fill={C.lampWarm} fontFamily={T.font} fontWeight={800} fontSize={44}>
          3 MALAM
        </text>
      </g>
    );
  } else if (st.shotId === "S05_1_Kartu12Tahun") {
    const spin = st.frame * 8;
    overlay = (
      <g key="card-12tahun" transform="translate(540 470)">
        <rect x={-290} y={-92} width={580} height={184} rx={28} fill={T.panel} stroke={C.lampWarm} strokeWidth={5} opacity={0.96} />
        <g transform="translate(-212 0)">
          <circle r={40} fill={C.billPaper} stroke={T.outline} strokeWidth={4} />
          <line
            x1={0}
            y1={0}
            x2={Math.cos((spin * Math.PI) / 180) * 26}
            y2={Math.sin((spin * Math.PI) / 180) * 26}
            stroke={T.outline}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={Math.cos((spin * 0.15 * Math.PI) / 180) * 18}
            y2={Math.sin((spin * 0.15 * Math.PI) / 180) * 18}
            stroke={C.thermosWarm}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
        <text x={52} y={24} textAnchor="middle" fill={C.lampWarm} fontFamily={T.font} fontWeight={900} fontSize={72}>
          12 TAHUN
        </text>
      </g>
    );
  }

  return { ground, nodes, env, overlay };
};

/** Set C: Interior Room & Morning Doorway (S05.2 & S06). */
export const buildInteriorSet = (
  cs: CamSpace,
  st: WorldState,
): { ground: React.ReactNode[]; nodes: Node[]; env: Env; overlay?: React.ReactNode } => {
  const isMorning = st.sceneId === "S06_Ketukan_Pagi";
  const env: Env = {
    mode: "room",
    light: v(0.2, 0.85, 0.45),
    warm: isMorning ? C.sunLight : C.rainStreak,
    warmAmt: isMorning ? 0.18 : 0.04,
  };

  const ground: React.ReactNode[] = [];
  if (isMorning) {
    ground.push(...daySky(cs, st.frame, v(0.35, 0.55, 0.75), "int-dsky"));
  } else {
    ground.push(...nightSky(st.frame, false));
  }

  const floorCol = isMorning ? C.floorInterior : mixHex(C.floorInterior, C.groundShadow, 0.52);
  ground.push(
    texPoly(cs, rectY(-2.8, 2.8, -6.8, -3.2, 0.08), floorCol, ["wood"], "int-floor", 71, 2),
    texPoly(cs, rectY(-1.8, 1.4, -6.2, -4.4, 0.095), mixHex(C.wallWarm, C.billPaper, 0.35), ["fabric"], "int-mat", 73, 1.5),
  );

  if (isMorning && st.doorOpen > 0.05) {
    ground.push(
      flat(
        cs,
        [v(-0.72, 0.10, -3.2), v(0.22, 0.10, -3.2), v(0.55, 0.10, -5.6), v(-1.15, 0.10, -5.6)],
        C.lampWarm,
        "door-sun-patch",
        0,
        0.3 * st.doorOpen,
      ),
    );
  }

  const nodes: Node[] = [];
  const wallCol = isMorning ? C.wallLight : mixHex(C.wallLight, C.wallNight, 0.62);
  const ceilCol = mixHex(wallCol, C.groundShadow, 0.28);

  // Interior ceiling so sky only appears through real doorway and window openings!
  const ceilNode = flatNode(cs, rectY(-2.8, 2.8, -6.8, -3.2, 2.85), ceilCol, "int-ceil", 1.5);
  if (ceilNode) {
    ceilNode.d += 4.5;
    nodes.push(ceilNode);
  }

  // Front wall (z = -3.2) split around doorway (-0.75..0.25) and window (1.15..2.05)
  const frontParts: [V3[], string, number][] = [
    [[v(-2.8, 0.08, -3.2), v(-0.75, 0.08, -3.2), v(-0.75, 2.85, -3.2), v(-2.8, 2.85, -3.2)], "fw-l", 81],
    [[v(-0.75, 2.05, -3.2), v(0.25, 2.05, -3.2), v(0.25, 2.85, -3.2), v(-0.75, 2.85, -3.2)], "fw-top-d", 82],
    [[v(0.25, 0.08, -3.2), v(1.15, 0.08, -3.2), v(1.15, 2.85, -3.2), v(0.25, 2.85, -3.2)], "fw-mid", 83],
    [[v(1.15, 0.08, -3.2), v(2.05, 0.08, -3.2), v(2.05, 1.10, -3.2), v(1.15, 1.10, -3.2)], "fw-win-b", 84],
    [[v(1.15, 2.00, -3.2), v(2.05, 2.00, -3.2), v(2.05, 2.85, -3.2), v(1.15, 2.85, -3.2)], "fw-win-t", 85],
    [[v(2.05, 0.08, -3.2), v(2.8, 0.08, -3.2), v(2.8, 2.85, -3.2), v(2.05, 2.85, -3.2)], "fw-r", 86],
  ];
  for (const [pts, k, seed] of frontParts) {
    const n = texPolyNode(cs, pts, wallCol, ["plaster"], k, seed, 2, 1.8);
    if (n) nodes.push(n);
  }
  const lw = texPolyNode(
    cs,
    [v(-2.8, 0.08, -6.8), v(-2.8, 0.08, -3.2), v(-2.8, 2.85, -3.2), v(-2.8, 2.85, -6.8)],
    mixHex(wallCol, C.shadeCool, 0.14),
    ["plaster"],
    "int-lw",
    87,
    2,
    4.5,
  );
  if (lw) nodes.push(lw);
  const bw = texPolyNode(
    cs,
    [v(-2.8, 0.08, -6.8), v(2.8, 0.08, -6.8), v(2.8, 2.85, -6.8), v(-2.8, 2.85, -6.8)],
    mixHex(wallCol, C.shadeCool, 0.1),
    ["plaster"],
    "int-bw",
    88,
    2,
    4.8,
  );
  if (bw && cs.cam.pos.z > -6.5) nodes.push(bw);

  // Hanging fabric curtain against back-left wall (z = -6.55) so it never blocks the camera!
  const sway = Math.sin(st.frame * 0.045) * 0.05;
  const curtain = texPolyNode(
    cs,
    [v(-2.65, 0.35, -6.55), v(-1.65 + sway, 0.35, -6.55), v(-1.65, 2.55, -6.55), v(-2.65, 2.55, -6.55)],
    C.wifeHijab,
    ["fabric"],
    "int-curtain",
    89,
    1.8,
    4.2,
  );
  if (curtain) nodes.push(curtain);

  // Wooden door hinged on RIGHT side (x = 0.25, z = -3.2) swinging OUTWARD (+z) so doorway opens completely clear toward camera!
  const openAng = st.doorOpen * (Math.PI * 0.48);
  const dx = -Math.cos(openAng) * 1.0;
  const dz = Math.sin(openAng) * 1.0;
  const doorLeaf = texPolyNode(
    cs,
    [
      v(0.25, 0.08, -3.2),
      v(0.25 + dx, 0.08, -3.2 + dz),
      v(0.25 + dx, 2.05, -3.2 + dz),
      v(0.25, 2.05, -3.2),
    ],
    C.woodDoor,
    ["woodV"],
    "int-door-leaf",
    91,
    2.2,
    1.2,
  );
  if (doorLeaf) nodes.push(doorLeaf);

  // S05.2: Pak Wawan resting propped up in bed under fabric blanket
  if (st.shotId === "S05_2_DipanDemam") {
    nodes.push(
      box(cs, { x0: -2.05, x1: -0.25, y0: 0.08, y1: 0.44, z0: -5.75, z1: -4.65, color: C.woodDoor }, "bed-frame", env),
      box(cs, { x0: -2.02, x1: -0.28, y0: 0.44, y1: 0.62, z0: -5.72, z1: -4.68, color: C.billPaper }, "bed-mattress", env),
      box(cs, { x0: -2.05, x1: -1.92, y0: 0.44, y1: 1.15, z0: -5.75, z1: -4.65, color: C.woodDoor }, "bed-headboard", env),
    );
    const bedAnchorY = 0.62 - hipAt(1);
    const wawanBed = figure(
      cs,
      v(-1.45, bedAnchorY, -5.2),
      { x: 0.9, z: 0.42 },
      { kind: "kamu", sit: 1, legs: false, lean: -14, tilt: 12 },
      "actor-wawan-bed",
    );
    if (wawanBed) nodes.push(wawanBed);
    const blanket = texPolyNode(
      cs,
      [v(-1.35, 0.66, -5.68), v(-0.26, 0.64, -5.68), v(-0.26, 0.64, -4.64), v(-1.35, 0.66, -4.64)],
      C.crowdC,
      ["fabric"],
      "bed-blanket",
      93,
      2,
    );
    if (blanket) nodes.push(blanket);
  }

  // Interior wooden table (0.65..1.65, h = 0.76, z = -4.95..-4.25)
  const intTableTop = texPolyNode(cs, rectY(0.65, 1.65, -4.95, -4.25, 0.76), C.woodBench, ["wood"], "int-table-top", 95, 2);
  if (intTableTop) nodes.push(intTableTop);
  nodes.push(
    box(cs, { x0: 0.65, x1: 1.65, y0: 0.70, y1: 0.76, z0: -4.95, z1: -4.25, color: C.woodBench }, "int-table-slab", env),
    box(cs, { x0: 0.70, x1: 0.80, y0: 0.08, y1: 0.70, z0: -4.90, z1: -4.80, color: C.woodDoor }, "it-l1", env),
    box(cs, { x0: 1.50, x1: 1.60, y0: 0.08, y1: 0.70, z0: -4.90, z1: -4.80, color: C.woodDoor }, "it-l2", env),
    box(cs, { x0: 0.70, x1: 0.80, y0: 0.08, y1: 0.70, z0: -4.40, z1: -4.30, color: C.woodDoor }, "it-l3", env),
    box(cs, { x0: 1.50, x1: 1.60, y0: 0.08, y1: 0.70, z0: -4.40, z1: -4.30, color: C.woodDoor }, "it-l4", env),
  );

  // S06.1: Factory worker framed clearly in the open morning doorway holding steaming porridge thermos!
  if (st.shotId === "S06_1_PintuPagiBubur") {
    const fPos = v(-0.22, 0.08, -2.92);
    ground.push(feetShadow(cs, env, fPos, "sh-door-worker"));
    const thermosHold = (
      <g>
        <rect x={-26} y={-55} width={52} height={80} rx={12} fill={C.thermosWarm} stroke={T.outline} strokeWidth={4} />
        <rect x={-28} y={-68} width={56} height={18} rx={6} fill={C.billPaper} stroke={T.outline} strokeWidth={4} />
      </g>
    );
    const worker = figure(
      cs,
      fPos,
      { x: -0.25, z: -0.96 },
      {
        kind: "crowd",
        shirt: C.crowdA,
        handR: { x: 45, y: -330 },
        holdR: thermosHold,
        tilt: -4,
      },
      "actor-door-worker",
    );
    if (worker) {
      // Drawn in front of wall framing so he stands cleanly in the open doorway
      worker.d = depthOf(cs, fPos) - 0.1;
      nodes.push(worker);
    }
    const stm = steamNode(cs, v(-0.15, 1.15, -3.05), st.frame, "door-thermos-steam");
    if (stm) nodes.push(stm);
  }

  // S06.2: Warm thermos + medicine bag + cream envelope placed on interior wooden table by the nurse!
  if (st.shotId === "S06_2_MejaObatAmplop") {
    const thermos = cylinder(cs, env, v(0.92, 0.76, -4.58), 0.11, 0.76, 1.06, C.thermosWarm, "tbl-thermos", {
      top: C.billPaper,
      seg: 14,
    });
    if (thermos) nodes.push(thermos);
    const stm = steamNode(cs, v(0.92, 1.08, -4.58), st.frame, "tbl-thermos-steam");
    if (stm) nodes.push(stm);

    nodes.push(
      box(cs, { x0: 1.14, x1: 1.36, y0: 0.76, y1: 0.98, z0: -4.72, z1: -4.56, color: C.billPaper }, "tbl-med-bag", env),
    );
    const envY = interpolate(st.nursePlace, [0, 1], [1.05, 0.775], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const envTf = affineTo(cs, v(1.22, envY, -4.48), scale(v(0.28, 0, 0), 1 / 100), scale(v(0, 0, 0.19), 1 / 100));
    if (envTf) {
      nodes.push({
        d: depthOf(cs, v(1.36, envY, -4.38)) - 0.05,
        el: (
          <g key="tbl-envelope" transform={envTf}>
            <rect x={0} y={0} width={100} height={100} fill={C.envelopeCream} stroke={T.outline} strokeWidth={4} />
            <polyline points="0,0 50,58 100,0" fill="none" stroke={T.outline} strokeWidth={4} />
          </g>
        ),
      });
    }

    const nPos = v(0.92, 0.08, -5.32);
    ground.push(feetShadow(cs, env, nPos, "sh-nurse"));
    const targetHand = handAt(cs, nPos, v(1.32, envY + 0.04, -4.42), 0, false) ?? { x: 90, y: -310 };
    const nurse = figure(
      cs,
      nPos,
      { x: 0.45, z: 0.88 },
      { kind: "istri", lean: 8, tilt: 6, handR: targetHand },
      "actor-tbl-nurse",
    );
    if (nurse) nodes.push(nurse);
  }

  nodes.sort((a, b) => b.d - a.d);
  return { ground, nodes, env };
};
