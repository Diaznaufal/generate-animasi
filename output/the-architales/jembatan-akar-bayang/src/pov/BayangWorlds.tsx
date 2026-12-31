import React from "react";
import { Easing, interpolate } from "remotion";
import { Foliage, GrassTuft, TexOver, type TexLayer } from "../components/Texture";
import { NameTag } from "../kit/NameTag";
import type { PovRenderContext, PovSceneResult } from "../scenes/PovScene";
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
import { figure, handAt } from "./person";
import {
  H,
  W,
  add,
  depthOf,
  faceTurn,
  norm,
  polyPts,
  project,
  scale,
  v,
  type CamSpace,
  type Facing,
  type V3,
} from "./proj";

const C = T.c;

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const easeOut = (t: number) => Easing.bezier(0.22, 1, 0.36, 1)(clamp01(t));
const easeInOut = (t: number) => Easing.bezier(0.33, 0, 0.67, 1)(clamp01(t));

const ENV_DAY: Env = {
  mode: "sun",
  light: norm(v(-0.45, 0.82, -0.35)),
  warm: C.sunLight,
  fog: { near: 28, span: 65, max: 0.38, color: C.skyLow },
};

const ENV_ROOM: Env = {
  mode: "room",
  light: norm(v(-0.3, 0.9, -0.3)),
  warm: C.sunLight,
  warmAmt: 0.08,
};

const ENV_STORM: Env = {
  mode: "sun",
  light: norm(v(-0.35, 0.72, -0.5)),
  warm: C.stormSkyLow,
  fog: { near: 18, span: 55, max: 0.48, color: C.stormSkyLow },
};

const ENV_AHA: Env = {
  mode: "room",
  light: norm(v(-0.3, 0.85, -0.45)),
  warm: C.cambiumGlow,
  warmAmt: 0.05,
};

const ENV_GOLD: Env = {
  mode: "sun",
  light: norm(v(0.55, 0.42, -0.72)),
  warm: C.goldSkyLow,
  fog: { near: 26, span: 62, max: 0.42, color: C.goldSkyLow },
};

/** Textured 3D polygon with pattern matrix pinned to its world plane. */
function texPoly(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  seed: number,
  key: string,
  sw = 2.4,
): Node | null {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const center = pts.reduce((a, q) => add(a, scale(q, 1 / pts.length)), v(0, 0, 0));
  const shape = <polygon points={p} fill={fill} stroke={T.outline} strokeWidth={sw} strokeLinejoin="round" />;
  return {
    d: depthOf(cs, center),
    el: <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />,
  };
}

/** 3D thick polyline/ribbon rendered as screen-space stroked path in painter depth order. */
function worldCable(
  cs: CamSpace,
  pts: V3[],
  stroke: string,
  worldThickness: number,
  key: string,
  outline = true,
  opacity = 1,
): Node | null {
  const proj = pts.map((p) => project(cs, p));
  if (proj.some((p) => !p)) return null;
  const valid = proj as { x: number; y: number; z: number }[];
  const avgD = valid.reduce((s, p) => s + p.z, 0) / valid.length;
  const sw = Math.max(2, Math.min(36, (cs.cam.f * worldThickness) / Math.max(1.2, avgD)));
  const dStr = valid.map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  return {
    d: avgD,
    el: (
      <g key={key} opacity={opacity}>
        {outline ? (
          <path d={dStr} fill="none" stroke={T.outline} strokeWidth={sw + Math.max(2.5, sw * 0.34)} strokeLinecap="round" strokeLinejoin="round" />
        ) : null}
        <path d={dStr} fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  };
}

/** Clean untextured world-mapped sign/plaque using affineTo (lies flat on its 3D surface). */
function worldPlaque(
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  title: string,
  subtitle: string | null,
  key: string,
  opts: { bg?: string; accent?: string; titleColor?: string; opacity?: number; titleSize?: number } = {},
): Node | null {
  const tf = affineTo(cs, o, U, V);
  if (!tf) return null;
  const center = add(o, add(scale(U, 0.5), scale(V, 0.5)));
  const bg = opts.bg ?? C.panel;
  const accent = opts.accent ?? C.accent;
  const titleColor = opts.titleColor ?? C.text;
  const op = opts.opacity ?? 1;
  const ts = opts.titleSize ?? 0.24;
  return {
    d: depthOf(cs, center) - 0.06,
    el: (
      <g key={key} transform={tf} opacity={op}>
        <rect x={0} y={0} width={1} height={1} rx={0.12} fill={bg} stroke={accent} strokeWidth={0.045} />
        <text
          x={0.5}
          y={subtitle ? 0.41 : 0.54}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={T.font}
          fontWeight={900}
          fontSize={ts}
          fill={titleColor}
        >
          {title}
        </text>
        {subtitle ? (
          <text
            x={0.5}
            y={0.74}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={T.fontBody}
            fontWeight={700}
            fontSize={0.145}
            fill={accent}
          >
            {subtitle}
          </text>
        ) : null}
      </g>
    ),
  };
}

/** Screen-space HUD/telemetry pill kept strictly inside safe zones (never overlapping badge or captions). */
function screenCard(
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  subtitle: string | null,
  key: string,
  opts: { bg?: string; accent?: string; titleColor?: string; opacity?: number; titleSize?: number; subSize?: number } = {},
) {
  const op = opts.opacity ?? 1;
  if (op <= 0.01) return null;
  const bg = opts.bg ?? C.panel;
  const accent = opts.accent ?? C.accent;
  const titleColor = opts.titleColor ?? C.text;
  return (
    <g key={key} opacity={op}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={22} fill={bg} stroke={accent} strokeWidth={4} />
      <text
        x={x}
        y={subtitle ? y - h * 0.14 : y + 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={T.font}
        fontWeight={900}
        fontSize={opts.titleSize ?? 38}
        fill={titleColor}
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={x}
          y={y + h * 0.22}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={T.fontBody}
          fontWeight={700}
          fontSize={opts.subSize ?? 23}
          fill={accent}
        >
          {subtitle}
        </text>
      ) : null}
    </g>
  );
}

/** Catenary sag along the 25m Batang Bayang span (z in [-12.5, +12.5]). */
const bridgeY = (z: number, sag = 0.72) => {
  const u = Math.max(-1, Math.min(1, z / 12.5));
  return 10.0 - sag * (1 - u * u);
};

