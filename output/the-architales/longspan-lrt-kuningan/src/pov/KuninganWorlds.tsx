import React from "react";
import { Foliage, TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import {
  box,
  castShadow,
  corners,
  daySky,
  flat,
  flatNode,
  rectY,
  sprite,
  strokeAt,
  texTf,
  type Env,
  type Node,
} from "./engine";
import { add, depthOf, norm, polyPts, project, scale, sub, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

/** Parametric centerline of the 148 m curved LRT Kuningan viaduct (s in [-1, 1]). */
export function longspanPoint(s: number): V3 {
  const x = s * 28.0;
  // Curved arc bowing toward +z over the center of Simpang Kuningan (radius visual exaggeration for clear 3D read)
  const z = 11.5 - s * s * 10.5;
  // Subtle deck elevation: 16.0 m at west pier, cresting 17.0 m at center, 16.4 m at east pier
  const y = 16.2 + (1 - s * s) * 0.9 - s * 0.2;
  return v(x, y, z);
}

/** Unit horizontal tangent along the curved viaduct at parameter s. */
export function longspanTangent(s: number): V3 {
  const eps = 0.01;
  return norm(sub(longspanPoint(s + eps), longspanPoint(s - eps)));
}

/** Unit horizontal normal pointing outward from curve center at s. */
export function longspanNormal(s: number): V3 {
  const t = longspanTangent(s);
  return norm(v(-t.z, 0, t.x));
}

export function makeKuninganEnv(mode: "day" | "tension" | "aha" | "gold", fx: { noise?: number; shadow?: number; fog?: number }): Env {
  if (mode === "tension") {
    return {
      mode: "sun",
      light: norm(v(-0.4, 0.85, -0.35)),
      warm: C.nightSkyLow,
      fog: { near: 26, span: 75, max: 0.45, color: C.nightSkyTop },
      fx,
    };
  }
  if (mode === "aha") {
    return {
      mode: "room",
      light: norm(v(0.25, 0.92, -0.3)),
      warm: C.tendonCyan,
      warmAmt: 0.08,
      fx,
    };
  }
  if (mode === "gold") {
    return {
      mode: "sun",
      light: norm(v(-0.72, 0.42, -0.55)),
      warm: C.sunLight,
      fog: { near: 36, span: 90, max: 0.36, color: C.goldSkyLow },
      fx,
    };
  }
  return {
    mode: "sun",
    light: norm(v(-0.55, 0.78, -0.45)),
    warm: C.sunLight,
    fog: { near: 42, span: 105, max: 0.32, color: C.skyLow },
    fx,
  };
}

/** Push sky backdrop (daySky for day; rich multi-stop gradient for tension/aha/gold). */
export function pushSky(
  ground: React.ReactNode[],
  cs: CamSpace,
  absFrame: number,
  mode: "day" | "tension" | "aha" | "gold",
  key: string,
): { bg: string; defs: React.ReactNode } {
  if (mode === "day") {
    ground.push(...daySky(cs, absFrame, norm(v(-0.55, 0.72, 0.42)), key));
    return { bg: C.skyTop, defs: null };
  }
  if (mode === "gold") {
    const gid = `${key}-gold-sky`;
    ground.push(
      <g key={gid}>
        <rect x={-120} y={-120} width={1320} height={2160} fill={`url(#${gid})`} />
        <circle cx={290} cy={520} r={340} fill={C.sunLight} opacity={0.34} />
        <circle cx={290} cy={520} r={110} fill="#FFF8E2" opacity={0.62} />
      </g>,
    );
    return {
      bg: C.goldSkyTop,
      defs: (
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.goldSkyTop} />
          <stop offset="0.52" stopColor={C.accentSecondary} />
          <stop offset="1" stopColor={C.goldSkyLow} />
        </linearGradient>
      ),
    };
  }
  const gid = `${key}-night-sky`;
  const top = mode === "tension" ? C.panelNight : C.nightSkyTop;
  const bot = mode === "tension" ? C.nightSkyTop : C.nightSkyLow;
  ground.push(<rect key={gid} x={-120} y={-120} width={1320} height={2160} fill={`url(#${gid})`} />);
  return {
    bg: top,
    defs: (
      <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="0.65" stopColor={bot} />
        <stop offset="1" stopColor={mixHex(bot, C.panel, 0.35)} />
      </linearGradient>
    ),
  };
}

/** Textured polygon helper pinned to 3D world plane via texTf. */
export function texturedQuad(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric" | "grass" | "leaf" | "slab")[],
  key: string,
  seed: number,
  stroke = 0,
  opacity = 1,
): React.ReactNode {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const shape = <polygon points={p} fill={fill} stroke={stroke ? T.outline : "none"} strokeWidth={stroke} strokeLinejoin="round" opacity={opacity} />;
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
}

/** Textured sortable node pinned to 3D world plane via texTf. */
export function texturedFlatNode(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric" | "grass" | "leaf" | "slab")[],
  key: string,
  seed: number,
  stroke = 0,
): Node | null {
  const el = texturedQuad(cs, pts, fill, layers, key, seed, stroke);
  if (!el) return null;
  const c = pts.reduce((a, pt) => add(a, scale(pt, 1 / pts.length)), v(0, 0, 0));
  return { d: depthOf(cs, c), el };
}

/** Build one extruded 3D curved concrete box-girder segment between parameter s0 and s1. */
export function pushBoxGirderSegment(
  nodes: Node[],
  cs: CamSpace,
  env: Env,
  s0: number,
  s1: number,
  key: string,
  opts: {
    highlight?: string;
    twistDeg?: number;
    textured?: boolean;
    showRails?: boolean;
  } = {},
) {
  const c0 = longspanPoint(s0);
  const c1 = longspanPoint(s1);
  const n0 = longspanNormal(s0);
  const n1 = longspanNormal(s1);
  const twistRad = ((opts.twistDeg ?? 0) * Math.PI) / 180;

  const pt = (c: V3, n: V3, lat: number, dy: number): V3 => {
    const ry = dy * Math.cos(twistRad) - lat * Math.sin(twistRad);
    const rlat = lat * Math.cos(twistRad) + dy * Math.sin(twistRad);
    return add(c, add(scale(n, rlat), v(0, ry, 0)));
  };

  // Trapezoidal concrete box girder profile: wide top deck (5.2 m), narrow bottom soffit (3.0 m), depth 2.6 m
  const wTop = 2.6;
  const wBot = 1.5;
  const hBox = 2.5;
  const tl0 = pt(c0, n0, -wTop, 0.35);
  const tr0 = pt(c0, n0, wTop, 0.35);
  const tl1 = pt(c1, n1, -wTop, 0.35);
  const tr1 = pt(c1, n1, wTop, 0.35);
  const bl0 = pt(c0, n0, -wBot, -hBox);
  const br0 = pt(c0, n0, wBot, -hBox);
  const bl1 = pt(c1, n1, -wBot, -hBox);
  const br1 = pt(c1, n1, wBot, -hBox);

  const mid = scale(add(c0, c1), 0.5);
  const d = depthOf(cs, mid);
  const sw = strokeAt(cs, d) * 0.9;

  const topCol = opts.highlight ? mixHex(C.concreteLight, opts.highlight, 0.35) : C.concreteLight;
  const sideCol = opts.highlight ? mixHex(C.concreteMid, opts.highlight, 0.25) : C.concreteMid;
  const botCol = C.concreteDark;

  const faces: { pts: V3[]; fill: string; id: string; tex?: boolean }[] = [
    { pts: [bl0, br0, br1, bl1], fill: botCol, id: "bot" },
    { pts: [tl0, bl0, bl1, tl1], fill: mixHex(sideCol, C.concreteDark, 0.14), id: "sideL", tex: opts.textured },
    { pts: [tr0, tr1, br1, br0], fill: sideCol, id: "sideR", tex: opts.textured },
    { pts: [tl0, tr0, tr1, tl1], fill: topCol, id: "top", tex: opts.textured },
  ];

  const els: React.ReactNode[] = [];
  for (const fc of faces) {
    const p = polyPts(cs, fc.pts);
    if (!p) continue;
    const shape = <polygon points={p} fill={fc.fill} stroke={T.outline} strokeWidth={sw} strokeLinejoin="round" />;
    if (fc.tex && sw > 1.2) {
      els.push(<TexOver key={fc.id} seed={key.length + fc.id.length} shape={shape} layers={["plaster", "stone"]} tf={texTf(cs, fc.pts)} />);
    } else {
      els.push(<g key={fc.id}>{shape}</g>);
    }
  }

  // Parapet walls & twin steel rails on top deck
  const pL = [pt(c0, n0, -wTop, 0.35), pt(c0, n0, -wTop, 1.05), pt(c1, n1, -wTop, 1.05), pt(c1, n1, -wTop, 0.35)];
  const pR = [pt(c0, n0, wTop, 0.35), pt(c1, n1, wTop, 0.35), pt(c1, n1, wTop, 1.05), pt(c0, n0, wTop, 1.05)];
  const plPts = polyPts(cs, pL);
  const prPts = polyPts(cs, pR);
  if (plPts) els.push(<polygon key="parL" points={plPts} fill={C.concreteLight} stroke={T.outline} strokeWidth={sw * 0.85} />);
  if (prPts) els.push(<polygon key="parR" points={prPts} fill={C.concreteMid} stroke={T.outline} strokeWidth={sw * 0.85} />);

  if (opts.showRails !== false) {
    for (const rLat of [-0.95, 0.95]) {
      const a = project(cs, pt(c0, n0, rLat, 0.45));
      const b = project(cs, pt(c1, n1, rLat, 0.45));
      if (a && b) {
        els.push(
          <line
            key={`rail-${rLat}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={C.railSteel}
            strokeWidth={Math.max(1.2, sw * 0.8)}
          />,
        );
      }
    }
  }

  nodes.push({ d, el: <g key={key}>{els}</g> });
}

/** Build the complete Simpang Kuningan 4-level urban intersection world (Set A). */
export function buildSimpangKuninganWorld(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  absFrame: number,
  opts: {
    mode: "day" | "tension" | "aha" | "gold";
    showUnderpassCut?: boolean;
    cantileverProgress?: number; // undefined = complete bridge; 0..1 = symmetric casting from both piers
    twistPulse?: number; // degrees for Beat 3 torsion illustration
    pierTendonGlow?: number; // 0..1 for S04d vertical pier tendon highlight
  },
) {
  const { bg, defs } = pushSky(ground, cs, absFrame, opts.mode, `kun-${opts.mode}`);

  // Ground asphalt & textured road surfaces (Set A floor: patches + sand)
  const groundTone = opts.mode === "tension" ? C.asphaltDark : C.asphalt;
  ground.push(
    texturedQuad(cs, rectY(-70, 70, -50, 75, 0), groundTone, ["patches", "sand"], "kun-asphalt", 11, 0),
  );

  // White lane dashes on arterial Gatot Subroto / Rasuna Said
  for (let i = -8; i <= 10; i++) {
    const z0 = i * 6.0;
    ground.push(flat(cs, rectY(-0.22, 0.22, z0, z0 + 2.8, 0.03), C.laneWhite, `dash-z-${i}`, 0, 0.72));
  }
  for (let i = -9; i <= 9; i++) {
    const x0 = i * 6.5;
    ground.push(flat(cs, rectY(x0, x0 + 3.0, -0.22, 0.22, 0.03), C.laneWhite, `dash-x-${i}`, 0, 0.72));
  }

  // Concrete sidewalks & green median islands (filling lower-third foreground cleanly)
  const sidewalkL = rectY(-26, -5.2, -32, -8.5, 0.22);
  const sidewalkR = rectY(5.2, 26, -32, -8.5, 0.22);
  ground.push(texturedQuad(cs, sidewalkL, C.concreteLight, ["patches", "sand"], "sw-l", 19, 1.4));
  ground.push(texturedQuad(cs, sidewalkR, C.concreteLight, ["patches", "sand"], "sw-r", 23, 1.4));

  // Level 1: Underpass Kuningan recessed trench (visible in S03a and wide views)
  if (opts.showUnderpassCut) {
    ground.push(flat(cs, rectY(-13.5, -5.5, -18, 22, 0.06), C.asphaltDark, "underpass-cut", 2.2));
    for (let i = -2; i <= 3; i++) {
      ground.push(flat(cs, rectY(-9.7, -9.3, i * 5.2, i * 5.2 + 2.2, 0.09), C.accent, `up-dash-${i}`, 0, 0.85));
    }
    nodes.push(
      box(cs, { x0: -14.2, x1: -13.5, y0: 0, y1: 1.1, z0: -18, z1: 22, color: C.concreteMid, tex: true }, "up-wall-l", env),
      box(cs, { x0: -5.5, x1: -4.8, y0: 0, y1: 1.1, z0: -18, z1: 22, color: C.concreteMid, tex: true }, "up-wall-r", env),
    );
  }

  // Foreground wooden safety barricades (wood surface) & blue project banner (fabric surface)
  nodes.push(
    box(cs, { x0: -10.8, x1: -7.8, y0: 0.22, y1: 1.25, z0: -12.0, z1: -11.7, color: C.woodDesk, tex: false }, "fg-wood-bar-l", env),
    box(cs, { x0: 7.8, x1: 10.8, y0: 0.22, y1: 1.25, z0: -12.0, z1: -11.7, color: C.woodDesk, tex: false }, "fg-wood-bar-r", env),
  );
  const woodFace = [v(-10.8, 0.22, -12.05), v(-7.8, 0.22, -12.05), v(-7.8, 1.25, -12.05), v(-10.8, 1.25, -12.05)];
  const woodNode = texturedFlatNode(cs, woodFace, C.woodDesk, ["wood"], "fg-wood-tex", 31, 1.6);
  if (woodNode) nodes.push(woodNode);
  const bannerPts = [v(8.0, 0.35, -12.05), v(10.6, 0.35, -12.05), v(10.6, 1.18, -12.05), v(8.0, 1.18, -12.05)];
  const bannerNode = texturedFlatNode(cs, bannerPts, C.clothBlue, ["fabric"], "fg-fabric-banner", 37, 1.4);
  if (bannerNode) nodes.push(bannerNode);

  // Median greenery (Foliage trees & low rounded roadside shrubs)
  const treeSpots: [number, number, number][] = [
    [-11.5, 0.22, -10.2],
    [11.2, 0.22, -10.2],
    [-18.0, 0.22, 16.0],
    [18.5, 0.22, 16.5],
  ];
  treeSpots.forEach(([tx, ty, tz], idx) => {
    const tNode = sprite(
      cs,
      v(tx, ty, tz),
      4.4,
      180,
      `kun-tree-${idx}`,
      <g>
        <rect x={-9} y={-82} width={18} height={82} rx={5} fill={C.woodDark} stroke={T.outline} strokeWidth={3.5} />
        <Foliage cx={0} cy={-118} r={52} fill={C.grassLight} stroke={T.outline} strokeWidth={3.5} seed={idx + 1} />
      </g>,
    );
    if (tNode) nodes.push(tNode);
  });

  const shrubSpots: [number, number, number][] = [
    [-8.6, 0.22, -10.5],
    [-6.6, 0.22, -11.4],
    [6.8, 0.22, -11.2],
    [8.8, 0.22, -10.6],
  ];
  shrubSpots.forEach(([gx, gy, gz], idx) => {
    const gNode = sprite(
      cs,
      v(gx, gy, gz),
      1.15,
      110,
      `kun-shrub-${idx}`,
      <g>
        <Foliage cx={-22} cy={-26} r={28} fill={C.grassDark} stroke={T.outline} strokeWidth={3} seed={idx + 10} />
        <Foliage cx={20} cy={-24} r={26} fill={C.grassDark} stroke={T.outline} strokeWidth={3} seed={idx + 20} />
        <Foliage cx={0} cy={-38} r={34} fill={C.grassLight} stroke={T.outline} strokeWidth={3.2} seed={idx + 30} />
      </g>,
    );
    if (gNode) nodes.push(gNode);
  });

  // Distant Kuningan Jakarta Selatan office skyline towers
  const towers: [number, number, number, number, number][] = [
    [-46, 48, 12, 54, 11],
    [-31, 52, 13, 68, 12],
    [-15, 56, 14, 76, 12],
    [3, 58, 15, 84, 12],
    [20, 54, 13, 70, 12],
    [36, 49, 14, 60, 12],
    [52, 46, 12, 50, 11],
  ];
  towers.forEach(([bx, bz, bw, bh, bd], idx) => {
    const col = idx % 2 === 0 ? C.towerFar : C.towerMid;
    const winCol = opts.mode === "gold" ? C.towerGold : C.towerGlass;
    nodes.push(
      box(
        cs,
        {
          x0: bx - bw / 2,
          x1: bx + bw / 2,
          y0: 0,
          y1: bh,
          z0: bz,
          z1: bz + bd,
          color: col,
          win: { rows: 9, cols: 4, color: winCol },
          tex: false,
          line: 0.7,
        },
        `kun-tower-${idx}`,
        env,
      ),
    );
  });

  // Level 3: Flyover Tol Dalam Kota (y = 5.3..6.5, crossing x = -56..+56 along z = -4.5..+4.5)
  const flyoverSpecs = [
    { x0: -56, x1: -18, y0: 5.3, y1: 6.5, z0: -4.5, z1: 4.5, color: C.concreteMid, tex: true },
    { x0: -18, x1: 18, y0: 5.3, y1: 6.5, z0: -4.5, z1: 4.5, color: C.concreteMid, tex: true },
    { x0: 18, x1: 56, y0: 5.3, y1: 6.5, z0: -4.5, z1: 4.5, color: C.concreteMid, tex: true },
  ];
  flyoverSpecs.forEach((fs, idx) => {
    nodes.push(box(cs, fs, `flyover-deck-${idx}`, env));
  });
  // Flyover top asphalt surface & guardrails
  const flyRoad = texturedFlatNode(cs, rectY(-56, 56, -4.1, 4.1, 6.54), groundTone, ["patches"], "flyover-asphalt", 41, 0);
  if (flyRoad) nodes.push(flyRoad);
  for (let i = -7; i <= 7; i++) {
    const fDash = flatNode(cs, rectY(i * 7.0, i * 7.0 + 3.2, -0.18, 0.18, 6.58), C.laneWhite, `fly-dash-${i}`, 0, 0.8);
    if (fDash) nodes.push(fDash);
  }
  // Flyover outer support piers (leaving center arterial road wide open)
  for (const px of [-36, -20, 20, 36]) {
    nodes.push(
      box(cs, { x0: px - 1.1, x1: px + 1.1, y0: 0, y1: 5.3, z0: -1.4, z1: 1.4, color: C.concreteDark, tex: true }, `fly-pier-${px}`, env),
    );
  }

  // Level 4: Two main Longspan LRT piers (20 m & 16 m visual shafts standing outside the central toll conflict zone)
  const westPierPos = longspanPoint(-0.84);
  const eastPierPos = longspanPoint(0.84);
  const pierCoords = [
    { id: "west", p: westPierPos, hLabel: "16 m" },
    { id: "east", p: eastPierPos, hLabel: "20 m" },
  ];
  for (const pr of pierCoords) {
    const bSpec = {
      x0: pr.p.x - 1.9,
      x1: pr.p.x + 1.9,
      y0: 0,
      y1: pr.p.y - 2.2,
      z0: pr.p.z - 1.9,
      z1: pr.p.z + 1.9,
      color: C.concreteMid,
      tex: true,
    };
    nodes.push(box(cs, bSpec, `lrt-pier-${pr.id}`, env));
    ground.push(castShadow(cs, env, corners(bSpec), `lrt-pier-sh-${pr.id}`, 0, 0.24));
    // Pier cap collar
    nodes.push(
      box(
        cs,
        {
          x0: pr.p.x - 2.5,
          x1: pr.p.x + 2.5,
          y0: pr.p.y - 2.6,
          y1: pr.p.y - 1.5,
          z0: pr.p.z - 2.4,
          z1: pr.p.z + 2.4,
          color: C.concreteLight,
          tex: true,
        },
        `lrt-pier-cap-${pr.id}`,
        env,
      ),
    );
  }

  // Vertical prestressing tendon glow inside east/west piers + glowing horizontal box tendons across span (S04d)
  if ((opts.pierTendonGlow ?? 0) > 0.02) {
    const glowA = opts.pierTendonGlow!;
    for (const pr of pierCoords) {
      for (const ox of [-0.95, 0, 0.95]) {
        const botP = project(cs, v(pr.p.x + ox, 0.6, pr.p.z - 2.0));
        const topP = project(cs, v(pr.p.x + ox, pr.p.y - 0.8, pr.p.z - 2.0));
        if (botP && topP) {
          nodes.push({
            d: depthOf(cs, v(pr.p.x + ox, pr.p.y * 0.5, pr.p.z - 2.0)) - 1.5,
            el: (
              <g key={`vtendon-${pr.id}-${ox}`} opacity={glowA}>
                <line x1={botP.x} y1={botP.y} x2={topP.x} y2={topP.y} stroke={C.tendonCyan} strokeWidth={11} opacity={0.5} strokeLinecap="round" />
                <line x1={botP.x} y1={botP.y} x2={topP.x} y2={topP.y} stroke={C.tendonGold} strokeWidth={5} strokeLinecap="round" />
              </g>
            ),
          });
        }
      }
    }
    // Glowing horizontal prestressing cables running along the visible face of the curved box girder
    for (const dy of [-0.4, -1.55]) {
      const pts2d: string[] = [];
      for (let i = 0; i <= 16; i++) {
        const s = -0.84 + (i / 16) * 1.68;
        const c = longspanPoint(s);
        const n = longspanNormal(s);
        const q = project(cs, add(c, add(scale(n, -2.3), v(0, dy, 0))));
        if (q) pts2d.push(`${q.x.toFixed(1)},${q.y.toFixed(1)}`);
      }
      if (pts2d.length >= 2) {
        nodes.push({
          d: depthOf(cs, longspanPoint(0)) - 1.8,
          el: (
            <g key={`htendon-${dy}`} opacity={glowA}>
              <polyline points={pts2d.join(" ")} fill="none" stroke={C.tendonCyan} strokeWidth={10} opacity={0.42} strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={pts2d.join(" ")} fill="none" stroke={C.tendonGold} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ),
        });
      }
    }
  }

  // Level 4: Curved concrete box girder segments (16 segments across s = -1..+1)
  const N = 16;
  const prog = opts.cantileverProgress;
  for (let i = 0; i < N; i++) {
    const s0 = -1.0 + (i / N) * 2.0;
    const s1 = -1.0 + ((i + 1) / N) * 2.0;
    const sm = (s0 + s1) / 2;

    if (prog !== undefined) {
      // Balanced cantilever growth: grows symmetrically outward from s = -0.84 (west pier) and s = +0.84 (east pier)
      const dWest = Math.abs(sm - -0.84);
      const dEast = Math.abs(sm - 0.84);
      const reach = 0.14 + prog * 0.72;
      if (dWest > reach && dEast > reach) continue;
    }

    const isCenterClosure = prog !== undefined && prog >= 0.92 && Math.abs(sm) < 0.16;
    pushBoxGirderSegment(nodes, cs, env, s0, s1, `longspan-seg-${i}`, {
      highlight: isCenterClosure ? C.balanceGreen : undefined,
      twistDeg: (opts.twistPulse ?? 0) * (1 - sm * sm),
      textured: i % 2 === 0,
      showRails: prog === undefined,
    });
  }

  // Form travelers (orange casting gantries) at growing cantilever tips in S04b
  if (prog !== undefined && prog < 0.96) {
    const reach = 0.14 + prog * 0.68;
    const tips = [-0.84 + reach, 0.84 - reach, -0.84 - Math.min(0.14, reach * 0.3), 0.84 + Math.min(0.14, reach * 0.3)];
    tips.forEach((ts, idx) => {
      if (ts < -1.0 || ts > 1.0) return;
      const p = longspanPoint(ts);
      nodes.push(
        box(
          cs,
          {
            x0: p.x - 1.4,
            x1: p.x + 1.4,
            y0: p.y + 0.3,
            y1: p.y + 3.2,
            z0: p.z - 2.9,
            z1: p.z + 2.9,
            color: C.formTraveler,
            tex: false,
          },
          `form-traveler-${idx}`,
          env,
        ),
      );
    });
  }

  return { bg, defs };
}

/** Build Set B1: Engineering drafting office with wooden table & blue cloth runner (S02a). */
export function buildDraftingOfficeWorld(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  absFrame: number,
) {
  const { bg, defs } = pushSky(ground, cs, absFrame, "day", "office-sky");

  // Room floor (patches + sand)
  ground.push(texturedQuad(cs, rectY(-2, 8, -5, 4, 0), C.concreteLight, ["patches", "sand"], "off-floor", 51, 0));

  // Back plaster wall with real window cutout looking out onto Kuningan towers & daySky
  const wallLeft = [v(-2, 0, 2.2), v(1.5, 0, 2.2), v(1.5, 4.2, 2.2), v(-2, 4.2, 2.2)];
  const wallRight = [v(4.8, 0, 2.2), v(8, 0, 2.2), v(8, 4.2, 2.2), v(4.8, 4.2, 2.2)];
  const wallTop = [v(1.5, 3.0, 2.2), v(4.8, 3.0, 2.2), v(4.8, 4.2, 2.2), v(1.5, 4.2, 2.2)];
  const wallBot = [v(1.5, 0, 2.2), v(4.8, 0, 2.2), v(4.8, 1.15, 2.2), v(1.5, 1.15, 2.2)];
  const wallSide = [v(5.8, 0, -5), v(5.8, 0, 2.2), v(5.8, 4.2, 2.2), v(5.8, 4.2, -5)];

  // Distant Kuningan skyline outside the window
  nodes.push(
    box(cs, { x0: 1.6, x1: 3.1, y0: 0, y1: 6.5, z0: 9.5, z1: 11.0, color: C.towerFar, win: { rows: 6, cols: 3, color: C.towerGlass } }, "off-win-t1", env),
    box(cs, { x0: 3.4, x1: 5.0, y0: 0, y1: 7.8, z0: 11.0, z1: 12.5, color: C.towerMid, win: { rows: 7, cols: 3, color: C.towerGlass } }, "off-win-t2", env),
  );

  for (const [id, pts, sd] of [
    ["off-wl", wallLeft, 53],
    ["off-wr", wallRight, 57],
    ["off-wt", wallTop, 59],
    ["off-wb", wallBot, 61],
    ["off-ws", wallSide, 63],
  ] as [string, V3[], number][]) {
    const n = texturedFlatNode(cs, pts, C.officeWall, ["plaster"], id, sd, 1.8);
    if (n) nodes.push(n);
  }

  // Window frame mullions
  nodes.push(
    box(cs, { x0: 1.45, x1: 4.85, y0: 1.1, y1: 1.22, z0: 2.1, z1: 2.28, color: C.woodDark }, "off-win-sill", env),
    box(cs, { x0: 3.1, x1: 3.2, y0: 1.2, y1: 3.0, z0: 2.14, z1: 2.24, color: C.woodDark }, "off-win-mul", env),
  );

  // Wooden drafting table (y = 0..0.78, x = 1.9..4.2, z = -1.2..+0.5) with clean depth ordering so legs stay beneath tabletop
  const legNodes = [
    box(cs, { x0: 1.95, x1: 2.12, y0: 0, y1: 0.71, z0: -1.12, z1: -0.95, color: C.woodDark }, "desk-leg-1", env),
    box(cs, { x0: 4.02, x1: 4.18, y0: 0, y1: 0.71, z0: -1.12, z1: -0.95, color: C.woodDark }, "desk-leg-2", env),
    box(cs, { x0: 1.95, x1: 2.12, y0: 0, y1: 0.71, z0: 0.3, z1: 0.48, color: C.woodDark }, "desk-leg-3", env),
    box(cs, { x0: 4.02, x1: 4.18, y0: 0, y1: 0.71, z0: 0.3, z1: 0.48, color: C.woodDark }, "desk-leg-4", env),
  ];
  const deskSlab = box(cs, { x0: 1.88, x1: 4.24, y0: 0.71, y1: 0.78, z0: -1.18, z1: 0.54, color: C.woodDesk }, "desk-slab", env);
  const deskD = deskSlab.d;
  for (const ln of legNodes) nodes.push({ ...ln, d: deskD + 0.35 });
  nodes.push({ ...deskSlab, d: deskD });

  const deskTop = texturedFlatNode(cs, rectY(1.9, 4.22, -1.16, 0.52, 0.785), C.woodDesk, ["wood"], "desk-top-tex", 67, 1.5);
  if (deskTop) nodes.push({ ...deskTop, d: deskD - 0.08 });

  // Blue fabric runner cloth on the wooden desk (fabric surface)
  const clothPts = rectY(2.05, 4.08, -1.06, 0.42, 0.79);
  const clothNode = texturedFlatNode(cs, clothPts, C.clothBlue, ["fabric"], "desk-cloth-tex", 71, 1.2);
  if (clothNode) nodes.push({ ...clothNode, d: deskD - 0.14 });

  return { bg, defs };
}

/** Build Set B2: Analytical blue mechanics room for Pikulan 2 Ember (S04a). */
export function buildPikulanDemoWorld(nodes: Node[], ground: React.ReactNode[], cs: CamSpace, env: Env, absFrame: number) {
  const { bg, defs } = pushSky(ground, cs, absFrame, "aha", "pikulan-bg");

  ground.push(texturedQuad(cs, rectY(-7, 7, -7, 7, 0), mixHex(C.panelNight, C.concreteMid, 0.25), ["patches", "sand"], "pik-floor", 73, 0));
  const matNode = texturedFlatNode(cs, rectY(-2.4, 2.4, -1.8, 1.8, 0.02), C.clothBlue, ["fabric"], "pik-mat", 79, 1.8);
  if (matNode) nodes.push(matNode);

  const backWall = [v(-6.5, 0, 2.8), v(6.5, 0, 2.8), v(6.5, 5.2, 2.8), v(-6.5, 5.2, 2.8)];
  const sideWall = [v(-4.2, 0, -6.0), v(-4.2, 0, 2.8), v(-4.2, 5.2, 2.8), v(-4.2, 5.2, -6.0)];
  const bw = texturedFlatNode(cs, backWall, mixHex(C.nightSkyTop, C.nightSkyLow, 0.28), ["plaster"], "pik-wall-b", 83, 1.8);
  const sw = texturedFlatNode(cs, sideWall, mixHex(C.nightSkyTop, C.panelNight, 0.35), ["plaster"], "pik-wall-s", 89, 1.8);
  if (bw) nodes.push(bw);
  if (sw) nodes.push(sw);

  // Wooden reference bench at side wall (wood surface)
  nodes.push(box(cs, { x0: -3.9, x1: -2.8, y0: 0, y1: 0.72, z0: 0.5, z1: 2.3, color: C.woodDesk }, "pik-bench", env));
  const bTop = texturedFlatNode(cs, rectY(-3.9, -2.8, 0.5, 2.3, 0.725), C.woodDesk, ["wood"], "pik-bench-tex", 91, 1.4);
  if (bTop) nodes.push(bTop);

  return { bg, defs };
}

/** Build Set B3: Close-up 3D cutaway of hollow concrete box girder with prestressing cables (S04c). */
export function buildBoxGirderCutawayWorld(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  absFrame: number,
  cableGlow: number,
) {
  const { bg, defs } = pushSky(ground, cs, absFrame, "aha", "boxcut-bg");

  // Analytical lab floor
  ground.push(texturedQuad(cs, rectY(-8, 8, -8, 8, 0), C.panelNight, ["patches"], "cut-floor", 97, 0));

  // Cutaway concrete box girder (z from -1.8 open face to +4.2)
  // Bottom slab
  nodes.push(
    box(cs, { x0: -1.65, x1: 1.65, y0: 0.55, y1: 0.92, z0: -1.6, z1: 4.2, color: C.concreteDark, tex: true }, "cut-bot", env),
    // Top wide deck slab
    box(cs, { x0: -2.55, x1: 2.55, y0: 2.35, y1: 2.75, z0: -1.6, z1: 4.2, color: C.concreteLight, tex: true }, "cut-top", env),
    // Left angled/thick web wall
    box(cs, { x0: -1.78, x1: -1.28, y0: 0.92, y1: 2.35, z0: -1.6, z1: 4.2, color: C.concreteMid, tex: true }, "cut-web-l", env),
    // Right web wall (partially cut back to z = 0.2 so interior hollow cavity and cables read vividly!)
    box(cs, { x0: 1.28, x1: 1.78, y0: 0.92, y1: 2.35, z0: 0.35, z1: 4.2, color: C.concreteMid, tex: true }, "cut-web-r", env),
    // Back bulkhead inside hollow box
    box(cs, { x0: -1.3, x1: 1.3, y0: 0.92, y1: 2.35, z0: 3.9, z1: 4.2, color: C.concreteInner }, "cut-inner-back", env),
  );

  // Dark inner cavity wall shading
  const innerFloor = flatNode(cs, rectY(-1.28, 1.28, -1.55, 3.9, 0.93), C.concreteInner, "cut-inner-fl", 1.2);
  if (innerFloor) nodes.push(innerFloor);

  // Glowing horizontal & curved post-tensioning steel tendons inside top slab, webs, and bottom slab
  const tendonTracks: { x: number; y: number; col: string }[] = [
    { x: -1.5, y: 2.52, col: C.tendonGold },
    { x: -0.6, y: 2.52, col: C.tendonCyan },
    { x: 0.6, y: 2.52, col: C.tendonGold },
    { x: 1.5, y: 2.52, col: C.tendonCyan },
    { x: -1.22, y: 1.85, col: C.tendonGold },
    { x: -1.22, y: 1.35, col: C.tendonCyan },
    { x: 1.22, y: 1.85, col: C.tendonGold },
    { x: 1.22, y: 1.35, col: C.tendonCyan },
    { x: -0.8, y: 0.78, col: C.tendonGold },
    { x: 0.8, y: 0.78, col: C.tendonGold },
  ];

  const pulseOffset = ((absFrame * 0.14) % 1) * 5.2;
  tendonTracks.forEach((tr, idx) => {
    const pStart = project(cs, v(tr.x, tr.y, -1.65));
    const pEnd = project(cs, v(tr.x, tr.y, 3.85));
    const pPulse = project(cs, v(tr.x, tr.y, -1.5 + pulseOffset));
    if (!pStart || !pEnd) return;
    const d = depthOf(cs, v(tr.x, tr.y, 0.2)) - 0.15;
    nodes.push({
      d,
      el: (
        <g key={`tendon-${idx}`} opacity={0.45 + 0.55 * cableGlow}>
          <line x1={pStart.x} y1={pStart.y} x2={pEnd.x} y2={pEnd.y} stroke={tr.col} strokeWidth={11} opacity={0.28} strokeLinecap="round" />
          <line x1={pStart.x} y1={pStart.y} x2={pEnd.x} y2={pEnd.y} stroke={tr.col} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={pStart.x} cy={pStart.y} r={8.5} fill={C.panel} stroke={tr.col} strokeWidth={3} />
          {pPulse && <circle cx={pPulse.x} cy={pPulse.y} r={6.5} fill="#FFFFFF" opacity={0.85 * cableGlow} />}
        </g>
      ),
    });
  });

  // Wooden support trestles tucked cleanly beneath the concrete cutaway slab (wood surface) + blue mat (fabric)
  const trL = box(cs, { x0: -1.4, x1: -0.9, y0: 0, y1: 0.55, z0: -0.4, z1: 3.4, color: C.woodDesk }, "cut-trestle-l", env);
  const trR = box(cs, { x0: 0.9, x1: 1.4, y0: 0, y1: 0.55, z0: -0.4, z1: 3.4, color: C.woodDesk }, "cut-trestle-r", env);
  nodes.push({ ...trL, d: trL.d + 1.2 }, { ...trR, d: trR.d + 1.2 });
  const cutMat = texturedFlatNode(cs, rectY(-3.2, 3.2, -2.5, 4.6, 0.02), C.clothBlue, ["fabric"], "cut-mat", 101, 1.4);
  if (cutMat) nodes.push({ ...cutMat, d: cutMat.d + 2.0 });

  return { bg, defs };
}
