import React from "react";
import { Foliage, TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import {
  affineTo,
  box,
  castShadow,
  cylinder,
  flat,
  flatNode,
  sprite,
  strokeAt,
  texTf,
  type Env,
  type Node,
} from "./engine";
import { add, depthOf, len, polyPts, project, scale, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

/** Elevation rise along +z for the Ambarawa-Bedono mountain slope (visual 6.5% / exaggerated slightly only where noted). */
export const SLOPE_GRADE = 0.065;
export const trackY = (z: number, grade = SLOPE_GRADE) => z * grade;

/** Draws an untextured world-mapped signboard or telemetry panel using affineTo with true aspect ratio so text never stretches or overflows. */
export const worldBoard = (
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  key: string,
  title: string,
  subtitle?: string,
  opts: { bg?: string; accent?: string; titleSize?: number; subSize?: number; border?: string; badge?: string } = {},
): Node | null => {
  const tf = affineTo(cs, o, U, V);
  if (!tf) return null;
  const center = add(o, add(scale(U, 0.5), scale(V, 0.5)));
  const d = depthOf(cs, center);
  const bg = opts.bg ?? C.panel;
  const accent = opts.accent ?? C.accent;
  const border = opts.border ?? accent;
  const wM = Math.max(0.1, len(U));
  const hM = Math.max(0.1, len(V));
  const Wp = 440;
  const Hp = Math.max(120, Math.round(Wp * (hM / wM)));
  const titlePx = Math.min(opts.titleSize ? opts.titleSize * Hp : Hp * 0.34, (Wp * 0.84) / Math.max(4, title.length * 0.58));
  const subPx = subtitle
    ? Math.min(opts.subSize ? opts.subSize * Hp : Hp * 0.17, (Wp * 0.86) / Math.max(6, subtitle.length * 0.52))
    : 0;
  return {
    d,
    el: (
      <g key={key} transform={`${tf} scale(${(1 / Wp).toFixed(6)} ${(1 / Hp).toFixed(6)})`}>
        <rect x={0} y={0} width={Wp} height={Hp} rx={18} fill={bg} stroke={border} strokeWidth={8} />
        <rect x={18} y={14} width={Wp - 36} height={10} rx={5} fill={accent} opacity={0.92} />
        <text
          x={Wp / 2}
          y={subtitle ? Hp * 0.54 : Hp * 0.62}
          textAnchor="middle"
          fill={C.text}
          fontFamily={T.font}
          fontWeight={900}
          fontSize={titlePx}
        >
          {title}
        </text>
        {subtitle && (
          <text
            x={Wp / 2}
            y={Hp * 0.82}
            textAnchor="middle"
            fill={C.textSecondary}
            fontFamily={T.fontBody}
            fontWeight={700}
            fontSize={subPx}
          >
            {subtitle}
          </text>
        )}
      </g>
    ),
  };
};

/** Draws the Riggenbach mountain track: ballast bed (TexOver patches+sand), teak sleepers (wood), steel rails, and optional central ladder rack. */
export const buildRackTrack = (
  cs: CamSpace,
  env: Env,
  ground: React.ReactNode[],
  nodes: Node[],
  opts: {
    zStart: number;
    zEnd: number;
    grade?: number;
    withRack: boolean;
    rackHighlightZ?: number;
    rackGlowPulse?: number;
    keyPrefix: string;
  },
) => {
  const grade = opts.grade ?? SLOPE_GRADE;
  const yAt = (z: number) => z * grade;
  const segCount = 12;
  const dz = (opts.zEnd - opts.zStart) / segCount;

  // Ballast bed ribbon (textured patches + sand pinned via texTf)
  for (let i = 0; i < segCount; i++) {
    const z0 = opts.zStart + i * dz;
    const z1 = z0 + dz;
    const bedPts = [v(-2.2, yAt(z0) - 0.04, z0), v(2.2, yAt(z0) - 0.04, z0), v(2.2, yAt(z1) - 0.04, z1), v(-2.2, yAt(z1) - 0.04, z1)];
    const pp = polyPts(cs, bedPts);
    if (pp) {
      const baseFill = env.mode === "sun" ? mixHex(C.ballastLight, C.ballastDark, 0.25) : C.ballastDark;
      ground.push(
        <TexOver
          key={`${opts.keyPrefix}-ballast-${i}`}
          seed={11 + i}
          shape={<polygon points={pp} fill={baseFill} stroke={T.outline} strokeWidth={1.2} />}
          layers={["patches", "sand"]}
          tf={texTf(cs, bedPts)}
          opacity={env.fx?.noise ?? 1}
        />,
      );
    }
  }

  // Teak sleepers (wood texture)
  const sleeperStep = 1.1;
  const nSleepers = Math.floor((opts.zEnd - opts.zStart) / sleeperStep);
  for (let i = 0; i <= nSleepers; i++) {
    const z = opts.zStart + i * sleeperStep;
    const y = yAt(z);
    const pts = [
      v(-1.35, y + 0.02, z - 0.14),
      v(1.35, y + 0.02, z - 0.14),
      v(1.35, y + 0.02, z + 0.14),
      v(-1.35, y + 0.02, z + 0.14),
    ];
    const pp = polyPts(cs, pts);
    if (pp) {
      ground.push(
        <TexOver
          key={`${opts.keyPrefix}-slp-${i}`}
          seed={30 + i}
          shape={<polygon points={pp} fill={C.sleeperWood} stroke={T.outline} strokeWidth={1.3} />}
          layers={["wood"]}
          tf={texTf(cs, pts)}
          opacity={env.fx?.noise ?? 1}
        />,
      );
    }
  }

  // Left and right steel running rails
  for (const side of [-0.62, 0.62]) {
    for (let i = 0; i < segCount; i++) {
      const z0 = opts.zStart + i * dz;
      const z1 = z0 + dz;
      const railPts = [
        v(side - 0.06, yAt(z0) + 0.13, z0),
        v(side + 0.06, yAt(z0) + 0.13, z0),
        v(side + 0.06, yAt(z1) + 0.13, z1),
        v(side - 0.06, yAt(z1) + 0.13, z1),
      ];
      const el = flat(cs, railPts, C.railTop, `${opts.keyPrefix}-rail-${side}-${i}`, 1.2);
      if (el) ground.push(el);
    }
  }

  // Central Riggenbach toothed ladder rack
  if (opts.withRack) {
    for (const side of [-0.17, 0.17]) {
      for (let i = 0; i < segCount; i++) {
        const z0 = opts.zStart + i * dz;
        const z1 = z0 + dz;
        const barPts = [
          v(side - 0.035, yAt(z0) + 0.16, z0),
          v(side + 0.035, yAt(z0) + 0.16, z0),
          v(side + 0.035, yAt(z1) + 0.16, z1),
          v(side - 0.035, yAt(z1) + 0.16, z1),
        ];
        const el = flat(cs, barPts, C.railSteel, `${opts.keyPrefix}-rackbar-${side}-${i}`, 1.1);
        if (el) ground.push(el);
      }
    }
    const toothStep = 0.42;
    const nTeeth = Math.floor((opts.zEnd - opts.zStart) / toothStep);
    for (let i = 0; i <= nTeeth; i++) {
      const z = opts.zStart + i * toothStep;
      const y = yAt(z) + 0.17;
      const nearHighlight = opts.rackHighlightZ !== undefined && Math.abs(z - opts.rackHighlightZ) < 1.8;
      const glowAmt = nearHighlight ? 0.45 + 0.45 * (opts.rackGlowPulse ?? 0.6) : 0;
      const col = glowAmt > 0 ? mixHex(C.rackTooth, C.rackGlow, glowAmt) : C.rackTooth;
      const rungPts = [
        v(-0.16, y, z - 0.065),
        v(0.16, y, z - 0.065),
        v(0.16, y, z + 0.065),
        v(-0.16, y, z + 0.065),
      ];
      const n = flatNode(cs, rungPts, col, `${opts.keyPrefix}-tooth-${i}`, 1.1);
      if (n) nodes.push(n);
    }
  }
};

/** 3D Steam Locomotive B25 (Esslingen 1902, 31 ton) or plain adhesion test loco on a graded track. */
export const addSteamLocomotive = (
  cs: CamSpace,
  env: Env,
  ground: React.ReactNode[],
  nodes: Node[],
  opts: {
    zCenter: number;
    grade?: number;
    frame: number;
    key: string;
    isB25: boolean;
    wheelSpinSpeed?: number;
    showSparks?: boolean;
    steamIntensity?: number;
    plaqueText?: string;
    bloomNodes?: React.ReactNode[];
  },
) => {
  const grade = opts.grade ?? SLOPE_GRADE;
  const z0 = opts.zCenter;
  const yBase = z0 * grade + 0.14;
  const slopeTilt = (p: V3): V3 => v(p.x, p.y + (p.z - z0) * grade, p.z);

  // Cast shadow on ballast
  const shadowPts = [
    slopeTilt(v(-1.15, yBase, z0 - 3.6)),
    slopeTilt(v(1.15, yBase, z0 - 3.6)),
    slopeTilt(v(1.15, yBase, z0 + 3.6)),
    slopeTilt(v(-1.15, yBase, z0 + 3.6)),
  ];
  const sh = castShadow(cs, env, shadowPts, `${opts.key}-sh`, yBase - 0.12, 0.34);
  if (sh) ground.push(sh);

  // Chassis & side water tanks
  nodes.push(
    box(
      cs,
      {
        x0: -0.92,
        x1: 0.92,
        y0: yBase + 0.42,
        y1: yBase + 0.95,
        z0: z0 - 3.5,
        z1: z0 + 3.4,
        color: C.locoDarkSteel,
        xf: slopeTilt,
        tex: true,
      },
      `${opts.key}-chassis`,
      env,
    ),
  );

  // Main cylindrical-like boiler (layered dark steel + brass bands)
  nodes.push(
    box(
      cs,
      {
        x0: -0.78,
        x1: 0.78,
        y0: yBase + 0.95,
        y1: yBase + 2.22,
        z0: z0 - 0.9,
        z1: z0 + 3.15,
        color: C.locoBlack,
        xf: slopeTilt,
        tex: true,
      },
      `${opts.key}-boiler`,
      env,
    ),
  );

  // Brass boiler bands & steam dome
  for (const bz of [z0 + 0.2, z0 + 1.4, z0 + 2.6]) {
    nodes.push(
      box(
        cs,
        {
          x0: -0.82,
          x1: 0.82,
          y0: yBase + 0.97,
          y1: yBase + 2.26,
          z0: bz - 0.08,
          z1: bz + 0.08,
          color: C.locoBrass,
          xf: slopeTilt,
        },
        `${opts.key}-band-${bz.toFixed(1)}`,
        env,
      ),
    );
  }
  const dome = cylinder(
    cs,
    env,
    slopeTilt(v(0, yBase + 2.22, z0 + 1.0)),
    0.34,
    slopeTilt(v(0, yBase + 2.22, z0 + 1.0)).y,
    slopeTilt(v(0, yBase + 2.82, z0 + 1.0)).y,
    C.locoBrass,
    `${opts.key}-dome`,
    { top: C.locoBrass, seg: 14 },
  );
  if (dome) nodes.push(dome);

  // Tall front smokestack / chimney
  const stackBase = slopeTilt(v(0, yBase + 2.22, z0 + 2.55));
  const stack = cylinder(
    cs,
    env,
    stackBase,
    0.24,
    stackBase.y,
    stackBase.y + 1.05,
    C.locoBlack,
    `${opts.key}-stack`,
    { top: C.locoBrass, seg: 14 },
  );
  if (stack) nodes.push(stack);

  // Cab (rear operator cabin with warm interior window)
  nodes.push(
    box(
      cs,
      {
        x0: -0.96,
        x1: 0.96,
        y0: yBase + 0.95,
        y1: yBase + 2.88,
        z0: z0 - 3.3,
        z1: z0 - 0.9,
        color: opts.isB25 ? C.locoBlack : C.locoDarkSteel,
        win: { rows: 1, cols: 2, color: C.locoSteamWarm },
        xf: slopeTilt,
        tex: true,
      },
      `${opts.key}-cab`,
      env,
    ),
  );

  // Cab roof overhang
  nodes.push(
    box(
      cs,
      {
        x0: -1.08,
        x1: 1.08,
        y0: yBase + 2.88,
        y1: yBase + 3.06,
        z0: z0 - 3.55,
        z1: z0 - 0.72,
        color: C.coachRoof,
        xf: slopeTilt,
      },
      `${opts.key}-roof`,
      env,
    ),
  );

  // Side cylinders (B25 has twin visible side cylinders + underbody pinion gear)
  for (const sx of [-1.05, 1.05]) {
    nodes.push(
      box(
        cs,
        {
          x0: sx - 0.16,
          x1: sx + 0.16,
          y0: yBase + 0.48,
          y1: yBase + 0.95,
          z0: z0 + 1.4,
          z1: z0 + 2.8,
          color: opts.isB25 ? C.locoBrass : C.railSteel,
          xf: slopeTilt,
        },
        `${opts.key}-cyl-${sx}`,
        env,
      ),
    );
  }

  // Front headlamp (emissive glow + bloom)
  const lampPos = slopeTilt(v(0, yBase + 1.85, z0 + 3.22));
  nodes.push(
    box(
      cs,
      {
        x0: -0.22,
        x1: 0.22,
        y0: yBase + 1.65,
        y1: yBase + 2.05,
        z0: z0 + 3.12,
        z1: z0 + 3.32,
        color: C.sunLight,
        xf: slopeTilt,
        glow: true,
      },
      `${opts.key}-lamp`,
      env,
    ),
  );
  if (opts.bloomNodes) {
    const lp = project(cs, lampPos);
    if (lp) {
      opts.bloomNodes.push(<circle key={`${opts.key}-lamp-b`} cx={lp.x} cy={lp.y} r={22} fill={C.sunLight} />);
    }
  }

  // Animated driving wheels (left & right sides) as 3D-oriented SVG sprites + spokes
  const spin = opts.frame * (opts.wheelSpinSpeed ?? 0.14);
  for (const sx of [-0.94, 0.94]) {
    for (const wz of [z0 - 1.9, z0 - 0.35, z0 + 1.15]) {
      const wp = slopeTilt(v(sx, yBase + 0.42, wz));
      const p = project(cs, wp);
      if (!p || p.z < 0.8) continue;
      const rPx = Math.max(6, (cs.cam.f * 0.46) / p.z);
      const sw = strokeAt(cs, p.z, 2.6);
      nodes.push({
        d: p.z - 0.08,
        el: (
          <g key={`${opts.key}-wh-${sx}-${wz.toFixed(1)}`} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
            <circle cx={0} cy={0} r={rPx} fill={C.locoWheelRed} stroke={T.outline} strokeWidth={sw} />
            <circle cx={0} cy={0} r={rPx * 0.72} fill="none" stroke={C.railTop} strokeWidth={sw * 0.85} />
            {[0, 1, 2, 3].map((si) => {
              const ang = spin + (si * Math.PI) / 4;
              return (
                <line
                  key={si}
                  x1={Math.cos(ang) * -rPx * 0.88}
                  y1={Math.sin(ang) * -rPx * 0.88}
                  x2={Math.cos(ang) * rPx * 0.88}
                  y2={Math.sin(ang) * rPx * 0.88}
                  stroke={T.outline}
                  strokeWidth={Math.max(1.2, sw * 0.6)}
                />
              );
            })}
            <circle cx={0} cy={0} r={rPx * 0.22} fill={C.locoBrass} stroke={T.outline} strokeWidth={sw * 0.6} />
          </g>
        ),
      });

      // Friction slip sparks in Beat 3
      if (opts.showSparks) {
        const sp = project(cs, slopeTilt(v(sx, yBase + 0.04, wz)));
        if (sp) {
          const sparkEls = [0, 1, 2, 3, 4].map((k) => {
            const phase = ((opts.frame * 0.32 + k * 0.21 + wz) % 1);
            const dx = -phase * rPx * 1.9 - k * 4;
            const dy = -Math.sin(phase * Math.PI) * rPx * 0.95 + (k % 2 === 0 ? -4 : 6);
            return (
              <line
                key={k}
                x1={sp.x + dx * 0.4}
                y1={sp.y + dy * 0.4}
                x2={sp.x + dx}
                y2={sp.y + dy}
                stroke={k % 2 === 0 ? C.sparkYellow : C.slipDanger}
                strokeWidth={Math.max(2, sw)}
                strokeLinecap="round"
                opacity={1 - phase * 0.85}
              />
            );
          });
          nodes.push({ d: sp.z - 0.14, el: <g key={`${opts.key}-sparks-${sx}-${wz.toFixed(1)}`}>{sparkEls}</g> });
          if (opts.bloomNodes) {
            opts.bloomNodes.push(<circle key={`${opts.key}-spb-${sx}-${wz.toFixed(1)}`} cx={sp.x} cy={sp.y} r={24} fill={C.sparkYellow} />);
          }
        }
      }
    }
  }

  // Animated steam puffs rising from the smokestack
  const steamAmp = opts.steamIntensity ?? 1;
  if (steamAmp > 0.05) {
    for (let i = 0; i < 6; i++) {
      const cycle = ((opts.frame * 0.028 + i / 6) % 1);
      const puffPos = v(
        stackBase.x + Math.sin(cycle * 5 + i) * 0.35,
        stackBase.y + 1.15 + cycle * 3.1,
        stackBase.z - cycle * 1.9,
      );
      const p = project(cs, puffPos);
      if (!p || p.z < 0.8) continue;
      const r = ((0.35 + cycle * 0.92) * cs.cam.f) / p.z;
      const op = Math.sin(cycle * Math.PI) * 0.82 * steamAmp;
      nodes.push({
        d: p.z,
        el: (
          <circle
            key={`${opts.key}-puff-${i}`}
            cx={p.x}
            cy={p.y}
            r={r}
            fill={mixHex(C.locoSteam, C.locoSteamWarm, 0.35)}
            stroke={T.outline}
            strokeWidth={Math.max(1, strokeAt(cs, p.z, 1.8))}
            opacity={op}
          />
        ),
      });
    }
  }

  // Side plaque on boiler (B25 or 31 Ton) mapped via affineTo
  if (opts.plaqueText) {
    const pq = worldBoard(
      cs,
      slopeTilt(v(-0.84, yBase + 1.95, z0 + 1.8)),
      v(0, 0, -2.2),
      v(0, -0.78, 0),
      `${opts.key}-plaque`,
      opts.plaqueText,
      opts.isB25 ? "Seri B25" : "Rel Polos",
      { bg: C.panel, accent: C.locoBrass, titleSize: 0.32, subSize: 0.16 },
    );
    if (pq) nodes.push(pq);
  }
};

/** Teak wood heritage tourist coach coupled behind the B25 locomotive in Beat 5. */
export const addTouristCoach = (
  cs: CamSpace,
  env: Env,
  ground: React.ReactNode[],
  nodes: Node[],
  zCenter: number,
  grade: number,
  key: string,
) => {
  const yBase = zCenter * grade + 0.14;
  const slopeTilt = (p: V3): V3 => v(p.x, p.y + (p.z - zCenter) * grade, p.z);
  const sh = castShadow(
    cs,
    env,
    [
      slopeTilt(v(-1.1, yBase, zCenter - 4.0)),
      slopeTilt(v(1.1, yBase, zCenter - 4.0)),
      slopeTilt(v(1.1, yBase, zCenter + 4.0)),
      slopeTilt(v(-1.1, yBase, zCenter + 4.0)),
    ],
    `${key}-sh`,
    yBase - 0.12,
    0.3,
  );
  if (sh) ground.push(sh);

  nodes.push(
    box(
      cs,
      {
        x0: -0.96,
        x1: 0.96,
        y0: yBase + 0.52,
        y1: yBase + 2.72,
        z0: zCenter - 3.8,
        z1: zCenter + 3.8,
        color: C.coachWood,
        win: { rows: 1, cols: 4, color: C.locoSteamWarm },
        xf: slopeTilt,
        tex: true,
      },
      `${key}-body`,
      env,
    ),
  );
  nodes.push(
    box(
      cs,
      {
        x0: -1.06,
        x1: 1.06,
        y0: yBase + 2.72,
        y1: yBase + 2.98,
        z0: zCenter - 4.0,
        z1: zCenter + 4.0,
        color: C.coachRoof,
        xf: slopeTilt,
      },
      `${key}-roof`,
      env,
    ),
  );
};

/** Layered Central Java mountain hills, roadside trees (Foliage), and foreground grass tufts (GrassTuft). */
export const addMountainScenery = (
  cs: CamSpace,
  env: Env,
  ground: React.ReactNode[],
  nodes: Node[],
  opts: { frame: number; keyPrefix: string; isDark?: boolean; isGold?: boolean; hasRightPlatform?: boolean },
) => {
  const farCol = opts.isDark ? mixHex(C.hillFar, C.panelNight, 0.55) : opts.isGold ? mixHex(C.hillFar, C.goldSkyTop, 0.35) : C.hillFar;
  const midCol = opts.isDark ? mixHex(C.hillMid, C.panelNight, 0.45) : opts.isGold ? mixHex(C.hillMid, C.goldSkyTop, 0.25) : C.hillMid;
  const nearCol = opts.isDark ? mixHex(C.hillNear, C.panelNight, 0.4) : opts.isGold ? mixHex(C.hillNear, C.goldSkyTop, 0.18) : C.hillNear;

  // Far mountain ridge silhouette
  const ridgeFar = [
    v(-95, -4, 72),
    v(-55, 22, 74),
    v(-15, 13, 72),
    v(22, 28, 76),
    v(65, 16, 74),
    v(95, -4, 72),
  ];
  const rfp = polyPts(cs, ridgeFar);
  if (rfp) ground.push(<polygon key={`${opts.keyPrefix}-rf`} points={rfp} fill={farCol} opacity={0.9} />);

  // Mid mountain ridge
  const ridgeMid = [
    v(-75, -3, 46),
    v(-36, 15, 48),
    v(4, 11, 46),
    v(38, 19, 48),
    v(78, -3, 46),
  ];
  const rmp = polyPts(cs, ridgeMid);
  if (rmp) ground.push(<polygon key={`${opts.keyPrefix}-rm`} points={rmp} fill={midCol} stroke={T.outline} strokeWidth={1.2} />);

  // Left and right green earth embankments (textured grass)
  const leftSlope = [v(-28, -2, -24), v(-2.2, -1.6, -24), v(-2.2, 3.3, 52), v(-28, 8.5, 52)];
  const rightSlope = [v(2.2, -1.6, -24), v(28, -2.4, -24), v(28, 4.2, 52), v(2.2, 3.3, 52)];
  for (const [idx, pts] of [leftSlope, rightSlope].entries()) {
    const pp = polyPts(cs, pts);
    if (pp) {
      ground.push(
        <TexOver
          key={`${opts.keyPrefix}-emb-${idx}`}
          seed={71 + idx}
          shape={<polygon points={pp} fill={nearCol} stroke={T.outline} strokeWidth={1.4} />}
          layers={["grass", "patches"]}
          tf={texTf(cs, pts)}
          opacity={env.fx?.noise ?? 1}
        />,
      );
    }
  }

  // Roadside mountain trees using Foliage & foreground GrassTuft
  const trees: [number, number, number][] = [
    [-7.5, 1.4, 8],
    [-11.0, 2.2, 18],
    [-6.2, 2.8, 28],
    [8.2, 0.8, 6],
    [10.8, 1.6, 17],
    [7.5, 2.6, 30],
  ];
  for (const [i, [tx, ty, tz]] of trees.entries()) {
    const sway = Math.sin(opts.frame * 0.04 + i * 1.7) * 2.2;
    const tr = sprite(
      cs,
      v(tx, ty + tz * 0.045, tz),
      4.4,
      160,
      `${opts.keyPrefix}-tree-${i}`,
      <g transform={`rotate(${sway.toFixed(1)} 0 0)`}>
        <rect x={-9} y={-76} width={18} height={76} rx={4} fill={C.woodDark} stroke={T.outline} strokeWidth={3} />
        <Foliage
          cx={0}
          cy={-110}
          r={44}
          fill={i % 2 === 0 ? C.grassLight : C.grassDark}
          stroke={T.outline}
          strokeWidth={3}
          seed={90 + i}
        />
      </g>,
    );
    if (tr) nodes.push(tr);
  }

  // Low roadside foliage bushes filling the lower third cleanly without floating stems
  const bushes: [number, number][] = opts.hasRightPlatform
    ? [
        [-3.6, -10.5],
        [-2.9, -6.2],
      ]
    : [
        [-3.6, -10.5],
        [-2.9, -6.2],
        [3.3, -9.2],
        [2.8, -5.0],
      ];
  for (const [i, [gx, gz]] of bushes.entries()) {
    const gt = sprite(
      cs,
      v(gx, trackY(gz) - 0.08, gz),
      0.78,
      90,
      `${opts.keyPrefix}-bush-${i}`,
      <g>
        <Foliage cx={-16} cy={-26} r={26} fill={C.grassDark} stroke={T.outline} strokeWidth={2.4} seed={40 + i} />
        <Foliage cx={14} cy={-28} r={28} fill={C.grassLight} stroke={T.outline} strokeWidth={2.4} seed={50 + i} />
      </g>,
    );
    if (gt) nodes.push(gt);
  }
};

/** Wooden signal equipment crate (wood texture) + swaying red signal flag (fabric texture) in the lower foreground. */
export const addSignalCrateAndFlag = (
  cs: CamSpace,
  env: Env,
  nodes: Node[],
  frame: number,
  keyPrefix: string,
  pos: V3,
) => {
  // Wooden equipment crate
  nodes.push(
    box(
      cs,
      {
        x0: pos.x - 0.48,
        x1: pos.x + 0.48,
        y0: pos.y,
        y1: pos.y + 0.72,
        z0: pos.z - 0.38,
        z1: pos.z + 0.38,
        color: C.woodDesk,
        tex: true,
      },
      `${keyPrefix}-crate`,
      env,
    ),
  );
  // Signal flag pole + fabric banner
  const polePos = v(pos.x - 0.85, pos.y, pos.z + 0.8);
  const pole = cylinder(cs, env, polePos, 0.045, polePos.y, polePos.y + 2.15, C.railSteel, `${keyPrefix}-pole`, { seg: 8 });
  if (pole) nodes.push(pole);
  const flutter = Math.sin(frame * 0.12) * 0.12;
  const flagPts = [
    v(polePos.x, polePos.y + 2.1, polePos.z),
    v(polePos.x + 0.78, polePos.y + 2.02 + flutter, polePos.z + 0.12),
    v(polePos.x + 0.76, polePos.y + 1.52 + flutter, polePos.z + 0.12),
    v(polePos.x, polePos.y + 1.58, polePos.z),
  ];
  const fpp = polyPts(cs, flagPts);
  if (fpp) {
    nodes.push({
      d: depthOf(cs, polePos),
      el: (
        <TexOver
          key={`${keyPrefix}-flag`}
          seed={55}
          shape={<polygon points={fpp} fill={C.clothSignal} stroke={T.outline} strokeWidth={2.2} strokeLinejoin="round" />}
          layers={["fabric"]}
          tf={texTf(cs, flagPts)}
          opacity={env.fx?.noise ?? 1}
        />
      ),
    });
  }
};

/** Central Java map mapped flat onto the colonial station desk (S02a) using affineTo, oriented upright toward the camera. */
export const addCentralJavaMap = (cs: CamSpace, nodes: Node[], frame: number, key: string) => {
  // o at far-left edge (z=+0.18), V goes toward camera (-z) so SVG +y points downward on screen (upright text!)
  const o = v(2.08, 0.81, 0.16);
  const U = v(1.82, 0, 0);
  const V = v(0, 0, -1.14);
  const tf = affineTo(cs, o, U, V);
  if (!tf) return;
  const Wp = 500;
  const Hp = 314;
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.18);
  const routeDraw = Math.min(1, Math.max(0.2, (frame % 180) / 50));

  nodes.push({
    d: depthOf(cs, v(3.0, 0.745, -0.4)) - 0.12,
    el: (
      <g key={key} transform={`${tf} scale(${(1 / Wp).toFixed(6)} ${(1 / Hp).toFixed(6)})`}>
        <rect x={0} y={0} width={Wp} height={Hp} rx={14} fill={C.mapWater} stroke={T.outline} strokeWidth={7} />
        {/* Stylized Central Java coastline silhouette */}
        <path
          d="M 24 118 Q 120 88 220 72 Q 315 56 402 88 Q 458 108 480 132 L 474 246 Q 360 272 240 258 Q 125 245 24 220 Z"
          fill={C.mapPaper}
          stroke={T.outline}
          strokeWidth={5}
        />
        {/* Mountain contours */}
        <ellipse cx={260} cy={176} rx={108} ry={44} fill={C.grassLight} opacity={0.22} />
        <ellipse cx={270} cy={182} rx={60} ry={25} fill={C.grassDark} opacity={0.24} />
        {/* Railway line Ambarawa -> Jambu -> Bedono */}
        <path
          d="M 294 140 Q 262 164 226 196"
          fill="none"
          stroke={C.mapRoute}
          strokeWidth={11}
          strokeLinecap="round"
          strokeDasharray="110"
          strokeDashoffset={(110 * (1 - routeDraw)).toFixed(1)}
        />
        {/* Ambarawa pin */}
        <circle cx={294} cy={140} r={16 + pulse * 6} fill={C.accent} opacity={0.35} />
        <circle cx={294} cy={140} r={11} fill={C.mapRoute} stroke={C.text} strokeWidth={4} />
        {/* Bedono pin */}
        <circle cx={226} cy={196} r={18 + pulse * 7} fill={C.accent} opacity={0.4} />
        <circle cx={226} cy={196} r={12} fill={C.accent} stroke={T.outline} strokeWidth={4} />
        {/* Crisp map header & labels */}
        <rect x={24} y={18} width={452} height={44} rx={10} fill={C.panel} />
        <text x={250} y={48} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={21}>
          AMBARAWA - BEDONO · KAB. SEMARANG
        </text>
        <text x={374} y={148} textAnchor="middle" fill={T.outline} fontFamily={T.font} fontWeight={800} fontSize={21}>
          Ambarawa
        </text>
        <text x={144} y={204} textAnchor="middle" fill={T.outline} fontFamily={T.font} fontWeight={800} fontSize={21}>
          Bedono
        </text>
        <rect x={294} y={238} width={182} height={50} rx={10} fill={C.panel} stroke={C.accent} strokeWidth={4} />
        <text x={385} y={271} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={900} fontSize={22}>
          1 FEB 1905
        </text>
      </g>
    ),
  });
};

/** Bicycle sprocket & chain analogy rig flat on the demonstration desk (S04a), oriented upright toward the camera. */
export const addBicycleGearAnalogy = (cs: CamSpace, nodes: Node[], frame: number, key: string) => {
  const o = v(2.1, 0.82, 0.14);
  const U = v(1.78, 0, 0);
  const V = v(0, 0, -1.1);
  const tf = affineTo(cs, o, U, V);
  if (!tf) return;
  const Wp = 500;
  const Hp = 310;
  const rotDeg = (frame * 2.4) % 360;
  const teeth = 14;
  const gearPath = (cx: number, cy: number, rOut: number, rIn: number) => {
    const pts: string[] = [];
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  nodes.push({
    d: depthOf(cs, v(3.0, 0.745, -0.4)) - 0.12,
    el: (
      <g key={key} transform={`${tf} scale(${(1 / Wp).toFixed(6)} ${(1 / Hp).toFixed(6)})`}>
        <rect x={0} y={0} width={Wp} height={Hp} rx={16} fill={C.panelNight} stroke={C.forceClimb} strokeWidth={8} />
        {/* Chain loop connecting front sprocket and rear cog */}
        <path
          d="M 168 118 L 368 140 A 46 46 0 1 1 368 232 L 168 254 A 68 68 0 1 1 168 118 Z"
          fill="none"
          stroke={C.accent}
          strokeWidth={14}
          strokeDasharray="18 10"
          strokeDashoffset={(-(frame * 2.2) % 28).toFixed(1)}
        />
        {/* Main sprocket */}
        <g transform={`rotate(${rotDeg.toFixed(1)} 168 186)`}>
          <polygon points={gearPath(168, 186, 68, 52)} fill={C.bikeGear} stroke={T.outline} strokeWidth={5} />
          <circle cx={168} cy={186} r={26} fill={C.panelNight} stroke={T.outline} strokeWidth={5} />
        </g>
        {/* Rear cog */}
        <g transform={`rotate(${(rotDeg * 1.65).toFixed(1)} 368 186)`}>
          <polygon points={gearPath(368, 186, 46, 34)} fill={C.bikeGear} stroke={T.outline} strokeWidth={5} />
          <circle cx={368} cy={186} r={16} fill={C.panelNight} stroke={T.outline} strokeWidth={4} />
        </g>
        {/* Top title */}
        <rect x={28} y={18} width={444} height={48} rx={10} fill={C.panel} />
        <text x={250} y={50} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={23}>
          GIR & RANTAI SEPEDA · MENGUNCI
        </text>
      </g>
    ),
  });
};

/** Large-scale 3D cutaway of the B25 underbody: 2 dedicated steam cylinders driving the pinion cog locked into the Riggenbach ladder rack (S04c). */
export const addUnderbodyPinionCutaway = (
  cs: CamSpace,
  env: Env,
  nodes: Node[],
  frame: number,
  key: string,
  bloomNodes?: React.ReactNode[],
) => {
  // Cutaway steel frame housing above the rack
  nodes.push(
    box(
      cs,
      {
        x0: -1.4,
        x1: 1.4,
        y0: 1.42,
        y1: 2.35,
        z0: -1.9,
        z1: 1.9,
        color: C.locoDarkSteel,
        tex: true,
      },
      `${key}-housing`,
      env,
    ),
  );

  // Twin dedicated brass steam cylinders clearly visible side by side driving the pinion shaft
  const stroke = Math.sin(frame * 0.22) * 0.28;
  for (const [idx, sz] of [-1.1, 1.1].entries()) {
    nodes.push(
      box(
        cs,
        {
          x0: 0.75,
          x1: 1.55,
          y0: 1.52,
          y1: 2.12,
          z0: sz - 0.34,
          z1: sz + 0.34,
          color: C.locoBrass,
        },
        `${key}-cyl-${idx}`,
        env,
      ),
    );
    // Animated piston connecting rod from brass cylinder down to pinion hub
    const rodPts = [
      v(1.25, 1.72, sz),
      v(1.25, 1.9, sz),
      v(0.55, 1.06, stroke * (idx === 0 ? 1 : -1)),
      v(0.55, 0.88, stroke * (idx === 0 ? 1 : -1)),
    ];
    const rn = flatNode(cs, rodPts, C.railTop, `${key}-rod-${idx}`, 2.4);
    if (rn) nodes.push(rn);
  }

  // Central Pinion Cogwheel engaging the Riggenbach rack rungs directly beneath
  const center = project(cs, v(0.25, 0.92, 0));
  if (center) {
    const rOut = (cs.cam.f * 0.62) / center.z;
    const rIn = rOut * 0.76;
    const teeth = 12;
    const rot = (frame * 2.6) % 360;
    const pts: string[] = [];
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    const contactY = center.y + rOut * 0.94;
    const pulse = 0.55 + 0.45 * Math.sin(frame * 0.36);
    nodes.push({
      d: center.z - 0.12,
      el: (
        <g key={`${key}-pinion`}>
          <g transform={`translate(${center.x.toFixed(1)} ${center.y.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
            <polygon points={pts.join(" ")} fill={C.pinionSteel} stroke={T.outline} strokeWidth={3.5} strokeLinejoin="round" />
            <circle cx={0} cy={0} r={rIn * 0.62} fill={C.locoBlack} stroke={C.pinionHighlight} strokeWidth={3.2} />
            <circle cx={0} cy={0} r={rIn * 0.24} fill={C.locoBrass} stroke={T.outline} strokeWidth={2.5} />
          </g>
          {/* Golden engagement glow right where pinion tooth bites the rack rung */}
          <circle cx={center.x} cy={contactY} r={18 + pulse * 10} fill={C.rackGlow} opacity={0.45 + pulse * 0.35} />
          <circle cx={center.x} cy={contactY} r={9} fill={C.text} opacity={0.9} />
        </g>
      ),
    });
    if (bloomNodes) {
      bloomNodes.push(<circle key={`${key}-pb`} cx={center.x} cy={contactY} r={34} fill={C.rackGlow} />);
    }
  }
};