/** Layered Bukit Barisan valley sky + distant hills pushed to `ground`. */
function pushValleyBackdrop(
  cs: CamSpace,
  f: number,
  env: Env,
  mode: "day" | "storm" | "aha" | "gold",
  ground: React.ReactNode[],
) {
  if (mode === "day") {
    ground.push(...daySky(cs, f, env.light, `bayang-sky-${mode}`));
  } else {
    const top = mode === "storm" ? C.stormSkyTop : mode === "gold" ? C.goldSkyTop : C.nightSkyTop;
    const low = mode === "storm" ? C.stormSkyLow : mode === "gold" ? C.goldSkyLow : C.nightSkyLow;
    const gid = `sky-grad-${mode}`;
    ground.push(
      <g key={gid}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="1" stopColor={low} />
          </linearGradient>
        </defs>
        <rect x={-100} y={-100} width={W + 200} height={H + 200} fill={`url(#${gid})`} />
      </g>,
    );
    if (mode === "gold") {
      const sunPos = project(cs, add(cs.cam.pos, scale(env.light, 1600)));
      if (sunPos) {
        ground.push(
          <g key="gold-sun-glow">
            <defs>
              <radialGradient id="gold-sun-rg">
                <stop offset="0" stopColor={C.sunLight} stopOpacity={0.92} />
                <stop offset="0.35" stopColor={C.goldSkyLow} stopOpacity={0.48} />
                <stop offset="1" stopColor={C.goldSkyLow} stopOpacity={0} />
              </radialGradient>
            </defs>
            <circle cx={sunPos.x} cy={sunPos.y} r={460} fill="url(#gold-sun-rg)" />
          </g>,
        );
      }
    }
  }

  // Distant layered Bukit Barisan ridges in world space
  const farHillCol =
    mode === "storm"
      ? mixHex(C.hillFar, C.stormSkyTop, 0.45)
      : mode === "gold"
        ? mixHex(C.hillFar, C.goldSkyLow, 0.35)
        : mode === "aha"
          ? mixHex(C.hillFar, C.nightSkyTop, 0.55)
          : C.hillFar;
  const midHillCol =
    mode === "storm"
      ? mixHex(C.hillMid, C.stormSkyTop, 0.38)
      : mode === "gold"
        ? mixHex(C.hillMid, C.goldSkyTop, 0.25)
        : mode === "aha"
          ? mixHex(C.hillMid, C.nightSkyTop, 0.48)
          : C.hillMid;

  const ridgeFar: V3[] = [
    v(-85, -4, 62),
    v(-55, 24, 62),
    v(-24, 17, 62),
    v(8, 30, 62),
    v(38, 21, 62),
    v(75, 26, 62),
    v(90, -4, 62),
  ];
  const ridgeMid: V3[] = [
    v(-72, -4, 38),
    v(-42, 18, 38),
    v(-12, 13, 38),
    v(18, 21, 38),
    v(46, 15, 38),
    v(76, -4, 38),
  ];
  const ridgeSideL: V3[] = [
    v(-60, -4, -36),
    v(-56, 20, -10),
    v(-58, 16, 24),
    v(-62, -4, 52),
  ];
  const ridgeSideR: V3[] = [
    v(60, -4, -36),
    v(56, 22, -8),
    v(58, 17, 26),
    v(62, -4, 52),
  ];
  ground.push(
    flat(cs, ridgeFar, farHillCol, "hill-far", 0, 0.92),
    flat(cs, ridgeMid, midHillCol, "hill-mid", 0, 0.95),
    flat(cs, ridgeSideL, farHillCol, "hill-side-l", 0, 0.85),
    flat(cs, ridgeSideR, farHillCol, "hill-side-r", 0, 0.85),
  );
}

