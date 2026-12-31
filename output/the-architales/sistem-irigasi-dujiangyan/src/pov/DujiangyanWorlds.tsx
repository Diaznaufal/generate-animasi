import React from "react";
import { Easing, interpolate } from "remotion";
import { Foliage, GrassTuft, TexOver, type TexLayer } from "../components/Texture";
import { NameTag } from "../kit/NameTag";
import { T, mixHex } from "../theme";
import {
  affineTo,
  box,
  cylinder,
  daySky,
  flat,
  flatNode,
  rectY,
  strokeAt,
  texTf,
  type Env,
  type Node,
} from "./engine";
import { H, W, depthOf, norm, polyPts, project, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

export const DAY_ENV: Env = {
  mode: "sun",
  light: norm(v(0.55, 0.78, -0.32)),
  warm: C.sunLight,
  fog: { near: 30, span: 65, max: 0.35, color: C.skyLow },
};

export const STORM_ENV: Env = {
  mode: "sun",
  light: norm(v(-0.4, 0.65, -0.4)),
  warm: C.stormSkyLow,
  fog: { near: 18, span: 48, max: 0.42, color: C.stormSkyLow },
};

export const AHA_ENV: Env = {
  mode: "room",
  light: norm(v(0.35, 0.85, -0.3)),
  warm: C.flowBlue,
  warmAmt: 0.08,
};

export const GOLD_ENV: Env = {
  mode: "sun",
  light: norm(v(-0.65, 0.52, 0.45)),
  warm: C.accent,
  fog: { near: 28, span: 68, max: 0.38, color: C.goldSkyLow },
};

export const ROOM_ENV: Env = {
  mode: "room",
  light: norm(v(0.4, 0.88, -0.25)),
  warm: C.sunLight,
  warmAmt: 0.12,
};

export const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

export const popIn = (f: number, start: number, dur = 14) =>
  interpolate(f, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

/** Textured 3D polygon with storybook texture pinned via texTf(cs, pts). */
export function texturedPoly(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  key: string,
  stroke = 1.6,
  opacity = 1,
): Node | null {
  const dPts = polyPts(cs, pts);
  if (!dPts) return null;
  const center = pts.reduce((a, p) => v(a.x + p.x / pts.length, a.y + p.y / pts.length, a.z + p.z / pts.length), v(0, 0, 0));
  const d = depthOf(cs, center);
  const tf = texTf(cs, pts);
  const sw = stroke > 0 ? strokeAt(cs, d, stroke) : 0;
  const shape = <polygon points={dPts} fill={fill} stroke={sw > 0 ? T.outline : "none"} strokeWidth={sw} strokeLinejoin="round" />;
  return {
    d,
    el: (
      <g key={key} opacity={opacity}>
        {tf ? <TexOver seed={key.length * 7 + 3} shape={shape} layers={layers} tf={tf} /> : shape}
      </g>
    ),
  };
}

/** Textured 3D ground polygon (placed in ground array behind foreground nodes). */
export function texturedGround(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  key: string,
  stroke = 0,
): React.ReactNode {
  const dPts = polyPts(cs, pts);
  if (!dPts) return null;
  const tf = texTf(cs, pts);
  const shape = <polygon points={dPts} fill={fill} stroke={stroke > 0 ? T.outline : "none"} strokeWidth={stroke} />;
  return (
    <g key={key}>
      {tf ? <TexOver seed={key.length * 11 + 5} shape={shape} layers={layers} tf={tf} /> : shape}
    </g>
  );
}

/** Flat sign/map/board lying on a 3D surface using affineTo(cs, o, U, V) — never textured. */
export function worldBoard(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  key: string,
  content: React.ReactNode,
  depthBias = -0.04,
): Node | null {
  const xf = affineTo(cs, o, U, V);
  if (!xf) return null;
  const center = v(o.x + (U.x + V.x) * 0.5, o.y + (U.y + V.y) * 0.5, o.z + (U.z + V.z) * 0.5);
  return {
    d: depthOf(cs, center) + depthBias,
    el: (
      <g key={key} transform={xf}>
        {content}
      </g>
    ),
  };
}

/** Screen-space safe callout pill anchored near a 3D world point (clamped outside badge & caption bands). */
export function WorldCallout(props: {
  cs: CamSpace;
  anchor: V3;
  title: string;
  subtitle?: string;
  accent?: string;
  appear: number;
  dx?: number;
  dy?: number;
  width?: number;
}): React.ReactNode {
  const p = project(props.cs, props.anchor);
  if (!p || props.appear <= 0.01) return null;
  const w = props.width ?? 340;
  const h = props.subtitle ? 92 : 60;
  const rawX = p.x + (props.dx ?? 0) - w / 2;
  const rawY = p.y + (props.dy ?? -80) - h / 2;
  const x = clamp(rawX, 56, W - w - 56);
  // Keep strictly below CoverBadge (y >= 300) and above NarrationCaptions band (y + h <= 1200)
  const y = clamp(rawY, 300, 1200 - h);
  const accent = props.accent ?? C.accent;
  const s = 0.88 + 0.12 * props.appear;
  return (
    <g
      opacity={props.appear}
      transform={`translate(${(x + w / 2).toFixed(1)} ${(y + h / 2).toFixed(1)}) scale(${s.toFixed(3)}) translate(${(-w / 2).toFixed(1)} ${(-h / 2).toFixed(1)})`}
    >
      <rect width={w} height={h} rx={18} fill={C.panel} stroke={accent} strokeWidth={4} />
      <rect x={14} y={14} width={10} height={h - 28} rx={5} fill={accent} />
      <text
        x={38}
        y={props.subtitle ? 40 : 40}
        fill={C.text}
        fontFamily={T.font}
        fontWeight={800}
        fontSize={29}
      >
        {props.title}
      </text>
      {props.subtitle ? (
        <text x={38} y={73} fill={accent} fontFamily={T.fontBody} fontWeight={700} fontSize={23}>
          {props.subtitle}
        </text>
      ) : null}
    </g>
  );
}

/** Helper to build a BoxSpec from center c and dimensions s. */
function cbox(
  cs: CamSpace,
  c: V3,
  s: V3,
  color: string,
  key: string,
  env: Env,
  tex = true,
): Node {
  return box(
    cs,
    {
      x0: c.x - s.x / 2,
      x1: c.x + s.x / 2,
      y0: c.y - s.y / 2,
      y1: c.y + s.y / 2,
      z0: c.z - s.z / 2,
      z1: c.z + s.z / 2,
      color,
      tex,
    },
    key,
    env,
  );
}

/** World-anchored NameTag for historical figures (kept inside safe area). */
export function WorldFigureTag(props: {
  cs: CamSpace;
  worldPos: V3;
  label: string;
  appear: number;
}): React.ReactNode {
  const p = project(props.cs, props.worldPos);
  if (!p || props.appear <= 0.01) return null;
  const x = clamp(p.x, 160, W - 160);
  const y = clamp(p.y, 320, 1140);
  return (
    <NameTag
      x={x}
      y={y}
      text={props.label}
      size={30}
      fontFamily={T.font}
      panelColor={C.panel}
      textColor={C.text}
      accentColor={C.accent}
      opacity={props.appear}
    />
  );
}

/** Small unobtrusive academic/UNESCO source card placed safely above the caption band. */
export function MiniSourceCard(props: { text: string; appear: number }): React.ReactNode {
  if (props.appear <= 0.01) return null;
  const w = 520;
  const h = 44;
  const x = (W - w) / 2;
  const y = 1136;
  return (
    <g opacity={props.appear * 0.94} transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={12} fill={C.panelNight} stroke={C.textSecondary} strokeWidth={2} opacity={0.92} />
      <text
        x={w / 2}
        y={29}
        textAnchor="middle"
        fill={C.textSecondary}
        fontFamily={T.fontBody}
        fontWeight={600}
        fontSize={21}
      >
        {props.text}
      </text>
    </g>
  );
}

/** Sky + distant Sichuan mountains + atmosphere. Day skies always use daySky(). */
export function buildValleySkyAndHills(
  cs: CamSpace,
  f: number,
  mode: "day" | "storm" | "aha" | "gold",
): { ground: React.ReactNode[]; defs: React.ReactNode; background: string } {
  const ground: React.ReactNode[] = [];
  let background = "url(#pov-sky)";
  let defs: React.ReactNode = null;

  if (mode === "day") {
    ground.push(daySky(cs, f, norm(v(0.55, 0.45, 0.7)), "duj-day-sky", 0));
    background = C.skyTop;
  } else if (mode === "storm") {
    defs = (
      <linearGradient id="duj-storm-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={C.stormSkyTop} />
        <stop offset="100%" stopColor={C.stormSkyLow} />
      </linearGradient>
    );
    background = "url(#duj-storm-sky)";
  } else if (mode === "aha") {
    defs = (
      <linearGradient id="duj-aha-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={C.nightSkyTop} />
        <stop offset="100%" stopColor={C.nightSkyLow} />
      </linearGradient>
    );
    background = "url(#duj-aha-sky)";
  } else {
    defs = (
      <linearGradient id="duj-gold-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={C.goldSkyTop} />
        <stop offset="62%" stopColor={C.goldSkyLow} />
        <stop offset="100%" stopColor={C.accent} />
      </linearGradient>
    );
    background = "url(#duj-gold-sky)";
  }

  // Horizon-pinned distant mountain range silhouettes (3D world polygons at z = 68..88)
  const hillFarColor = mode === "storm" ? mixHex(C.hillFar, C.stormSkyTop, 0.45) : mode === "gold" ? mixHex(C.hillFar, C.goldSkyTop, 0.35) : C.hillFar;
  const hillMidColor = mode === "storm" ? mixHex(C.hillMid, C.stormSkyTop, 0.35) : mode === "gold" ? mixHex(C.hillMid, C.goldSkyTop, 0.25) : C.hillMid;

  const farRidge: V3[] = [
    v(-95, -2, 82),
    v(-60, 26, 82),
    v(-28, 17, 82),
    v(4, 34, 82),
    v(36, 22, 82),
    v(72, 31, 82),
    v(105, -2, 82),
  ];
  const midRidge: V3[] = [
    v(-85, -2, 64),
    v(-48, 16, 64),
    v(-18, 11, 64),
    v(16, 21, 64),
    v(48, 14, 64),
    v(88, -2, 64),
  ];
  ground.push(flat(cs, farRidge, hillFarColor, "hill-far", 0, 0.92));
  ground.push(flat(cs, midRidge, hillMidColor, "hill-mid", 0, 0.96));

  return { ground, defs, background };
}

export interface ValleyOptions {
  mode: "day" | "storm" | "aha" | "gold";
  waterLevel?: number;
  flood?: boolean;
  showHeadworks?: boolean;
  showStakes?: boolean;
  showZhulong?: boolean;
  showBaopingkouRuler?: boolean;
  showDryArrows?: boolean;
  showFloodVortex?: boolean;
  showPaddies?: boolean;
  showCanalBridge?: boolean;
  showDroughtSplit?: boolean;
  rain?: boolean;
  rulerProgress?: number;
}

/**
 * Set A: Minjiang River Valley, Yuzui fish-mouth levee, Feishayan spillway weir,
 * Baopingkou 20m rock-cut cliff, and Chengdu Plain terraces in real meters.
 */
export function buildMinjiangValley(
  cs: CamSpace,
  f: number,
  env: Env,
  opts: ValleyOptions,
): { ground: React.ReactNode[]; nodes: Node[]; defs: React.ReactNode; background: string } {
  const sky = buildValleySkyAndHills(cs, f, opts.mode);
  const ground: React.ReactNode[] = [...sky.ground];
  const nodes: Node[] = [];
  const wy = opts.waterLevel ?? (opts.flood ? 2.15 : 0.0);

  // Broad river water plane
  const waterDeep = opts.flood ? C.riverFloodBrown : C.riverClearDeep;
  const waterMid = opts.flood ? mixHex(C.riverFloodBrown, C.riverFloodFoam, 0.22) : C.riverClearMid;
  const foamCol = opts.flood ? C.riverFloodFoam : C.riverFoam;
  ground.push(flat(cs, rectY(-38, 42, -36, 62, wy), waterDeep, "river-base", 0, 1));

  // Animated water current ribbons flowing downstream (+z)
  const drift = (f * (opts.flood ? 0.45 : 0.24)) % 8;
  for (let zi = -32; zi < 54; zi += 8) {
    const z0 = zi + drift;
    const z1 = z0 + 5.2;
    // Outer channel current (left, x = -15..-4)
    ground.push(flat(cs, rectY(-14.5, -5.5, z0, z1, wy + 0.04), waterMid, `cur-out-${zi}`, 0, 0.62));
    ground.push(flat(cs, rectY(-11.2, -9.4, z0 + 0.8, z1 - 0.8, wy + 0.06), foamCol, `foam-out-${zi}`, 0, 0.45));
    // Inner channel current (right, x = +3..+12)
    ground.push(flat(cs, rectY(3.2, 11.4, z0, z1, wy + 0.04), waterMid, `cur-in-${zi}`, 0, 0.68));
    ground.push(flat(cs, rectY(6.4, 8.0, z0 + 0.6, z1 - 1.0, wy + 0.06), foamCol, `foam-in-${zi}`, 0, 0.5));
  }

  // Left and right grassy valley embankments with storybook textures pinned via texTf
  ground.push(
    texturedGround(cs, rectY(-46, -18, -36, 60, 2.8), C.bankGrass, ["patches", "sand"], "bank-left-ground", 0),
  );
  ground.push(
    texturedGround(cs, rectY(15, 52, -36, 26, 2.8), C.bankGrass, ["patches", "sand"], "bank-right-ground", 0),
  );
  // Sloped bank faces down to water (skipped on wide Chengdu Plain paddy panorama so no edge-on sliver blocks the lens)
  if (!opts.showPaddies) {
    nodes.push(
      texturedPoly(
        cs,
        [v(-18, 2.8, -30), v(-15, wy, -30), v(-15, wy, 52), v(-18, 2.8, 52)],
        C.bankSoil,
        ["stone", "sand"],
        "bank-left-slope",
        1.2,
      )!,
    );
    nodes.push(
      texturedPoly(
        cs,
        [v(15, 2.8, -30), v(12.5, wy, -30), v(12.5, wy, 26), v(15, 2.8, 26)],
        C.bankSoil,
        ["stone", "sand"],
        "bank-right-slope",
        1.2,
      )!,
    );
  }

  const showHeadworks = opts.showHeadworks ?? true;
  const showStakes = opts.showStakes ?? true;

  // Foreground earth/work cloth & timber stakes on embankment (ensures wall/floor/wood/fabric + lower-third fill)
  if (showHeadworks) {
    const foreCloth = texturedPoly(
      cs,
      [v(-1.5, 3.24, -12.6), v(0.2, 3.24, -12.6), v(0.2, 3.24, -11.0), v(-1.5, 3.24, -11.0)],
      C.clothAccent,
      ["fabric"],
      "levee-work-cloth",
      1.2,
    );
    if (foreCloth) nodes.push(foreCloth);

    // Yuzui fish-mouth stone levee (tapered prow at z = -15 splitting Min River into Inner +x and Outer -x)
    const yuzuiTop: V3[] = [
      v(0.0, 3.2, -15.0),
      v(2.1, 3.2, -10.5),
      v(2.2, 3.2, 10.0),
      v(-2.2, 3.2, 10.0),
      v(-2.1, 3.2, -10.5),
    ];
    const yuzuiLeftWall: V3[] = [
      v(0.0, 3.2, -15.0),
      v(-2.1, 3.2, -10.5),
      v(-2.2, 3.2, 10.0),
      v(-2.9, wy - 0.1, 10.0),
      v(-2.7, wy - 0.1, -10.5),
      v(0.0, wy - 0.1, -16.2),
    ];
    const yuzuiRightWall: V3[] = [
      v(0.0, 3.2, -15.0),
      v(2.1, 3.2, -10.5),
      v(2.2, 3.2, 10.0),
      v(2.9, wy - 0.1, 10.0),
      v(2.7, wy - 0.1, -10.5),
      v(0.0, wy - 0.1, -16.2),
    ];
    const yTop = texturedPoly(cs, yuzuiTop, C.stoneLeveeLight, ["patches", "sand"], "yuzui-top", 1.8);
    const yLeft = texturedPoly(cs, yuzuiLeftWall, C.stoneLeveeDark, ["stone"], "yuzui-left", 1.8);
    const yRight = texturedPoly(cs, yuzuiRightWall, mixHex(C.stoneLeveeLight, C.stoneLeveeDark, 0.35), ["stone"], "yuzui-right", 1.8);
    if (yLeft) nodes.push(yLeft);
    if (yRight) nodes.push(yRight);
    if (yTop) nodes.push(yTop);

    // Wooden survey/mooring stakes along Yuzui (wood texture)
    if (showStakes) {
      for (const [sx, sz, id] of [
        [-1.9, -11.5, "st1"],
        [1.9, -11.5, "st2"],
        [-1.9, -4.0, "st3"],
        [1.9, -4.0, "st4"],
      ] as [number, number, string][]) {
        nodes.push(cbox(cs, v(sx, 3.55, sz), v(0.26, 0.95, 0.26), C.bridgeTimberDark, `yuzui-stake-${id}`, env, true));
      }
    }

    // Zhulong woven bamboo cages packed with stones along Yuzui (for S04b)
    if (opts.showZhulong) {
      for (let zi = -9.5; zi <= -2.0; zi += 2.4) {
        const cylL = cylinder(cs, env, v(-2.45, 0, zi), 0.42, 2.2, 3.25, C.bambooLight, `zhulong-l-${zi}`, {
          top: C.gravelLight,
          seg: 10,
        });
        const cylR = cylinder(cs, env, v(2.45, 0, zi), 0.42, 2.2, 3.25, C.bambooDark, `zhulong-r-${zi}`, {
          top: C.gravelLight,
          seg: 10,
        });
        if (cylL) nodes.push(cylL);
        if (cylR) nodes.push(cylR);
      }
    }

    // Feishayan low spillway weir (x = -1.1..+1.1, z = +10..+24, crest height y = 2.05m)
    nodes.push(cbox(cs, v(0.0, 1.02, 17.0), v(2.2, 2.05, 14.0), C.weirCrest, "feishayan-weir", env, true));

    // Baopingkou carved cliff bottleneck (20m wide opening x = +2..+22, z = +26..+36)
    // Left cliff mass (Lidui detached hill island between outer channel and Baopingkou, x = -3.5..+2.0)
    nodes.push(cbox(cs, v(-0.8, 6.2, 31.0), v(5.6, 12.4, 10.5), C.cliffRockMid, "baopingkou-cliff-left", env, true));
    // Right cliff mass (mountain ridge east of Baopingkou, x = +22.0..+34.0)
    nodes.push(cbox(cs, v(28.0, 7.0, 31.0), v(12.0, 14.0, 11.5), C.cliffRockLight, "baopingkou-cliff-right", env, true));
    // Subtle terraced ledge along Baopingkou inner edge where Qin worker stands (y = 3.2m)
    nodes.push(cbox(cs, v(2.3, 1.6, 25.5), v(2.4, 3.2, 3.4), C.stoneLeveeLight, "baopingkou-ledge", env, true));

    // Storybook Foliage crowns on Lidui hill and cliff tops (screen-projected)
    for (const [tx, ty, tz, r, id, seedVal] of [
      [-1.2, 13.0, 31.0, 2.8, "lidui-tree-1", 11],
      [0.8, 12.8, 33.5, 2.4, "lidui-tree-2", 23],
      [25.5, 14.5, 30.5, 3.4, "east-tree-1", 37],
      [29.0, 14.8, 33.5, 3.0, "east-tree-2", 51],
    ] as [number, number, number, number, string, number][]) {
      const tp = project(cs, v(tx, ty, tz));
      if (tp && tp.z > 1) {
        const sr = (cs.cam.f * r) / tp.z;
        if (sr > 6 && sr < 460) {
          nodes.push({
            d: tp.z,
            el: (
              <g key={id}>
                <Foliage cx={tp.x} cy={tp.y} r={sr} fill={C.bankGrass} stroke={T.outline} strokeWidth={3} seed={seedVal} />
              </g>
            ),
          });
        }
      }
    }
  }

  // Baopingkou 20m width ruler spanning x = 2..22 at y = 6.2m, z = 25.8m (for S02b)
  if (opts.showBaopingkouRuler) {
    const prog = clamp(opts.rulerProgress ?? 1, 0, 1);
    const xEnd = 2.0 + 20.0 * prog;
    const pA = project(cs, v(2.0, 6.4, 25.8));
    const pB = project(cs, v(xEnd, 6.4, 25.8));
    if (pA && pB) {
      const mx = (pA.x + pB.x) / 2;
      const my = (pA.y + pB.y) / 2;
      nodes.push({
        d: Math.min(pA.z, pB.z) - 0.5,
        el: (
          <g key="baopingkou-ruler">
            <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} stroke={C.accent} strokeWidth={7} strokeLinecap="round" />
            <line x1={pA.x} y1={pA.y - 22} x2={pA.x} y2={pA.y + 22} stroke={C.accent} strokeWidth={6} />
            <line x1={pB.x} y1={pB.y - 22} x2={pB.x} y2={pB.y + 22} stroke={C.accent} strokeWidth={6} />
            {prog > 0.65 ? (
              <g transform={`translate(${mx.toFixed(1)} ${(my - 38).toFixed(1)})`}>
                <rect x={-96} y={-28} width={192} height={52} rx={14} fill={C.panel} stroke={C.accent} strokeWidth={3.5} />
                <text x={0} y={9} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={32}>
                  20 meter
                </text>
              </g>
            ) : null}
          </g>
        ),
      });
    }
  }

  // Drought vs Flood split on Chengdu Plain (S03a) — placed in ground layer so it never cuts across village houses
  if (opts.showDroughtSplit) {
    // Cracked dry paddy fields on the right side (x = 2..24, z = 19..40)
    ground.push(
      texturedGround(
        cs,
        [v(2.0, 2.4, 19.0), v(24.0, 2.4, 19.0), v(24.0, 2.4, 40.0), v(2.0, 2.4, 40.0)],
        C.dryEarthLight,
        ["patches", "sand"],
        "chengdu-dry-earth",
        1.6,
      ),
    );
    // Dry crack lines projected in 3D on ground
    for (let ci = 0; ci < 7; ci++) {
      const cx = 4.2 + ci * 2.5;
      const cz = 21.0 + (ci % 3) * 4.8;
      ground.push(
        flat(
          cs,
          [v(cx, 2.44, cz), v(cx + 1.9, 2.44, cz + 2.6), v(cx + 1.5, 2.44, cz + 2.9), v(cx - 0.4, 2.44, cz + 0.3)],
          C.dryEarthCrack,
          `dry-crack-${ci}`,
          0,
          0.9,
        ),
      );
    }
    // Flooded village houses on the left flooded plain (x = -12..-3, z = 23..35)
    for (const [hx, hz, id] of [
      [-9.5, 25.5, "h1"],
      [-5.5, 29.5, "h2"],
      [-11.0, 32.5, "h3"],
    ] as [number, number, string][]) {
      nodes.push(cbox(cs, v(hx, wy + 0.9, hz), v(3.2, 2.2, 3.0), C.cliffRockLight, `flood-house-${id}`, env, true));
    }
  }

  // Dry-season 60/40 glowing flow arrows (S04c)
  if (opts.showDryArrows) {
    const phase = (f * 0.16) % 1;
    // 60% strong blue arrows entering Inner Channel (+x)
    for (let i = 0; i < 4; i++) {
      const u = (i / 4 + phase) % 1;
      const az = -16 + u * 34;
      const ax = az < -10 ? 1.0 + ((az + 16) / 6) * 4.5 : 6.8;
      const arrowPts: V3[] = [
        v(ax - 1.2, wy + 0.35, az),
        v(ax + 1.2, wy + 0.35, az),
        v(ax + 1.2, wy + 0.35, az + 3.2),
        v(ax + 2.2, wy + 0.35, az + 3.2),
        v(ax, wy + 0.35, az + 5.6),
        v(ax - 2.2, wy + 0.35, az + 3.2),
        v(ax - 1.2, wy + 0.35, az + 3.2),
      ];
      const n = flatNode(cs, arrowPts, C.flowBlue, `dry-in-arr-${i}`, 1.4, 0.92);
      if (n) nodes.push(n);
    }
    // 40% softer arrows in Outer Channel (-x)
    for (let i = 0; i < 3; i++) {
      const u = (i / 3 + phase) % 1;
      const az = -14 + u * 30;
      const ax = -8.5;
      const arrowPts: V3[] = [
        v(ax - 0.8, wy + 0.3, az),
        v(ax + 0.8, wy + 0.3, az),
        v(ax + 0.8, wy + 0.3, az + 2.4),
        v(ax + 1.5, wy + 0.3, az + 2.4),
        v(ax, wy + 0.3, az + 4.2),
        v(ax - 1.5, wy + 0.3, az + 2.4),
        v(ax - 0.8, wy + 0.3, az + 2.4),
      ];
      const n = flatNode(cs, arrowPts, C.riverHighlight, `dry-out-arr-${i}`, 1.0, 0.72);
      if (n) nodes.push(n);
    }
  }

  // Flood-season vortex + arching water sheet + leaping gravel over Feishayan weir (S04d)
  if (opts.showFloodVortex) {
    const phase = (f * 0.08) % 1;
    // Arching spillover sheet flowing from Inner (+x = +3) over Feishayan crest (x=0, y=2.5) into Outer (-x = -4.5)
    for (let zi = 11; zi <= 22; zi += 3.5) {
      const sheet: V3[] = [
        v(3.2, wy + 0.15, zi),
        v(0.0, 2.55, zi + 0.4),
        v(-3.8, wy - 0.05, zi + 1.2),
        v(-3.8, wy - 0.05, zi + 3.4),
        v(0.0, 2.55, zi + 2.6),
        v(3.2, wy + 0.15, zi + 2.2),
      ];
      const sn = flatNode(cs, sheet, C.riverFloodFoam, `feishayan-spill-${zi}`, 1.2, 0.82);
      if (sn) nodes.push(sn);
    }
    // Animated gravel boulders arcing over the weir from +x to -x
    for (let gi = 0; gi < 10; gi++) {
      const u = (gi / 10 + phase) % 1;
      const gx = 4.6 - u * 10.2;
      const gy = 1.9 + Math.sin(u * Math.PI) * 1.45;
      const gz = 11.5 + (gi % 5) * 2.5 + u * 2.0;
      const gp = project(cs, v(gx, gy, gz));
      if (gp && gp.z > 1) {
        const rr = clamp((cs.cam.f * 0.28) / gp.z, 5, 26);
        nodes.push({
          d: gp.z - 0.2,
          el: (
            <circle
              key={`gravel-${gi}`}
              cx={gp.x}
              cy={gp.y}
              r={rr}
              fill={gi % 2 === 0 ? C.gravelLight : C.flowAmber}
              stroke={T.outline}
              strokeWidth={2.5}
            />
          ),
        });
      }
    }
  }

  // Lush Chengdu Plain rice paddies downstream of Baopingkou (S05)
  if (opts.showPaddies) {
    for (let row = 0; row < 4; row++) {
      const z0 = 36 + row * 6.5;
      const z1 = z0 + 5.8;
      for (let col = 0; col < 4; col++) {
        const x0 = -10 + col * 9.5;
        const x1 = x0 + 8.8;
        const colFill = (row + col) % 2 === 0 ? C.paddyGreenLight : C.paddyGreenDark;
        ground.push(texturedGround(cs, rectY(x0, x1, z0, z1, 1.4 - row * 0.12), colFill, ["patches"], `paddy-${row}-${col}`, 1.2));
        // Shimmering irrigation water strip inside each terrace
        ground.push(flat(cs, rectY(x0 + 0.8, x1 - 0.8, z0 + 0.8, z0 + 2.2, 1.46 - row * 0.12), C.accent, `paddy-glint-${row}-${col}`, 0, 0.34));
      }
    }
  }

  // Wooden footbridge deck overlooking the canal & rice paddies (S05)
  if (opts.showCanalBridge) {
    nodes.push(cbox(cs, v(11.0, 2.95, 38.5), v(6.4, 0.5, 5.2), C.bridgeTimberLight, "canal-bridge-deck", env, true));
    // Railing posts & top bar
    for (const [rx, rz, id] of [
      [8.1, 36.2, "r1"],
      [8.1, 40.8, "r2"],
      [13.9, 36.2, "r3"],
      [13.9, 40.8, "r4"],
    ] as [number, number, string][]) {
      nodes.push(cbox(cs, v(rx, 3.7, rz), v(0.24, 1.1, 0.24), C.bridgeTimberDark, `bridge-post-${id}`, env, true));
    }
    nodes.push(cbox(cs, v(11.0, 4.18, 40.8), v(6.0, 0.16, 0.2), C.bridgeTimberLight, "bridge-rail-front", env, true));
    // Work cloth draped on bridge corner (fabric surface)
    const bridgeCloth = texturedPoly(
      cs,
      [v(8.3, 3.22, 36.6), v(9.8, 3.22, 36.6), v(9.8, 3.22, 38.0), v(8.3, 3.22, 38.0)],
      C.clothAccent,
      ["fabric"],
      "bridge-cloth",
      1.1,
    );
    if (bridgeCloth) nodes.push(bridgeCloth);
  }

  // Foreground riverbank grass tufts (lower third visual grounding, outside caption band)
  const grassCoords: [number, number, number, number][] = [
    [-2.4, 3.2, -14.2, 0.7],
    [2.1, 3.2, -13.8, 0.65],
    [-16.2, 2.8, -8.0, 0.9],
    [14.2, 2.8, 12.0, 0.9],
  ];
  grassCoords.forEach(([gx, gy, gz, sc], idx) => {
    const gp = project(cs, v(gx, gy, gz));
    if (gp && gp.z > 1.2 && gp.y < H + 80) {
      const sway = Math.sin(f * 0.08 + idx) * 6;
      const gScale = clamp((cs.cam.f * sc) / gp.z / 70, 0.35, 2.2);
      nodes.push({
        d: gp.z - 0.1,
        el: (
          <g key={`grass-${idx}`}>
            <GrassTuft
              x={gp.x}
              y={gp.y}
              fill={C.bankGrass}
              stroke={T.outline}
              width={70 * gScale}
              height={54 * gScale}
              sway={sway}
              seed={17 + idx * 13}
            />
          </g>
        ),
      });
    }
  });

  // Slanted rain streaks for storm mood (S03a)
  if (opts.rain) {
    const streaks = Array.from({ length: 28 }, (_, i) => {
      const rx = ((i * 97 + f * 18) % (W + 200)) - 100;
      const ry = ((i * 173 + f * 44) % (H + 200)) - 100;
      return <line key={`rain-${i}`} x1={rx} y1={ry} x2={rx - 22} y2={ry + 78} stroke={C.riverHighlight} strokeWidth={2.4} opacity={0.42} />;
    });
    nodes.push({ d: 0.2, el: <g key="storm-rain">{streaks}</g> });
  }

  return { ground, nodes, defs: sky.defs, background: sky.background };
}

/**
 * Set B (Desk): Sichuan Map Room (S02a) or Bent-Gutter Analogy Desk (S04a).
 */
export function buildStudyDeskWorld(
  cs: CamSpace,
  f: number,
  env: Env,
  mode: "map" | "gutter",
): { ground: React.ReactNode[]; nodes: Node[]; defs: React.ReactNode; background: string } {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const isMap = mode === "map";
  const background = isMap ? C.skyLow : C.nightSkyTop;

  // Room floor (patches)
  ground.push(texturedGround(cs, rectY(-2, 8, -4, 4, 0), isMap ? C.bankSoil : C.panelNight, ["patches"], "room-floor", 0));

  // Back plaster wall at z = 2.6 & right wall at x = 5.6 (angled 3/4 relative to camera)
  const wallFill = isMap ? C.mapPaper : C.panel;
  const backWall = texturedPoly(cs, [v(-1.5, 0, 2.4), v(6.5, 0, 2.4), v(6.5, 4.4, 2.4), v(-1.5, 4.4, 2.4)], wallFill, ["plaster"], "room-back-wall", 1.5);
  const rightWall = texturedPoly(cs, [v(5.4, 0, -3.5), v(5.4, 0, 2.6), v(5.4, 4.4, 2.6), v(5.4, 4.4, -3.5)], mixHex(wallFill, C.shadeCool, 0.14), ["plaster"], "room-right-wall", 1.5);
  if (backWall) nodes.push(backWall);
  if (rightWall) nodes.push(rightWall);

  // Open window in back wall showing Sichuan daylight hills (S02a)
  if (isMap) {
    const winSky = flatNode(cs, [v(1.8, 1.5, 2.34), v(4.2, 1.5, 2.34), v(4.2, 3.2, 2.34), v(1.8, 3.2, 2.34)], C.skyTop, "win-sky", 2);
    const winHill = flatNode(cs, [v(1.8, 1.5, 2.32), v(2.7, 2.3, 2.32), v(3.6, 2.0, 2.32), v(4.2, 2.4, 2.32), v(4.2, 1.5, 2.32)], C.hillMid, "win-hill", 0);
    if (winSky) nodes.push(winSky);
    if (winHill) nodes.push(winHill);
  }

  // Sturdy wooden study desk at (3.0, 0..0.78, -0.4), size 2.3m x 1.5m
  nodes.push(cbox(cs, v(3.0, 0.72, -0.4), v(2.35, 0.12, 1.55), C.woodDesk, "desk-top", env, true));
  for (const [lx, lz, id] of [
    [1.95, -1.05, "l1"],
    [4.05, -1.05, "l2"],
    [1.95, 0.25, "l3"],
    [4.05, 0.25, "l4"],
  ] as [number, number, string][]) {
    nodes.push(cbox(cs, v(lx, 0.34, lz), v(0.14, 0.68, 0.14), C.woodDark, `desk-leg-${id}`, env, true));
  }

  // Terracotta cloth runner draped neatly along left desk edge (fabric texture, zero overlap with map/model)
  const cloth = texturedPoly(
    cs,
    [v(1.84, 0.79, -1.1), v(2.14, 0.79, -1.1), v(2.14, 0.79, 0.3), v(1.84, 0.79, 0.3)],
    C.clothAccent,
    ["fabric"],
    "desk-cloth-runner",
    1.2,
  );
  if (cloth) nodes.push(cloth);

  if (mode === "map") {
    // Parchment map of Sichuan lying flat on desk via affineTo (untextured!)
    const pinPulse = 1 + 0.18 * Math.sin(f * 0.22);
    const mapNode = worldBoard(
      cs,
      v(2.20, 0.80, 0.26),
      v(1.82, 0, 0),
      v(0, 0, -1.32),
      "sichuan-map-sheet",
      <g>
        <rect x={0} y={0} width={1} height={1} rx={0.03} fill={C.mapPaper} stroke={T.outline} strokeWidth={0.015} />
        {/* Stylized Sichuan Basin landmass + mountains */}
        <path
          d="M 0.08 0.18 Q 0.34 0.07 0.62 0.13 Q 0.90 0.20 0.92 0.54 Q 0.86 0.86 0.50 0.88 Q 0.18 0.84 0.08 0.58 Z"
          fill={C.mapLand}
          stroke={C.woodDark}
          strokeWidth={0.012}
        />
        {/* Min River flowing down into Chengdu Plain */}
        <path
          d="M 0.22 0.14 Q 0.36 0.34 0.44 0.48 Q 0.56 0.62 0.74 0.78"
          fill="none"
          stroke={C.mapRiver}
          strokeWidth={0.038}
          strokeLinecap="round"
        />
        {/* Split branches at Dujiangyan */}
        <path
          d="M 0.44 0.48 Q 0.60 0.50 0.78 0.58"
          fill="none"
          stroke={C.flowBlue}
          strokeWidth={0.024}
          strokeLinecap="round"
        />
        {/* Pulsing location pin at Dujiangyan, Sichuan */}
        <circle cx={0.44} cy={0.48} r={0.065 * pinPulse} fill={C.mapPinRed} opacity={0.32} />
        <circle cx={0.44} cy={0.48} r={0.032} fill={C.mapPinRed} stroke={C.text} strokeWidth={0.01} />
        {/* Flat map title and year plaque */}
        <rect x={0.08} y={0.70} width={0.56} height={0.22} rx={0.03} fill={C.panel} stroke={C.accent} strokeWidth={0.01} />
        <text x={0.36} y={0.795} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={0.068}>
          256 SM
        </text>
        <text x={0.36} y={0.875} textAnchor="middle" fill={C.text} fontFamily={T.fontBody} fontWeight={700} fontSize={0.042}>
          DUJIANGYAN · SICHUAN
        </text>
      </g>,
    );
    if (mapNode) nodes.push(mapNode);
  } else {
    // S04a: Miniature 3D bent-gutter analogy model on desk (Selokan Berbelok · Bibir Rendah)
    const phase = (f * 0.06) % 1;
    const gutterBoard = worldBoard(
      cs,
      v(2.20, 0.80, 0.25),
      v(1.82, 0, 0),
      v(0, 0, -1.30),
      "bent-gutter-model",
      <g>
        <rect x={0} y={0} width={1} height={1} rx={0.03} fill={C.stoneLeveeDark} stroke={T.outline} strokeWidth={0.016} />
        {/* Bent gutter channel curving right toward mini green paddy */}
        <path
          d="M 0.14 0.10 Q 0.26 0.48 0.56 0.56 L 0.88 0.62"
          fill="none"
          stroke={C.riverClearMid}
          strokeWidth={0.14}
          strokeLinecap="round"
        />
        {/* Calm inner water flow into mini paddy square */}
        <rect x={0.74} y={0.46} width={0.20} height={0.34} rx={0.03} fill={C.paddyGreenLight} stroke={T.outline} strokeWidth={0.012} />
        {/* Low overflow lip on outer bend */}
        <rect x={0.30} y={0.62} width={0.26} height={0.05} rx={0.015} fill={C.weirCrest} stroke={T.outline} strokeWidth={0.01} />
        {/* Overflow tray catching excess water and gravel pebbles */}
        <rect x={0.24} y={0.68} width={0.38} height={0.24} rx={0.03} fill={C.riverFloodBrown} opacity={0.85} stroke={T.outline} strokeWidth={0.012} />
        {/* Animated water & pebble particles spilling over low lip */}
        {[0, 1, 2, 3, 4].map((i) => {
          const u = (i / 5 + phase) % 1;
          const px = 0.34 + (i % 3) * 0.08;
          const py = 0.56 + u * 0.26;
          return <circle key={i} cx={px} cy={py} r={0.024} fill={i % 2 === 0 ? C.flowAmber : C.riverHighlight} stroke={T.outline} strokeWidth={0.008} />;
        })}
        {/* Mini label flat on model */}
        <rect x={0.56} y={0.10} width={0.38} height={0.14} rx={0.025} fill={C.panel} stroke={C.accent} strokeWidth={0.009} />
        <text x={0.75} y={0.195} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={800} fontSize={0.048}>
          BIBIR PELIMPAH
        </text>
      </g>,
    );
    if (gutterBoard) nodes.push(gutterBoard);
  }

  return { ground, nodes, defs: null, background };
}

/**
 * Set B (Cutaway): Conventional solid dam wall rapidly clogging with mountain silt & gravel (S03b).
 */
export function buildCloggedDamWorld(
  cs: CamSpace,
  f: number,
  env: Env,
  siltProgress: number,
): { ground: React.ReactNode[]; nodes: Node[]; defs: React.ReactNode; background: string } {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const p = clamp(siltProgress, 0, 1);

  const defs = (
    <linearGradient id="duj-dam-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={C.panelNight} />
      <stop offset="100%" stopColor={C.stormSkyTop} />
    </linearGradient>
  );

  // Riverbed channel floor
  ground.push(texturedGround(cs, rectY(-7, 7, -6, 6, 0.8), C.bankSoil, ["patches", "sand"], "dam-bed", 0));

  // Cutaway side walls of the gorge
  const backGorge = texturedPoly(
    cs,
    [v(-6, 0.8, 3.2), v(6, 0.8, 3.2), v(6, 6.2, 3.2), v(-6, 6.2, 3.2)],
    C.cliffRockDark,
    ["stone", "plaster"],
    "dam-gorge-back",
    1.5,
  );
  if (backGorge) nodes.push(backGorge);

  // Solid grey dam wall blocking the river at x = +0.4..+1.3 (centered cleanly in cutaway view)
  nodes.push(cbox(cs, v(0.85, 2.5, 0.4), v(0.95, 3.4, 3.0), C.damWallGrey, "solid-dam-wall", env, true));

  // Rising brown silt & gravel wedge trapped behind upstream face (x = -2.4..+0.38)
  const siltH = 0.9 + p * 2.0;
  nodes.push(cbox(cs, v(-1.0, 0.8 + siltH / 2, 0.4), v(2.75, siltH, 2.7), C.siltBrown, "trapped-silt-mass", env, true));

  // Muddy water forced over the top of the clogged silt
  const waterH = siltH + 0.45;
  nodes.push(cbox(cs, v(-1.0, 0.8 + waterH, 0.4), v(2.75, 0.42, 2.7), C.riverFloodBrown, "trapped-flood-water", env, false));

  // Downstream dried-out riverbed (x = +1.35..+4.2)
  const dryDown = texturedPoly(
    cs,
    [v(1.35, 0.86, -1.2), v(4.2, 0.86, -1.2), v(4.2, 0.86, 2.0), v(1.35, 0.86, 2.0)],
    C.dryEarthLight,
    ["patches"],
    "dam-dry-downstream",
    1.2,
  );
  if (dryDown) nodes.push(dryDown);

  // Warning crack lines on dam wall as silt peaks (p > 0.45)
  if (p > 0.45) {
    const crackOp = clamp((p - 0.45) / 0.3, 0, 1);
    const crackPts = [v(0.36, 3.9, 0.0), v(0.36, 3.2, 0.45), v(0.36, 2.6, 0.15), v(0.36, 1.8, 0.65)];
    const proj = crackPts.map((pt) => project(cs, pt));
    if (proj.every(Boolean)) {
      const d = `M ${proj[0]!.x.toFixed(1)} ${proj[0]!.y.toFixed(1)} L ${proj[1]!.x.toFixed(1)} ${proj[1]!.y.toFixed(1)} L ${proj[2]!.x.toFixed(1)} ${proj[2]!.y.toFixed(1)} L ${proj[3]!.x.toFixed(1)} ${proj[3]!.y.toFixed(1)}`;
      nodes.push({
        d: proj[1]!.z - 0.2,
        el: <path key="dam-crack" d={d} fill="none" stroke={C.warningRed} strokeWidth={8} strokeLinecap="round" opacity={crackOp} />,
      });
    }
  }

  // Animated tumbling gravel stones pushing into the silt pile
  const phase = (f * 0.09) % 1;
  for (let i = 0; i < 8; i++) {
    const u = (i / 8 + phase) % 1;
    const gx = -2.2 + u * 2.4;
    const gy = 0.8 + siltH + 0.15 + Math.sin(u * Math.PI * 3) * 0.1;
    const gz = -0.6 + (i % 4) * 0.65;
    const gp = project(cs, v(gx, gy, gz));
    if (gp && gp.z > 0.8) {
      nodes.push({
        d: gp.z - 0.15,
        el: <circle key={`silt-stone-${i}`} cx={gp.x} cy={gp.y} r={10} fill={C.gravelLight} stroke={T.outline} strokeWidth={2.5} />,
      });
    }
  }

  return { ground, nodes, defs, background: "url(#duj-dam-bg)" };
}