/** Sungai Batang Bayang, rocky cliffs, twin banyan trees, foreground trail props, and bridge variants. */
function buildValleyWorld(
  cs: CamSpace,
  env: Env,
  f: number,
  opts: {
    mode: "day" | "storm" | "aha" | "gold";
    bridgeStyle: "modern" | "flood1890" | "weaving" | "thick-load";
    breakProgress?: number;
    weaveProgress?: number;
    showPermanentBridge?: boolean;
    showForegroundProps?: boolean;
  },
  nodes: Node[],
  ground: React.ReactNode[],
) {
  pushValleyBackdrop(cs, f, env, opts.mode, ground);

  const isFlood = opts.bridgeStyle === "flood1890";
  const waterY = isFlood ? 3.2 : 0.0;
  const waterDeep = isFlood ? C.riverFloodBrown : opts.mode === "gold" ? mixHex(C.riverClearDeep, C.goldSkyLow, 0.25) : C.riverClearDeep;
  const waterMid = isFlood ? mixHex(C.riverFloodBrown, C.riverFloodFoam, 0.25) : opts.mode === "gold" ? mixHex(C.riverClearMid, C.goldSkyLow, 0.35) : C.riverClearMid;
  const foamCol = isFlood ? C.riverFloodFoam : opts.mode === "gold" ? C.sunLight : C.riverHighlight;

  // River bed & flowing surface
  ground.push(flat(cs, rectY(-46, 46, -16, 16, waterY), waterDeep, "river-base", 0, 1));
  const flowSpeed = isFlood ? 0.32 : 0.14;
  for (let i = 0; i < 9; i++) {
    const zBand = -10.5 + i * 2.6;
    const xShift = ((f * flowSpeed + i * 7.3) % 44) - 22;
    const wLen = isFlood ? 9.5 : 7.0;
    ground.push(
      flat(
        cs,
        rectY(xShift - wLen, xShift + wLen, zBand - 0.35, zBand + 0.35, waterY + 0.04),
        i % 2 === 0 ? waterMid : foamCol,
        `ripple-${i}`,
        0,
        i % 2 === 0 ? 0.65 : 0.42,
      ),
    );
  }

  // River boulders peeking out of water
  const boulders: [number, number, number][] = [
    [-8.5, -6.5, 1.3],
    [6.5, -4.5, 1.6],
    [-4.2, 5.2, 1.2],
    [10.2, 6.8, 1.5],
  ];
  for (let i = 0; i < boulders.length; i++) {
    const [bx, bz, br] = boulders[i];
    const bNode = cylinder(cs, env, v(bx, 0, bz), br, waterY - 0.4, waterY + (isFlood ? 0.45 : 1.1), C.cliffRockDark, `boulder-${i}`, {
      top: C.cliffRockLight,
      seg: 8,
    });
    if (bNode) nodes.push(bNode);
  }

  // Near cliff bank (z = -34..-12.5, y = 10.0) & Far cliff bank (z = 12.5..34, y = 10.0)
  // Pushed into `ground` in back-to-front order so actors, baskets, and bridges always sort cleanly above terrain.
  const nearTop = rectY(-24, 24, -34, -12.5, 10.0);
  const farTop = rectY(-24, 24, 12.5, 34, 10.0);
  const nearFace = [v(-24, waterY - 0.4, -12.5), v(24, waterY - 0.4, -12.5), v(24, 10.0, -12.5), v(-24, 10.0, -12.5)];
  const farFace = [v(-24, waterY - 0.4, 12.5), v(24, waterY - 0.4, 12.5), v(24, 10.0, 12.5), v(-24, 10.0, 12.5)];
  const farMossLip = [v(-24, 8.4, 12.42), v(24, 8.4, 12.42), v(24, 10.02, 12.42), v(-24, 10.02, 12.42)];
  const nearMossLip = [v(-24, 8.4, -12.42), v(24, 8.4, -12.42), v(24, 10.02, -12.42), v(-24, 10.02, -12.42)];

  const cliffCol = opts.mode === "storm" ? mixHex(C.cliffRockDark, C.stormSkyTop, 0.25) : C.cliffRockLight;
  const grassCol = opts.mode === "storm" ? C.bankGrassDark : opts.mode === "gold" ? mixHex(C.bankGrass, C.goldSkyLow, 0.2) : C.bankGrass;
  const mossCol = opts.mode === "storm" ? C.foliageDark : C.bankGrassDark;
  const pathCol = opts.mode === "storm" ? mixHex(C.bankSoil, C.cliffRockDark, 0.35) : C.bankSoil;

  const pushGroundTex = (pts: V3[], fill: string, layers: TexLayer[], seed: number, key: string, sw = 2.0) => {
    const n = texPoly(cs, pts, fill, layers, seed, key, sw);
    if (n) ground.push(n.el);
  };

  pushGroundTex(farFace, mixHex(cliffCol, C.cliffRockDark, 0.2), ["stone", "plaster"], 12, "cliff-far-face", 2.0);
  pushGroundTex(farMossLip, mossCol, ["grass", "patches"], 22, "cliff-far-moss", 1.4);
  pushGroundTex(farTop, grassCol, ["patches", "sand"], 14, "cliff-far-top", 1.6);
  pushGroundTex(rectY(-1.8, 1.8, 12.5, 26, 10.04), pathCol, ["patches", "sand"], 16, "path-far", 1.4);

  // Only draw near cliff face when camera is inside the river canyon (z > -12.5) so it never blocks near-bank views
  if (cs.cam.pos.z > -12.5) {
    pushGroundTex(nearFace, cliffCol, ["stone", "plaster"], 11, "cliff-near-face", 2.0);
    pushGroundTex(nearMossLip, mossCol, ["grass", "patches"], 21, "cliff-near-moss", 1.4);
  }
  pushGroundTex(nearTop, grassCol, ["patches", "sand"], 13, "cliff-near-top", 1.6);
  pushGroundTex(rectY(-1.8, 1.8, -26, -12.5, 10.04), pathCol, ["patches", "sand"], 15, "path-near", 1.4);

  // Hanging aerial vines draping off far cliff edge for organic Sumatran gorge character
  for (let i = 0; i < 6; i++) {
    const vx = -10.5 + i * 4.2;
    const vLen = 2.2 + (i % 3) * 1.1;
    const vine = worldCable(
      cs,
      [v(vx, 9.9, 12.35), v(vx + Math.sin(f * 0.05 + i) * 0.12, 9.9 - vLen * 0.5, 12.2), v(vx + Math.sin(f * 0.05 + i) * 0.2, 9.9 - vLen, 12.25)],
      C.rootLivingDark,
      0.08,
      `cliff-vine-${i}`,
      false,
      0.85,
    );
    if (vine) nodes.push(vine);
  }

  // Foreground wooden trail post + village basket with fabric cloth (ensures wood & fabric textures on Set A)
  if (opts.showForegroundProps !== false) {
    const post = box(cs, { x0: -2.8, x1: -2.55, y0: 10.0, y1: 11.15, z0: -14.8, z1: -14.55, color: C.woodDesk, tex: true }, "cliff-wood-post", env);
    nodes.push(post);
    const clothPts = [v(-3.3, 10.48, -15.4), v(-2.45, 10.48, -15.4), v(-2.45, 10.48, -14.8), v(-3.3, 10.48, -14.8)];
    const basket = box(cs, { x0: -3.25, x1: -2.5, y0: 10.0, y1: 10.48, z0: -15.35, z1: -14.85, color: C.woodDark, tex: true }, "village-basket", env);
    const basketCloth = texPoly(cs, clothPts, C.clothAccent, ["fabric"], 19, "village-basket-cloth", 1.8);
    nodes.push(basket);
    if (basketCloth) nodes.push(basketCloth);

    // Subtle low foreground grass tufts positioned away from center sightline & captions
    const tuftWorldPts: [number, number, number][] = [
      [-5.4, 10.0, -13.1],
      [4.4, 10.0, -13.0],
    ];
    tuftWorldPts.forEach(([tx, ty, tz], idx) => {
      const sp = sprite(
        cs,
        v(tx, ty, tz),
        0.58,
        140,
        `tuft-${idx}`,
        <GrassTuft
          x={0}
          y={0}
          fill={idx % 2 === 0 ? C.bankGrass : C.bankGrassDark}
          stroke={T.outline}
          strokeWidth={4}
          blades={4}
          width={160}
          height={95}
          depth={40}
          sway={Math.sin(f * 0.06 + idx * 1.4) * 10}
          seed={30 + idx}
        />,
      );
      if (sp) nodes.push(sp);
    });
  }

  // Twin Giant Banyan Trees (Ficus benjamina) flanking opposite cliff mouths so paths & sightlines stay open
  const drawBanyan = (bx: number, bz: number, tag: string, seedBase: number) => {
    const trunk = cylinder(cs, env, v(bx, 0, bz), 1.35, 9.8, 17.6, C.banyanTrunkLight, `banyan-trunk-${tag}`, {
      top: C.banyanTrunkDark,
      seg: 12,
    });
    if (trunk) nodes.push(trunk);

    // Buttress roots anchoring trunk into cliff
    const buttressPts = [
      v(bx - 2.0, 10.0, bz - 0.8),
      v(bx + 2.0, 10.0, bz - 0.8),
      v(bx + 1.1, 13.8, bz),
      v(bx - 1.1, 13.8, bz),
    ];
    const bTex = texPoly(cs, buttressPts, C.banyanTrunkDark, ["bark", "woodV"], seedBase, `banyan-bark-${tag}`, 2.0);
    if (bTex) nodes.push(bTex);

    // Layered tropical Foliage canopy clusters with subtle breeze sway
    const sway = Math.sin(f * 0.045 + seedBase) * 0.25;
    const crowns: [number, number, number, number, string][] = [
      [bx - 2.5 + sway, 17.2, bz - 0.6, 3.5, C.foliageDark],
      [bx + 2.5 + sway, 17.4, bz + 0.5, 3.4, C.foliageMid],
      [bx + sway * 1.2, 18.8, bz, 4.2, C.foliageLight],
      [bx - 1.3 + sway, 16.0, bz + 1.2, 2.6, C.foliageMid],
    ];
    crowns.forEach(([cx, cy, cz, rad, col], ci) => {
      const cCol = opts.mode === "gold" ? mixHex(col, C.goldSkyLow, 0.22) : opts.mode === "storm" ? mixHex(col, C.stormSkyTop, 0.3) : col;
      const sp = sprite(
        cs,
        v(cx, cy - rad, cz),
        rad * 2,
        240,
        `canopy-${tag}-${ci}`,
        <Foliage cx={0} cy={-120} r={112} fill={cCol} stroke={T.outline} strokeWidth={5} seed={seedBase + ci * 7} />,
      );
      if (sp) nodes.push(sp);
    });
  };

  drawBanyan(3.8, -13.4, "near", 41);
  drawBanyan(2.2, 14.8, "far", 63);

  // Bridge structure depending on era
  if (opts.bridgeStyle === "modern" || opts.bridgeStyle === "thick-load") {
    const segs = 16;
    const thicknessBoost = opts.bridgeStyle === "thick-load" ? 1.35 : 1.0;

    // Main woven catenary root cables (bottom + side rails)
    const offsets: [number, number, number, string][] = [
      [-0.78, 0.0, 0.26 * thicknessBoost, C.rootLivingDark],
      [0.78, 0.0, 0.26 * thicknessBoost, C.rootLivingDark],
      [-0.84, 1.05, 0.22 * thicknessBoost, C.rootLivingLight],
      [0.84, 1.05, 0.22 * thicknessBoost, C.rootLivingLight],
      [-0.80, 0.52, 0.18 * thicknessBoost, C.rootLivingMid],
      [0.80, 0.52, 0.18 * thicknessBoost, C.rootLivingMid],
    ];
    offsets.forEach(([ox, oy, th, col], oi) => {
      const pts: V3[] = [];
      for (let i = 0; i <= segs; i++) {
        const z = -13.6 + (i / segs) * 27.2;
        const wiggle = Math.sin(i * 1.15 + oi) * 0.06;
        pts.push(v(ox + wiggle, bridgeY(z, 0.78) + oy, z));
      }
      const cab = worldCable(cs, pts, col, th, `root-main-${oi}`, true);
      if (cab) nodes.push(cab);
    });

    // Diagonal criss-cross living root webbing along both handrails
    for (let i = 0; i < segs; i += 2) {
      const z0 = -12.2 + (i / segs) * 24.4;
      const z1 = -12.2 + ((i + 2) / segs) * 24.4;
      for (const side of [-0.82, 0.82]) {
        const webA = worldCable(cs, [v(side, bridgeY(z0, 0.78), z0), v(side, bridgeY(z1, 0.78) + 1.05, z1)], C.rootLivingMid, 0.11 * thicknessBoost, `web-a-${side}-${i}`, true);
        const webB = worldCable(cs, [v(side, bridgeY(z0, 0.78) + 1.05, z0), v(side, bridgeY(z1, 0.78), z1)], C.rootLivingLight, 0.10 * thicknessBoost, `web-b-${side}-${i}`, true);
        if (webA) nodes.push(webA);
        if (webB) nodes.push(webB);
      }
    }

    // Wooden deck planks over woven roots
    for (let i = 0; i < 18; i++) {
      const z0 = -12.2 + i * 1.35;
      const z1 = z0 + 0.92;
      const yDeck = bridgeY((z0 + z1) / 2, 0.78) + 0.06;
      const plankPts = [v(-0.76, yDeck, z0), v(0.76, yDeck, z0), v(0.76, yDeck, z1), v(-0.76, yDeck, z1)];
      const plank = texPoly(
        cs,
        plankPts,
        i % 2 === 0 ? C.deckPlankLight : C.deckPlankDark,
        ["wood"],
        100 + i,
        `plank-${i}`,
        1.5,
      );
      if (plank) nodes.push(plank);
    }

    // Modern preservation steel safety cables on both sides (Beat 1, 2, 5)
    if (opts.bridgeStyle === "modern") {
      for (const side of [-0.94, 0.94]) {
        const cPts: V3[] = [];
        for (let i = 0; i <= 12; i++) {
          const z = -13.0 + (i / 12) * 26.0;
          cPts.push(v(side, bridgeY(z, 0.62) + 1.28, z));
        }
        const steel = worldCable(cs, cPts, C.steelCable, 0.065, `steel-cable-${side}`, true);
        if (steel) nodes.push(steel);
      }
    }
  } else if (opts.bridgeStyle === "flood1890") {
    // Traditional bamboo footbridge snapping and washing away in the 1890 flood
    const brk = clamp01(opts.breakProgress ?? 0);
    const snapDrop = easeInOut(brk) * 4.2;
    const driftX = easeInOut(brk) * 5.8;

    // Left (near) broken half still sagging down from cliff
    for (const side of [-0.62, 0.62]) {
      const leftPts = [
        v(side, 10.0, -12.6),
        v(side + driftX * 0.15, 9.6 - snapDrop * 0.35, -7.2),
        v(side + driftX * 0.45, 9.1 - snapDrop * 0.92, -1.6),
      ];
      const bL = worldCable(cs, leftPts, C.bambooLight, 0.16, `bamboo-left-${side}`, true);
      if (bL) nodes.push(bL);

      // Far half breaking and sweeping sideways downstream
      const rightPts = [
        v(side + driftX * 0.85, 9.0 - snapDrop * 1.15, 1.8),
        v(side + driftX * 0.35, 9.5 - snapDrop * 0.45, 7.6),
        v(side, 10.0, 12.6),
      ];
      const bR = worldCable(cs, rightPts, C.bambooDark, 0.16, `bamboo-right-${side}`, true);
      if (bR) nodes.push(bR);
    }

    // Splintered bamboo slats drifting in flood current
    for (let i = 0; i < 6; i++) {
      const dz = -4.5 + i * 1.8;
      const dx = driftX * (0.6 + (i % 3) * 0.25) - 2.0 + i * 0.7;
      const slat = flatNode(
        cs,
        rectY(dx - 0.75, dx + 0.75, dz - 0.16, dz + 0.16, Math.max(waterY + 0.12, 9.2 - snapDrop * (0.7 + (i % 2) * 0.4))),
        i % 2 === 0 ? C.bambooLight : C.bambooDark,
        `bamboo-slat-${i}`,
        1.5,
      );
      if (slat) nodes.push(slat);
    }
  } else if (opts.bridgeStyle === "weaving") {
    // 1890-1916 bamboo guide poles with growing living banyan roots twining across
    const wp = clamp01(opts.weaveProgress ?? 0.6);
    for (const side of [-0.68, 0.68]) {
      const pole = worldCable(
        cs,
        [v(side, 10.0, -13.0), v(side, 9.65, 0), v(side, 10.0, 13.0)],
        C.bambooLight,
        0.13,
        `guide-bamboo-${side}`,
        true,
      );
      if (pole) nodes.push(pole);

      // Young roots advancing and thickening from both banks along bamboo guides
      const nearTipZ = -13.2 + wp * 14.2;
      const farTipZ = 13.2 - wp * 14.2;
      const nearPts: V3[] = [];
      const farPts: V3[] = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const zn = -13.2 + t * (nearTipZ + 13.2);
        const zf = 13.2 - t * (13.2 - farTipZ);
        nearPts.push(v(side + Math.sin(t * 9) * 0.14, bridgeY(zn, 0.45) + 0.18 + Math.cos(t * 9) * 0.1, zn));
        farPts.push(v(side - Math.sin(t * 9) * 0.14, bridgeY(zf, 0.45) + 0.18 + Math.cos(t * 9) * 0.1, zf));
      }
      const rootTh = 0.08 + wp * 0.14;
      const rn = worldCable(cs, nearPts, C.rootLivingLight, rootTh, `weave-near-${side}`, true);
      const rf = worldCable(cs, farPts, C.rootLivingMid, rootTh, `weave-far-${side}`, true);
      if (rn) nodes.push(rn);
      if (rf) nodes.push(rf);
    }
  }

  // Distant modern permanent bridge (Beat 5 payoff honesty)
  if (opts.showPermanentBridge) {
    const px = -21;
    const deck = box(
      cs,
      { x0: px - 2.2, x1: px + 2.2, y0: 9.8, y1: 10.6, z0: -14.5, z1: 14.5, color: C.modernBridgeLight, tex: true },
      "perm-bridge-deck",
      env,
    );
    const pierA = box(
      cs,
      { x0: px - 1.6, x1: px + 1.6, y0: 0, y1: 9.8, z0: -13.5, z1: -11.5, color: C.modernBridgeDark, tex: true },
      "perm-pier-a",
      env,
    );
    const pierB = box(
      cs,
      { x0: px - 1.6, x1: px + 1.6, y0: 0, y1: 9.8, z0: 11.5, z1: 13.5, color: C.modernBridgeDark, tex: true },
      "perm-pier-b",
      env,
    );
    const rail = box(
      cs,
      { x0: px + 2.0, x1: px + 2.2, y0: 10.6, y1: 11.6, z0: -14.0, z1: 14.0, color: C.steelCable },
      "perm-rail",
      env,
    );
    nodes.push(deck, pierA, pierB, rail);
  }
}

/** Study room with textured plaster walls, window opening to hills, wooden desk, and fabric cloth (Set B). */
function buildStudyRoom(
  cs: CamSpace,
  env: Env,
  f: number,
  mode: "day" | "aha",
  nodes: Node[],
  ground: React.ReactNode[],
) {
  const isDay = mode === "day";
  if (isDay) {
    ground.push(...daySky(cs, f, env.light, "room-window-sky"));
  } else {
    ground.push(<rect key="aha-bg" x={0} y={0} width={W} height={H} fill={C.nightSkyTop} />);
  }

  // Floor & walls around table at (3.0, 0, -0.4)
  const floorCol = isDay ? C.bankSoil : C.panelNight;
  const wallCol = isDay ? C.mapPaper : mixHex(C.nightSkyTop, C.nightSkyLow, 0.35);

  const floorNode = texPoly(cs, rectY(-2, 8, -5, 4, 0), floorCol, ["patches", "sand"], 201, "room-floor", 1.5);
  if (floorNode) ground.push(floorNode.el);

  // Back wall with a real window opening so hills/sky show through
  const wallL = texPoly(cs, [v(-2, 0, 2.2), v(1.5, 0, 2.2), v(1.5, 4.0, 2.2), v(-2, 4.0, 2.2)], wallCol, ["plaster"], 202, "wall-back-l", 1.8);
  const wallR = texPoly(cs, [v(4.8, 0, 2.2), v(8.0, 0, 2.2), v(8.0, 4.0, 2.2), v(4.8, 4.0, 2.2)], wallCol, ["plaster"], 203, "wall-back-r", 1.8);
  const wallBot = texPoly(cs, [v(1.5, 0, 2.2), v(4.8, 0, 2.2), v(4.8, 1.35, 2.2), v(1.5, 1.35, 2.2)], wallCol, ["plaster"], 204, "wall-back-bot", 1.8);
  const wallTop = texPoly(cs, [v(1.5, 3.05, 2.2), v(4.8, 3.05, 2.2), v(4.8, 4.0, 2.2), v(1.5, 4.0, 2.2)], wallCol, ["plaster"], 205, "wall-back-top", 1.8);
  const wallSide = texPoly(cs, [v(5.8, 0, -4.5), v(5.8, 0, 2.2), v(5.8, 4.0, 2.2), v(5.8, 4.0, -4.5)], mixHex(wallCol, C.panel, 0.14), ["plaster"], 206, "wall-side", 1.8);
  [wallL, wallR, wallBot, wallTop, wallSide].forEach((n) => {
    if (n) nodes.push(n);
  });

  // Distant green hill seen through window opening
  if (isDay) {
    ground.push(flat(cs, [v(-1, 0.8, 6.0), v(2.4, 2.6, 6.0), v(5.5, 2.1, 6.0), v(8, 0.8, 6.0)], C.hillMid, "win-hill", 0, 0.9));
  }

  // Wooden desk (top at y = 0.78 m) + red-terracotta cloth runner (fabric)
  // Legs sort behind tabletop (d + 1.5), tabletop & cloth sort underneath maps/props (d + 0.4)
  const deskTopPts = rectY(1.85, 4.15, -1.15, 0.35, 0.78);
  const deskBox = box(cs, { x0: 1.85, x1: 4.15, y0: 0.68, y1: 0.78, z0: -1.15, z1: 0.35, color: C.woodDesk, tex: true }, "study-desk-body", env);
  const deskWoodTop = texPoly(cs, deskTopPts, C.woodDesk, ["wood"], 207, "study-desk-top", 2.0);
  const clothPts = rectY(1.92, 2.38, -1.12, 0.32, 0.795);
  const deskCloth = texPoly(cs, clothPts, C.clothAccent, ["fabric"], 208, "study-desk-cloth", 1.6);
  const legA = box(cs, { x0: 1.95, x1: 2.1, y0: 0, y1: 0.68, z0: -1.05, z1: -0.9, color: C.woodDark }, "desk-leg-a", env);
  const legB = box(cs, { x0: 3.9, x1: 4.05, y0: 0, y1: 0.68, z0: -1.05, z1: -0.9, color: C.woodDark }, "desk-leg-b", env);
  nodes.push(
    { ...legA, d: legA.d + 1.5 },
    { ...legB, d: legB.d + 1.5 },
    { ...deskBox, d: deskBox.d + 0.6 },
  );
  if (deskWoodTop) nodes.push({ ...deskWoodTop, d: deskBox.d + 0.4 });
  if (deskCloth) nodes.push({ ...deskCloth, d: deskBox.d + 0.2 });
}

// ============================================================================
// S01 — Hook: Akar Makin Tebal vs Kayu Lapuk (S01a valley OTS, S01b close-up)
// ============================================================================
export function buildS01World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const overlayEls: React.ReactNode[] = [];

  if (shotId === "S01a") {
    buildValleyWorld(
      cs,
      ENV_DAY,
      absFrame,
      { mode: "day", bridgeStyle: "modern", showForegroundProps: true },
      nodes,
      ground,
    );

    // Modern Indonesian visitor (1.72m) stepping onto the living root bridge in center-right sightline
    const visZ = -1.5;
    const visPos = v(-0.1, bridgeY(visZ, 0.78) + 0.06, visZ);
    const turnP = easeInOut(interpolate(shotLocalFrame, [24, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const prevP = easeInOut(interpolate(Math.max(0, shotLocalFrame - 1), [24, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const fFrom: Facing = { x: 0.45, z: 0.89 };
    const fTo: Facing = { x: 0.12, z: 0.99 };
    const face = faceTurn(fFrom, fTo, turnP);
    const was = shotLocalFrame > 0 ? faceTurn(fFrom, fTo, prevP) : undefined;
    const vis = figure(
      cs,
      visPos,
      face,
      { kind: "kamu", bob: Math.sin(absFrame * 0.08) * 2.5, look: 0.25 },
      "s01-visitor",
      undefined,
      1,
      was,
    );
    if (vis) nodes.push(vis);

    // World plaque near bridge entrance (visible after CoverBadge docks or clean below center)
    const signOp = easeOut(interpolate(shotLocalFrame, [18, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const sign = worldPlaque(
      cs,
      v(1.2, 12.6, -11.0),
      v(3.4, 0, 0.2),
      v(0, -1.25, 0),
      "Sungai Batang Bayang",
      "Akar Beringin Hidup",
      "s01a-sign",
      { opacity: signOp, titleSize: 0.22 },
    );
    if (sign) nodes.push(sign);

    return { nodes, ground, background: C.skyTop, overlay: overlayEls.length ? <>{overlayEls}</> : undefined };
  }

  // S01b: Close 3D comparison at bridge anchor — decaying wood vs thickening living root
  buildValleyWorld(
    cs,
    ENV_AHA,
    absFrame,
    { mode: "aha", bridgeStyle: "modern", showForegroundProps: false },
    nodes,
    ground,
  );

  // Left: rotting dead wooden beam cracking apart
  const rotPulse = easeOut(interpolate(shotLocalFrame, [6, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const rotBeam = box(
    cs,
    { x0: -1.65, x1: -0.55, y0: 9.75, y1: 11.75, z0: -6.1, z1: -5.0, color: C.woodRotLight, tex: true },
    "s01b-wood-rot",
    ENV_AHA,
  );
  const rotCrack = worldCable(
    cs,
    [v(-1.35, 11.65, -6.15), v(-1.05, 11.05, -6.15), v(-1.25, 10.45, -6.15), v(-0.85, 9.85, -6.15)],
    C.woodRotDark,
    0.075 * (0.4 + 0.6 * rotPulse),
    "s01b-rot-crack",
    true,
  );
  nodes.push(rotBeam);
  if (rotCrack) nodes.push(rotCrack);

  // Right: intertwined living roots thickening with green vitality glow
  const thickScale = 1 + 0.34 * easeOut(interpolate(shotLocalFrame, [10, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const rootPtsA: V3[] = [];
  const rootPtsB: V3[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ry = 9.7 + t * 2.2;
    rootPtsA.push(v(0.85 + Math.sin(t * 7) * 0.24, ry, -5.5 + Math.cos(t * 7) * 0.22));
    rootPtsB.push(v(0.85 - Math.sin(t * 7) * 0.24, ry, -5.5 - Math.cos(t * 7) * 0.22));
  }
  const rA = worldCable(cs, rootPtsA, C.rootLivingLight, 0.24 * thickScale, "s01b-root-a", true);
  const rB = worldCable(cs, rootPtsB, C.rootLivingMid, 0.21 * thickScale, "s01b-root-b", true);
  const rGlow = worldCable(cs, rootPtsA, C.cambiumGlow, 0.08 * thickScale, "s01b-root-glow", false, 0.72);
  if (rA) nodes.push(rA);
  if (rB) nodes.push(rB);
  if (rGlow) nodes.push(rGlow);

  // Clean comparison badges inside safe zone (below top badge, above captions)
  const badgeOp = easeOut(interpolate(shotLocalFrame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  overlayEls.push(
    screenCard(280, 490, 390, 128, "KAYU LAPUK", "Melemah & Retak", "card-rot", {
      accent: C.warningRed,
      opacity: badgeOp,
      titleSize: 34,
    }),
    screenCard(785, 490, 430, 128, "AKAR HIDUP", "Tumbuh Makin Tebal", "card-living", {
      accent: C.healthyGreen,
      opacity: badgeOp,
      titleSize: 34,
    }),
  );

  return { nodes, ground, background: C.nightSkyTop, overlay: <>{overlayEls}</> };
}

// ============================================================================
// S02 — Scale & Geography: West Sumatra Map Desk (S02a) + 25m x 10m Valley (S02b)
// ============================================================================
export function buildS02World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const overlayEls: React.ReactNode[] = [];

  if (shotId === "S02a") {
    buildStudyRoom(cs, ENV_ROOM, absFrame, "day", nodes, ground);

    // West Sumatra map lying flat on desk via affineTo (sorted cleanly above tabletop)
    const mapTf = affineTo(cs, v(2.48, 0.805, 0.22), v(1.52, 0, 0), v(0, 0, -1.2));
    const pinPop = easeOut(interpolate(shotLocalFrame, [18, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const ringPulse = (absFrame % 36) / 36;
    if (mapTf) {
      nodes.push({
        d: depthOf(cs, v(3.0, 0.82, -0.4)) - 0.8,
        el: (
          <g key="sumbar-map" transform={mapTf}>
            <rect x={0} y={0} width={1} height={1} rx={0.04} fill={C.mapSea} stroke={T.outline} strokeWidth={0.025} />
            {/* Simplified Sumatra island silhouette running NW to SE */}
            <path
              d="M0.10 0.08 L0.28 0.12 L0.48 0.30 L0.66 0.48 L0.86 0.72 L0.92 0.88 L0.74 0.94 L0.54 0.78 L0.34 0.56 L0.18 0.34 L0.06 0.18 Z"
              fill={C.mapLand}
              stroke={T.outline}
              strokeWidth={0.022}
              strokeLinejoin="round"
            />
            {/* Highlighted West Sumatra region */}
            <path
              d="M0.34 0.44 L0.46 0.40 L0.56 0.56 L0.44 0.64 Z"
              fill={mixHex(C.accent, C.mapLand, 0.42)}
              stroke={C.accentSecondary}
              strokeWidth={0.018}
            />
            {/* Sungai Batang Bayang trace */}
            <path d="M0.39 0.56 Q0.44 0.53 0.50 0.51" fill="none" stroke={C.mapRiver} strokeWidth={0.02} strokeLinecap="round" />
            {/* Pulsing pin on Bayang Utara, Pesisir Selatan */}
            <g opacity={pinPop}>
              <circle cx={0.44} cy={0.55} r={0.04 + ringPulse * 0.11} fill="none" stroke={C.mapPinRed} strokeWidth={0.018} opacity={1 - ringPulse} />
              <circle cx={0.44} cy={0.55} r={0.045} fill={C.mapPinRed} stroke={C.text} strokeWidth={0.015} />
            </g>
            {/* Map title strip */}
            <rect x={0.08} y={0.78} width={0.82} height={0.16} rx={0.03} fill={C.panel} stroke={C.accent} strokeWidth={0.014} />
            <text x={0.49} y={0.865} textAnchor="middle" dominantBaseline="central" fontFamily={T.font} fontWeight={900} fontSize={0.056} fill={C.text}>
              SUMATERA BARAT
            </text>
          </g>
        ),
      });
    }

    overlayEls.push(
      screenCard(540, 465, 760, 134, "Bayang Utara, Pesisir Selatan", "Sumatera Barat · Titian Aka", "s02a-loc-card", {
        opacity: pinPop,
        titleSize: 38,
        subSize: 25,
      }),
    );

    return { nodes, ground, background: C.skyTop, overlay: <>{overlayEls}</> };
  }

  // S02b: Wide valley view showing ~25m span, ~10m height above water, and 1.72m visitor at midspan
  buildValleyWorld(
    cs,
    ENV_DAY,
    absFrame,
    { mode: "day", bridgeStyle: "modern", showForegroundProps: false },
    nodes,
    ground,
  );

  // Visitor standing at midspan for immediate human-to-bridge scale
  const midPos = v(0.0, bridgeY(0, 0.78) + 0.08, 0.0);
  const midVis = figure(
    cs,
    midPos,
    { x: 0.9, z: -0.4 },
    { kind: "kamu", bob: Math.sin(absFrame * 0.08) * 1.5, look: 0 },
    "s02b-scale-visitor",
  );
  if (midVis) nodes.push(midVis);

  // 3D dimension guides: 25m span along bridge, 10m vertical drop to river
  const dimOp = easeOut(interpolate(shotLocalFrame, [8, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const spanLine = worldCable(cs, [v(0, 12.8, -12.5), v(0, 12.8, 12.5)], C.accent, 0.14, "dim-span-25m", true, dimOp);
  const heightLine = worldCable(cs, [v(1.6, 0.2, -2.0), v(1.6, 9.6, -2.0)], C.riverHighlight, 0.14, "dim-height-10m", true, dimOp);
  if (spanLine) nodes.push(spanLine);
  if (heightLine) nodes.push(heightLine);

  const pSpan = project(cs, v(0, 13.7, 0));
  const pDrop = project(cs, v(2.4, 4.9, -2.0));
  if (pSpan) {
    overlayEls.push(
      screenCard(Math.max(250, Math.min(830, pSpan.x)), Math.max(410, Math.min(620, pSpan.y)), 470, 118, "Panjang ~25 m", "Lebar 1,5 m · Skala Manusia 1,7 m", "s02b-span-card", {
        opacity: dimOp,
        titleSize: 38,
        subSize: 22,
      }),
    );
  }
  if (pDrop) {
    overlayEls.push(
      screenCard(Math.max(250, Math.min(830, pDrop.x)), Math.max(760, Math.min(1060, pDrop.y)), 340, 108, "Tinggi ~10 m", "Di Atas Permukaan Air", "s02b-drop-card", {
        accent: C.riverHighlight,
        opacity: dimOp,
        titleSize: 36,
        subSize: 21,
      }),
    );
  }

  return { nodes, ground, background: C.skyTop, overlay: <>{overlayEls}</> };
}

// ============================================================================
// S03 — Threat: 1890 Flood Breaking Bamboo Bridge (S03a) + Cut-off Villagers (S03b)
// ============================================================================
export function buildS03World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const overlayEls: React.ReactNode[] = [];

  const breakProg = shotId === "S03a" ? interpolate(shotLocalFrame, [20, 74], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;

  buildValleyWorld(
    cs,
    ENV_STORM,
    absFrame,
    { mode: "storm", bridgeStyle: "flood1890", breakProgress: breakProg, showForegroundProps: shotId === "S03b" },
    nodes,
    ground,
  );

  // Heavy slanted storm rain streaks in screen overlay
  const rainLines = Array.from({ length: 34 }, (_, i) => {
    const rx = ((i * 97 + absFrame * 23) % (W + 180)) - 90;
    const ry = ((i * 151 + absFrame * 58) % (H + 220)) - 110;
    return (
      <line
        key={`rain-${i}`}
        x1={rx}
        y1={ry}
        x2={rx - 22}
        y2={ry + 78}
        stroke={C.riverHighlight}
        strokeWidth={2.4}
        opacity={0.28 + (i % 3) * 0.1}
        strokeLinecap="round"
      />
    );
  });
  overlayEls.push(<g key="storm-rain">{rainLines}</g>);

  if (shotId === "S03a") {
    const badgeOp = easeOut(interpolate(shotLocalFrame, [6, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    overlayEls.push(
      screenCard(540, 465, 580, 128, "Sekitar Tahun 1890", "Banjir Deras Menyapu Titian Bambu", "s03a-card", {
        bg: C.panelNight,
        accent: C.warningRed,
        opacity: badgeOp,
        titleSize: 38,
        subSize: 23,
      }),
    );
    return { nodes, ground, background: C.stormSkyTop, overlay: <>{overlayEls}</> };
  }

  // S03b: 1890 Minangkabau villager + child student halted at broken cliff edge
  const wPos = v(-1.2, 10.0, -13.4);
  const cPos = v(-0.1, 10.0, -13.0);
  const villager = figure(
    cs,
    wPos,
    { x: 0.15, z: 0.98 },
    { kind: "kamu", costume: "minang-harian-1900", bob: Math.sin(absFrame * 0.09) * 1.5, look: 0.1 },
    "s03b-warga-1890",
  );
  // Child student scaled to ~1.28m using same sourced period attire
  const childFoot = project(cs, cPos);
  const childNode = figure(
    cs,
    cPos,
    { x: 0.25, z: 0.96 },
    { kind: "kamu", costume: "minang-harian-1900", bob: Math.sin(absFrame * 0.11 + 1) * 1.2 },
    "s03b-anak-mengaji",
  );
  if (villager) nodes.push(villager);
  if (childNode && childFoot) {
    nodes.push({
      d: childNode.d,
      el: (
        <g
          key="s03b-anak-scaled"
          transform={`translate(${childFoot.x.toFixed(1)} ${childFoot.y.toFixed(1)}) scale(0.75) translate(${(-childFoot.x).toFixed(1)} ${(-childFoot.y).toFixed(1)})`}
        >
          {childNode.el}
        </g>
      ),
    });
  }
  ground.push(feetShadow(cs, ENV_STORM, wPos, "s03b-w-sh", 0.9), feetShadow(cs, ENV_STORM, cPos, "s03b-c-sh", 0.7));

  const cutOp = easeOut(interpolate(shotLocalFrame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  overlayEls.push(
    screenCard(540, 465, 580, 124, "Akses Antarkampung Terputus", "Warga & Anak Mengaji Terhenti", "s03b-card", {
      bg: C.panelNight,
      accent: C.warningRed,
      opacity: cutOp,
      titleSize: 34,
      subSize: 23,
    }),
  );

  return { nodes, ground, background: C.stormSkyTop, overlay: <>{overlayEls}</> };
}

// ============================================================================
// S04 — Secret: Branch Analogy (S04a), Pakiah Sokan (S04b), Inosculation (S04c), Load Check (S04d)
// ============================================================================
export function buildS04World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const overlayEls: React.ReactNode[] = [];

  if (shotId === "S04a") {
    // Analogy desk: living branches twisting and thickening into a living rope
    buildStudyRoom(cs, ENV_AHA, absFrame, "aha", nodes, ground);

    const grow = easeInOut(interpolate(shotLocalFrame, [8, 72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const ptsA: V3[] = [];
    const ptsB: V3[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const x = 2.15 + t * 1.75;
      const ang = t * Math.PI * 5 + grow * 1.4;
      ptsA.push(v(x, 0.96 + Math.sin(ang) * 0.08, -0.4 + Math.cos(ang) * 0.08));
      ptsB.push(v(x, 0.96 - Math.sin(ang) * 0.08, -0.4 - Math.cos(ang) * 0.08));
    }
    const thick = 0.045 + grow * 0.075;
    const bA = worldCable(cs, ptsA, C.rootLivingLight, thick, "s04a-branch-a", true);
    const bB = worldCable(cs, ptsB, C.cambiumGlow, thick * 0.92, "s04a-branch-b", true);
    if (bA) nodes.push(bA);
    if (bB) nodes.push(bB);

    // Tiny sprouting leaves along living branch
    [2.55, 3.05, 3.52].forEach((lx, idx) => {
      const leaf = sprite(
        cs,
        v(lx, 1.02, -0.35),
        0.24 + grow * 0.14,
        120,
        `s04a-leaf-${idx}`,
        <Foliage cx={0} cy={-60} r={52} fill={C.foliageLight} stroke={T.outline} strokeWidth={5} seed={80 + idx} />,
      );
      if (leaf) nodes.push(leaf);
    });

    const plaque = worldPlaque(
      cs,
      v(2.45, 0.81, 0.18),
      v(1.2, 0, 0),
      v(0, 0, -0.35),
      "Tali Ranting Hidup",
      "Menebal Tiap Musim",
      "s04a-plaque",
      { bg: C.panelNight, accent: C.cambiumGlow, titleSize: 0.25 },
    );
    if (plaque) nodes.push(plaque);

    overlayEls.push(
      screenCard(540, 465, 590, 126, "Analogi Tali Ranting Hidup", "Makin Tumbuh · Makin Tebal", "s04a-card", {
        bg: C.panelNight,
        accent: C.cambiumGlow,
        opacity: easeOut(interpolate(shotLocalFrame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
        titleSize: 35,
        subSize: 23,
      }),
    );
    return { nodes, ground, background: C.nightSkyTop, overlay: <>{overlayEls}</> };
  }

  if (shotId === "S04b") {
    // Pakiah Sokan weaving banyan roots onto bamboo guide poles (1890 -> 1916 · 26 Tahun)
    const weaveProg = easeInOut(interpolate(shotLocalFrame, [0, 130], [0.18, 0.92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    buildValleyWorld(
      cs,
      ENV_AHA,
      absFrame,
      { mode: "aha", bridgeStyle: "weaving", weaveProgress: weaveProg, showForegroundProps: true },
      nodes,
      ground,
    );

    const pPos = v(-1.1, 10.0, -12.3);
    const handTarget = v(-0.55, 10.85 + Math.sin(absFrame * 0.14) * 0.1, -11.3);
    const rHand = handAt(cs, pPos, handTarget);
    const pakiah = figure(
      cs,
      pPos,
      { x: 0.25, z: 0.96 },
      {
        kind: "kamu",
        costume: "minang-ulama-1900",
        bob: Math.sin(absFrame * 0.08) * 1.6,
        handR: rHand ?? undefined,
      },
      "s04b-pakiah-sokan",
    );
    if (pakiah) nodes.push(pakiah);
    ground.push(feetShadow(cs, ENV_AHA, pPos, "s04b-pakiah-sh", 0.9));

    // Required world NameTag for Pakiah Sokan from first appearance (clamped cleanly inside safe zone)
    const headPt = project(cs, v(pPos.x, pPos.y + 2.08, pPos.z));
    if (headPt) {
      overlayEls.push(
        <NameTag
          key="tag-pakiah-sokan"
          x={Math.max(200, Math.min(760, headPt.x))}
          y={Math.max(410, Math.min(1150, headPt.y))}
          text="Pakiah Sokan"
          size={28}
          opacity={1}
          pointer
          fontFamily={T.font}
          panelColor={C.panelNight}
          accentColor={C.accent}
          textColor={C.text}
        />,
      );
    }

    const yr = Math.round(1890 + weaveProg * 26);
    overlayEls.push(
      screenCard(540, 445, 580, 124, `${yr} · 1890–1916`, "26 Tahun Perajutan Akar Beringin", "s04b-year-card", {
        bg: C.panelNight,
        accent: C.accent,
        opacity: 1,
        titleSize: 38,
        subSize: 22,
      }),
    );

    return { nodes, ground, background: C.nightSkyTop, overlay: <>{overlayEls}</> };
  }

  if (shotId === "S04c") {
    // Macro 3D Cutaway: Two Ficus roots pressing together, cambium fusing (Inosculation) & nutrients flowing
    ground.push(<rect key="s04c-bg" x={0} y={0} width={W} height={H} fill={C.nightSkyTop} />);

    // Subtle textured analytical backdrop wall behind the root cross-section
    const bgWall = texPoly(
      cs,
      [v(-5, 0.5, 3.0), v(5, 0.5, 3.0), v(5, 7.5, 3.0), v(-5, 7.5, 3.0)],
      mixHex(C.nightSkyTop, C.nightSkyLow, 0.25),
      ["plaster"],
      301,
      "s04c-wall",
      1.0,
    );
    if (bgWall) nodes.push(bgWall);

    const fuse = easeInOut(interpolate(shotLocalFrame, [10, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const sep = 0.72 - fuse * 0.26;
    const radius = 0.44 + fuse * 0.16;

    // Two parallel cross-sectioned Ficus roots converging & fusing (lifted clear above caption band)
    const rootL = cylinder(cs, ENV_AHA, v(-sep, 0, 0), radius, 2.45, 5.25, C.rootLivingMid, "s04c-root-l", {
      top: C.rootCore,
      seg: 16,
    });
    const rootR = cylinder(cs, ENV_AHA, v(sep, 0, 0), radius, 2.45, 5.25, C.rootLivingLight, "s04c-root-r", {
      top: C.rootCore,
      seg: 16,
    });
    if (rootL) nodes.push(rootL);
    if (rootR) nodes.push(rootR);

    // Glowing fused cambium bridge expanding smoothly along the contact seam (no 1-frame pop)
    const seamOp = easeInOut(clamp01((fuse - 0.05) / 0.35));
    if (seamOp > 0.01) {
      const seam = cylinder(cs, ENV_AHA, v(0, 0, -0.05), 0.06 + fuse * 0.38, 2.5, 5.2, C.cambiumGlow, "s04c-cambium-fuse", {
        top: C.nutrientGreen,
        seg: 12,
        glow: true,
      });
      if (seam) {
        nodes.push({
          d: seam.d,
          el: <g key="s04c-cambium-fade" opacity={seamOp}>{seam.el}</g>,
        });
      }
    }

    // Concentric vascular cambium rings on top cutaway faces
    [-sep, sep].forEach((rx, idx) => {
      const topCenter = project(cs, v(rx, 5.26, 0));
      const topEdge = project(cs, v(rx + radius * 0.65, 5.26, 0));
      if (topCenter && topEdge) {
        const rr = Math.max(12, Math.abs(topEdge.x - topCenter.x));
        overlayEls.push(
          <ellipse
            key={`cambium-ring-${idx}`}
            cx={topCenter.x}
            cy={topCenter.y}
            rx={rr}
            ry={rr * 0.36}
            fill="none"
            stroke={C.cambiumGlow}
            strokeWidth={5}
            opacity={0.75 + fuse * 0.25}
          />,
        );
      }
    });

    // Animated nutrient particles flowing vertically through both living roots
    for (let i = 0; i < 8; i++) {
      const u = ((absFrame * 0.032 + i * 0.125) % 1);
      const ny = 2.6 + u * 2.5;
      const nx = i % 2 === 0 ? -sep * 0.85 : sep * 0.85;
      const pDot = project(cs, v(nx, ny, -radius - 0.08));
      if (pDot) {
        overlayEls.push(
          <circle
            key={`nutr-${i}`}
            cx={pDot.x}
            cy={pDot.y}
            r={11 + fuse * 5}
            fill={C.nutrientGreen}
            stroke={T.outline}
            strokeWidth={3}
            opacity={0.92}
          />,
        );
      }
    }

    overlayEls.push(
      screenCard(540, 445, 620, 128, "Inosculation · Akar Ficus", "Kambium Menyatu & Aliran Nutrisi Aktif", "s04c-card", {
        bg: C.panelNight,
        accent: C.cambiumGlow,
        opacity: 1,
        titleSize: 36,
        subSize: 22,
      }),
    );

    return { nodes, ground, background: C.nightSkyTop, overlay: <>{overlayEls}</> };
  }

  // S04d: Elevated 3/4 view of mature thickened root web holding downward load + compact source card
  buildValleyWorld(
    cs,
    ENV_AHA,
    absFrame,
    { mode: "aha", bridgeStyle: "thick-load", showForegroundProps: false },
    nodes,
    ground,
  );

  // Downward load force arrows with crisp arrowheads pointing onto the root deck
  const holdOp = easeOut(interpolate(shotLocalFrame, [4, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  [-4.5, 0, 4.5].forEach((az, idx) => {
    const bob = Math.sin(absFrame * 0.16 + idx) * 0.22;
    const tipY = 10.65 + bob;
    const arr = worldCable(
      cs,
      [v(0, 13.5 + bob, az), v(0, tipY, az)],
      C.accent,
      0.22,
      `s04d-load-${idx}`,
      true,
      holdOp,
    );
    if (arr) nodes.push(arr);
    const pTip = project(cs, v(0, tipY - 0.22, az));
    if (pTip) {
      overlayEls.push(
        <polygon
          key={`s04d-head-${idx}`}
          points={`${pTip.x},${pTip.y + 22} ${pTip.x - 20},${pTip.y - 12} ${pTip.x + 20},${pTip.y - 12}`}
          fill={C.accent}
          stroke={T.outline}
          strokeWidth={4}
          strokeLinejoin="round"
          opacity={holdOp}
        />,
      );
    }
  });

  overlayEls.push(
    screenCard(540, 445, 580, 126, "Daya Tarik Bertambah", "Anyaman Akar Menebal Menahan Beban", "s04d-meter", {
      bg: C.panelNight,
      accent: C.healthyGreen,
      opacity: holdOp,
      titleSize: 36,
      subSize: 22,
    }),
    screenCard(540, 1110, 760, 74, "Sumber: Pemkab Pesisir Selatan · Scientific Reports (2019)", null, "s04d-source", {
      bg: C.panelNight,
      accent: C.textSecondary,
      titleColor: C.textSecondary,
      opacity: holdOp * 0.94,
      titleSize: 21,
    }),
  );

  return { nodes, ground, background: C.nightSkyTop, overlay: <>{overlayEls}</> };
}

// ============================================================================
// S05 — Legacy & CTA: Golden-Hour Titian Aka (S05a) + Permanent Bridge Panorama (S05b)
// ============================================================================
export function buildS05World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const overlayEls: React.ReactNode[] = [];

  buildValleyWorld(
    cs,
    ENV_GOLD,
    absFrame,
    {
      mode: "gold",
      bridgeStyle: "modern",
      showPermanentBridge: shotId === "S05b",
      showForegroundProps: shotId === "S05a",
    },
    nodes,
    ground,
  );

  // Warm floating afternoon dust motes in screen overlay
  const motes = Array.from({ length: 18 }, (_, i) => {
    const mx = ((i * 137 + absFrame * 1.4) % (W - 80)) + 40;
    const my = 340 + ((i * 93 + Math.sin(absFrame * 0.04 + i) * 35) % 860);
    return <circle key={`mote-${i}`} cx={mx} cy={my} r={3.5 + (i % 3) * 1.8} fill={C.sunLight} opacity={0.42} />;
  });
  overlayEls.push(<g key="gold-motes">{motes}</g>);

  if (shotId === "S05a") {
    // Visitor stepping smoothly along Titian Aka deck planks right in center frame with gentle faceTurn
    const walkZ = -6.0 + easeInOut(interpolate(shotLocalFrame, [0, 150], [0, 2.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const visPos = v(-0.05, bridgeY(walkZ, 0.78) + 0.06, walkZ);
    const turnP = easeInOut(interpolate(shotLocalFrame, [28, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const prevP = easeInOut(interpolate(Math.max(0, shotLocalFrame - 1), [28, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    const fFrom: Facing = { x: 0.45, z: 0.89 };
    const fTo: Facing = { x: -0.25, z: 0.96 };
    const vis = figure(
      cs,
      visPos,
      faceTurn(fFrom, fTo, turnP),
      { kind: "kamu", bob: Math.sin(absFrame * 0.14) * 3.0, look: 0.15 },
      "s05a-visitor",
      undefined,
      1,
      shotLocalFrame > 0 ? faceTurn(fFrom, fTo, prevP) : undefined,
    );
    if (vis) nodes.push(vis);

    const cardOp = easeOut(interpolate(shotLocalFrame, [10, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    overlayEls.push(
      screenCard(540, 445, 650, 130, "Titian Aka · Sejak 1916", ">100 Tahun · Dijaga Kawat Pengaman", "s05a-heritage", {
        bg: C.panelGold,
        accent: C.accent,
        opacity: cardOp,
        titleSize: 38,
        subSize: 23,
      }),
    );

    return { nodes, ground, background: C.goldSkyTop, overlay: <>{overlayEls}</> };
  }

  // S05b: Golden pull-back panorama showing Titian Aka + distant permanent bridge
  const panoOp = easeOut(interpolate(shotLocalFrame, [6, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const permPt = project(cs, v(-21, 12.2, 0));
  if (permPt) {
    overlayEls.push(
      <NameTag
        key="tag-perm-bridge"
        x={Math.max(210, Math.min(870, permPt.x))}
        y={Math.max(600, Math.min(1080, permPt.y))}
        text="Jembatan Permanen"
        size={24}
        opacity={panoOp}
        pointer
        fontFamily={T.font}
        panelColor={C.panelGold}
        accentColor={C.steelCable}
        textColor={C.text}
      />,
    );
  }
  overlayEls.push(
    screenCard(540, 445, 650, 126, "Warisan Budaya Pesisir Selatan", "Titian Aka · Bayang Utara, Sumatera Barat", "s05b-final-card", {
      bg: C.panelGold,
      accent: C.accent,
      opacity: panoOp,
      titleSize: 35,
      subSize: 22,
    }),
  );

  return { nodes, ground, background: C.goldSkyTop, overlay: <>{overlayEls}</> };
}
