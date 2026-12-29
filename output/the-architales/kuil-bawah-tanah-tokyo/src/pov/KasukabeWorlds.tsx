import React from "react";
import { Foliage, GrassTuft } from "../components/Texture";
import { T, mixHex } from "../theme";
import { box, castShadow, corners, cylinder, daySky, feetShadow, flat, rectY, sprite, type Env, type Node } from "./engine";
import { figure } from "./person";
import { faceTurn, norm, project, v, type CamSpace, type V3 } from "./proj";
import { bucketAnalogyNodes, japanMapSurface, texQuad, worldForceArrow, worldPlaque } from "./TokyoProps";

const C = T.c;

export interface WorldOutput {
  nodes: Node[];
  ground: React.ReactNode[];
  background: string;
  groundBlur?: number;
  overlay?: React.ReactNode;
}

const makeEnv = (mode: "day" | "cold" | "tension" | "aha" | "gold"): Env => {
  if (mode === "day") {
    return {
      mode: "sun",
      light: norm(v(0.55, 0.85, -0.35)),
      fog: { near: 68, span: 150, max: 0.42, color: C.skyLow },
      warm: C.sunLight,
    };
  }
  if (mode === "gold") {
    return {
      mode: "room",
      light: norm(v(0.35, 0.92, -0.25)),
      fog: { near: 42, span: 115, max: 0.52, color: mixHex(C.accent, C.panel, 0.42) },
      warm: C.sunLight,
      warmAmt: 0.22,
    };
  }
  if (mode === "tension") {
    return {
      mode: "sun",
      light: norm(v(-0.4, 0.72, -0.5)),
      fog: { near: 38, span: 110, max: 0.55, color: C.stormCloud },
      warm: C.forceFlow,
    };
  }
  return {
    mode: "room",
    light: norm(v(0.25, 0.95, -0.2)),
    fog: { near: 36, span: 105, max: 0.55, color: C.panelNight },
    warm: C.forceFlow,
    warmAmt: mode === "aha" ? 0.14 : 0.08,
  };
};

// ========================================================================
// SET A1 — Kasukabe Surface Soccer Pitch (y = 22.0 m) — S01a
// ========================================================================
export function renderSoccerPitch(cs: CamSpace, absFrame: number): WorldOutput {
  const env = makeEnv("day");
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const py = 22.0;

  // World-pinned daySky with drifting clouds
  ground.push(...daySky(cs, absFrame, env.light, "kasukabe-sky"));

  // Base meadow surround + striped soccer pitch
  ground.push(
    texQuad(cs, rectY(-90, 90, -50, 95, py - 0.04), C.pitchDark, ["patches", "sand"], "pitch-surround", 11),
  );
  for (let i = 0; i < 8; i++) {
    const z0 = -10 + i * 5;
    const z1 = z0 + 5;
    const col = i % 2 === 0 ? C.pitchGrass : mixHex(C.pitchGrass, C.pitchDark, 0.45);
    ground.push(texQuad(cs, rectY(-18, 18, z0, z1, py), col, ["grass", "patches"], `stripe-${i}`, 20 + i));
  }

  // White chalk lines (pitch boundary, penalty box, center circle)
  const line = (x0: number, x1: number, z0: number, z1: number, k: string) =>
    flat(cs, rectY(x0, x1, z0, z1, py + 0.03), C.pitchLine, k);
  ground.push(
    line(-16, 16, 14.2, 14.5, "gl-back"),
    line(-16, -15.7, -8, 14.5, "gl-left"),
    line(15.7, 16, -8, 14.5, "gl-right"),
    line(-7.2, 7.2, 8.2, 8.48, "gl-pen-f"),
    line(-7.2, -6.95, 8.2, 14.5, "gl-pen-l"),
    line(6.95, 7.2, 8.2, 14.5, "gl-pen-r"),
    line(-16, 16, -2.1, -1.85, "gl-mid"),
  );

  // Soccer goal posts & crossbar at z = 14.4 m
  const postR = 0.12;
  const gLeft = cylinder(cs, env, v(-3.6, py, 14.4), postR, py, py + 2.45, C.pitchLine, "goal-post-l");
  const gRight = cylinder(cs, env, v(3.6, py, 14.4), postR, py, py + 2.45, C.pitchLine, "goal-post-r");
  if (gLeft) nodes.push(gLeft);
  if (gRight) nodes.push(gRight);
  nodes.push(
    box(cs, { x0: -3.72, x1: 3.72, y0: py + 2.34, y1: py + 2.54, z0: 14.28, z1: 14.52, color: C.pitchLine }, "goal-bar", env),
    box(cs, { x0: -3.65, x1: 3.65, y0: py, y1: py + 2.4, z0: 14.5, z1: 16.0, color: C.pitchLine, opacity: 0.24, line: 0.5 }, "goal-net", env),
  );

  // Wooden player bench (wood texture, seat height 0.45 m) on left sideline
  nodes.push(
    box(cs, { x0: -11.4, x1: -10.7, y0: py + 0.4, y1: py + 0.5, z0: 1.5, z1: 6.5, color: C.woodDesk, line: 0.8 }, "bench-seat", env),
    box(cs, { x0: -11.45, x1: -11.2, y0: py, y1: py + 0.42, z0: 2.0, z1: 2.3, color: C.woodDark }, "bench-leg1", env),
    box(cs, { x0: -11.45, x1: -11.2, y0: py, y1: py + 0.42, z0: 5.7, z1: 6.0, color: C.woodDark }, "bench-leg2", env),
  );
  // Textured wood plank top
  const benchTop = texQuad(cs, rectY(-11.4, -10.7, 1.5, 6.5, py + 0.51), C.woodDesk, ["wood"], "bench-wood-top", 44, 1.6);
  if (benchTop) nodes.push({ d: 10, el: benchTop });

  // Sideline fabric canopy tent & corner flag (fabric texture)
  const sway = Math.sin(absFrame * 0.09) * 0.14;
  const canopyPts = [v(-13.2, py + 2.4, 1.0), v(-10.1, py + 2.15, 1.0), v(-10.1, py + 2.15, 7.2), v(-13.2, py + 2.4, 7.2)];
  const canopyEl = texQuad(cs, canopyPts, C.clothAccent, ["fabric"], "pitch-canopy-fabric", 51, 2);
  if (canopyEl) nodes.push({ d: 11, el: canopyEl });
  nodes.push(
    box(cs, { x0: -13.1, x1: -12.95, y0: py, y1: py + 2.4, z0: 1.1, z1: 1.25, color: C.turbineSteel }, "tent-p1", env),
    box(cs, { x0: -13.1, x1: -12.95, y0: py, y1: py + 2.4, z0: 6.9, z1: 7.05, color: C.turbineSteel }, "tent-p2", env),
  );
  // Corner flag waving
  const flagPole = cylinder(cs, env, v(9.4, py, 5.2), 0.05, py, py + 1.65, C.pitchLine, "corner-pole");
  if (flagPole) nodes.push(flagPole);
  const flagPts = [v(9.4, py + 1.65, 5.2), v(10.15 + sway, py + 1.55, 5.35), v(10.1 + sway, py + 1.2, 5.35), v(9.4, py + 1.22, 5.2)];
  const flagEl = texQuad(cs, flagPts, C.clothAccent, ["fabric"], "corner-flag", 52, 1.4);
  if (flagEl) nodes.push({ d: 12, el: flagEl });

  // Soccer ball on pitch foreground
  const ballPos = v(-1.2, py + 0.14, 3.2);
  const ballP = project(cs, ballPos);
  if (ballP) {
    const r = Math.max(6, (cs.cam.f * 0.16) / ballP.z);
    nodes.push({
      d: ballP.z,
      el: (
        <g key="soccer-ball">
          <ellipse cx={ballP.x + r * 0.25} cy={ballP.y + r * 0.8} rx={r * 1.1} ry={r * 0.42} fill={C.groundShadow} opacity={0.35} />
          <circle cx={ballP.x} cy={ballP.y} r={r} fill={C.pitchLine} stroke={T.outline} strokeWidth={2.5} />
          <polygon
            points={`${ballP.x},${ballP.y - r * 0.42} ${ballP.x + r * 0.4},${ballP.y - r * 0.12} ${ballP.x + r * 0.24},${ballP.y + r * 0.36} ${ballP.x - r * 0.24},${ballP.y + r * 0.36} ${ballP.x - r * 0.4},${ballP.y - r * 0.12}`}
            fill={T.panel}
          />
        </g>
      ),
    });
  }

  // Background Kasukabe low-rise buildings & concrete intake control house
  const bgHouses = [
    { x0: -28, x1: -18, y1: py + 5.5, z0: 26, z1: 34, color: C.concreteLight },
    { x0: -14, x1: -2, y1: py + 7.2, z0: 29, z1: 37, color: C.concreteMid },
    { x0: 6, x1: 18, y1: py + 6.4, z0: 28, z1: 36, color: C.concreteLight },
    { x0: 20, x1: 30, y1: py + 5.2, z0: 24, z1: 32, color: mixHex(C.concreteMid, C.woodDesk, 0.25) },
  ];
  bgHouses.forEach((h, idx) => {
    nodes.push(
      box(
        cs,
        {
          x0: h.x0,
          x1: h.x1,
          y0: py,
          y1: h.y1,
          z0: h.z0,
          z1: h.z1,
          color: h.color,
          tex: true,
          win: { rows: 2, cols: 3, color: C.skyTop },
        },
        `kasukabe-bldg-${idx}`,
        env,
      ),
    );
  });

  // Perimeter trees (Foliage) & foreground grass tufts (GrassTuft)
  const treeCoords: [number, number][] = [
    [-19, 17],
    [-15, 22],
    [13, 19],
    [18, 15],
    [2, 24],
  ];
  treeCoords.forEach(([tx, tz], idx) => {
    const tNode = sprite(
      cs,
      v(tx, py, tz),
      5.4,
      240,
      `pitch-tree-${idx}`,
      <g>
        <rect x={-12} y={-85} width={24} height={85} rx={6} fill={C.woodDark} stroke={T.outline} strokeWidth={4} />
        <Foliage
          cx={0}
          cy={-140}
          r={62}
          fill={idx % 2 === 0 ? C.pitchGrass : C.pitchDark}
          seed={100 + idx}
        />
      </g>,
    );
    if (tNode) nodes.push(tNode);
  });

  const tuftCoords: [number, number][] = [
    [-6.8, -1.0],
    [-4.2, -2.2],
    [0.5, -1.6],
    [3.8, -0.5],
  ];
  tuftCoords.forEach(([gx, gz], idx) => {
    const gNode = sprite(
      cs,
      v(gx, py, gz),
      0.65,
      90,
      `pitch-tuft-${idx}`,
      <GrassTuft x={0} y={0} width={110} height={74} fill={C.pitchDark} seed={200 + idx} />,
    );
    if (gNode) nodes.push(gNode);
  });

  return { nodes, ground, background: "url(#pov-sky)" };
}

// ========================================================================
// SET A2 — Underground 59-Pillar Surge Tank ("Kuil Bawah Tanah")
// Used in S01b (cold), S02b (day/scale+tunnel), S04d (aha/ballast), S05a & S05b (gold/visitors)
// ========================================================================
export function renderUndergroundTemple(
  cs: CamSpace,
  absFrame: number,
  localFrame: number,
  opts: {
    mode: "cold" | "day" | "aha" | "gold";
    showTechnician?: boolean;
    showVisitors?: boolean;
    showTunnelPortal?: boolean;
    ballastProgress?: number;
    minRowZ?: number;
    plaque?: { headline: string; subLine: string; accent: string; pos: V3; widthM?: number; heightM?: number };
    secondPlaque?: { headline: string; subLine: string; accent: string; pos: V3 };
  },
): WorldOutput {
  const env = makeEnv(opts.mode);
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const hallH = 18.0;
  const bg =
    opts.mode === "gold"
      ? mixHex(C.panel, C.accent, 0.22)
      : opts.mode === "day"
        ? mixHex(C.panel, C.concreteDark, 0.35)
        : C.panelNight;

  // Monumental concrete floor (patches + sand texture pinned to world plane)
  const floorCol = opts.mode === "gold" ? mixHex(C.concreteMid, C.woodDesk, 0.16) : C.concreteWet;
  ground.push(texQuad(cs, rectY(-42, 42, -75, 95, 0), floorCol, ["patches", "sand"], "hall-floor", 301));

  // Wet recessed drainage channels along floor
  for (const cx of [-8.5, 8.5]) {
    ground.push(flat(cs, rectY(cx - 0.65, cx + 0.65, -65, 85, 0.03), mixHex(C.floodWater, C.concreteDark, 0.45), `chan-${cx}`));
  }

  // Far back concrete retaining wall & coffered ceiling slab at y = 18 m
  const backWallPts = [v(-42, 0, 88), v(42, 0, 88), v(42, hallH, 88), v(-42, hallH, 88)];
  ground.push(texQuad(cs, backWallPts, C.concreteDark, ["plaster", "stone"], "hall-backwall", 302, 2));

  // Ceiling slab + transverse structural concrete beams
  ground.push(flat(cs, rectY(-42, 42, -75, 90, hallH), C.concreteDark, "hall-ceil"));
  for (let bz = -48; bz <= 72; bz += 14) {
    nodes.push(
      box(
        cs,
        { x0: -38, x1: 38, y0: hallH - 1.15, y1: hallH, z0: bz - 0.7, z1: bz + 0.7, color: mixHex(C.concreteDark, C.concreteMid, 0.35), line: 0.6 },
        `ceil-beam-${bz}`,
        env,
      ),
    );
  }

  // Side walls enclosing the cavernous hall
  const leftWall = [v(-36, 0, -70), v(-36, 0, 88), v(-36, hallH, 88), v(-36, hallH, -70)];
  const rightWall = [v(36, 0, 88), v(36, 0, -70), v(36, hallH, -70), v(36, hallH, 88)];
  ground.push(
    texQuad(cs, leftWall, mixHex(C.concreteDark, C.concreteMid, 0.25), ["plaster"], "hall-wall-l", 303),
    texQuad(cs, rightWall, mixHex(C.concreteDark, C.concreteMid, 0.25), ["plaster"], "hall-wall-r", 304),
  );

  // Overhead access shaft opening casting light downward
  nodes.push(
    box(
      cs,
      {
        x0: -4.2,
        x1: 4.2,
        y0: hallH - 0.35,
        y1: hallH + 0.2,
        z0: -4,
        z1: 8,
        color: opts.mode === "gold" ? C.sunLight : C.forceFlow,
        glow: true,
        opacity: 0.85,
      },
      "overhead-shaft-glow",
      env,
    ),
  );

  // 59 Massive Reinforced Concrete Pillars (real proportions: 2 m wide x 7 m deep x 18 m tall!)
  // Arranged in monumental rows creating the iconic "Underground Temple" perspective
  const colXs = [-26, -17.5, -7.2, 7.2, 17.5, 26];
  const allRowZs = [-28, -10, 8, 26, 44, 62];
  const rowZs = allRowZs.filter((z) => z >= (opts.minRowZ ?? -28));
  const ballast = opts.ballastProgress ?? 0;

  for (let r = 0; r < rowZs.length; r++) {
    for (let c = 0; c < colXs.length; c++) {
      const px = colXs[c];
      const pz = rowZs[r];
      // Skip directly behind camera if far negative, keep rich sightlines
      const baseCol =
        ballast > 0.1 && Math.abs(px) < 16
          ? mixHex(C.concreteLight, C.accent, 0.22 * ballast)
          : (r + c) % 2 === 0
            ? C.concreteLight
            : C.concreteMid;

      const pBox = {
        x0: px - 1.0,
        x1: px + 1.0,
        y0: 0,
        y1: hallH,
        z0: pz - 3.4,
        z1: pz + 3.4,
        color: baseCol,
        tex: Math.abs(px) <= 15 && pz >= -25 && pz <= 35,
      };
      nodes.push(box(cs, pBox, `pillar-${r}-${c}`, env));

      // Wet dark watermark plinth at the bottom 1.8 m of near pillars
      if (Math.abs(px) <= 15 && pz >= -24 && pz <= 32) {
        nodes.push(
          box(
            cs,
            {
              x0: px - 1.05,
              x1: px + 1.05,
              y0: 0,
              y1: 1.5,
              z0: pz - 3.45,
              z1: pz + 3.45,
              color: C.concreteWet,
              line: 0.7,
            },
            `plinth-${r}-${c}`,
            env,
          ),
        );
      }

      // Soft cast shadow at base of key pillars
      if (Math.abs(px) < 15 && pz > -25 && pz < 25) {
        const sh = castShadow(cs, env, corners({ ...pBox, y1: 4.5 }), `psh-${r}-${c}`, 0, 0.22);
        if (sh) ground.push(sh);
      }
    }
  }

  // Yellow safety inspection walkway railing along center aisle (y = 1.05 m)
  for (const rz of [-22, -16, -10, -4, 2, 8]) {
    const post = cylinder(cs, env, v(-2.8, 0, rz), 0.06, 0, 1.05, C.safetyYellow, `rail-p-${rz}`);
    if (post) nodes.push(post);
  }
  nodes.push(
    box(cs, { x0: -2.86, x1: -2.74, y0: 0.98, y1: 1.08, z0: -22, z1: 8, color: C.safetyYellow }, "rail-top", env),
    box(cs, { x0: -2.85, x1: -2.75, y0: 0.52, y1: 0.6, z0: -22, z1: 8, color: C.safetyYellow }, "rail-mid", env),
  );

  // Distant 10 m diameter circular tunnel intake portal (S02b)
  if (opts.showTunnelPortal) {
    const portalCenter = v(4.0, 5.6, 52);
    const pC = project(cs, portalCenter);
    if (pC) {
      const rPx = Math.max(24, (cs.cam.f * 5.0) / pC.z);
      nodes.push({
        d: pC.z - 0.5,
        el: (
          <g key="tunnel-portal-63km">
            <circle cx={pC.x} cy={pC.y} r={rPx * 1.15} fill={C.concreteDark} stroke={T.outline} strokeWidth={4} />
            <circle cx={pC.x} cy={pC.y} r={rPx} fill={C.panelNight} stroke={C.forceFlow} strokeWidth={5} />
            <circle cx={pC.x} cy={pC.y} r={rPx * 0.72} fill="none" stroke={C.forceFlow} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.6} />
          </g>
        ),
      });
    }
  }

  // Modern Technician (S01b) — height 1.72 m, yellow safety hard hat, turning smoothly with faceTurn
  if (opts.showTechnician) {
    const tPos = v(-1.15, 0, -10.8);
    const turnP = Math.min(1, Math.max(0, (localFrame - 112) / 18));
    const prevP = Math.min(1, Math.max(0, (localFrame - 113) / 18));
    const fFrom = { x: 0.15, z: 0.98 };
    const fTo = { x: 0.65, z: 0.76 };
    const face = faceTurn(fFrom, fTo, turnP);
    const was = localFrame > 112 ? faceTurn(fFrom, fTo, prevP) : undefined;
    const fNode = figure(
      cs,
      tPos,
      face,
      { kind: "kamu", tilt: -10, handR: { x: 115, y: -420 } },
      "tech-inspector",
      (fx, fy, s) => (
        <g>
          {/* Yellow safety hard hat positioned cleanly on RIG.head (-566, r=58) */}
          <path
            d={`M ${(fx - 64 * s).toFixed(1)} ${(fy - 588 * s).toFixed(1)} Q ${fx.toFixed(1)} ${(fy - 658 * s).toFixed(1)} ${(fx + 64 * s).toFixed(1)} ${(fy - 588 * s).toFixed(1)} Z`}
            fill={C.safetyYellow}
            stroke={T.outline}
            strokeWidth={Math.max(1.8, 4 * s)}
          />
          <rect
            x={fx - 74 * s}
            y={fy - 594 * s}
            width={148 * s}
            height={14 * s}
            rx={6 * s}
            fill={C.safetyYellow}
            stroke={T.outline}
            strokeWidth={Math.max(1.5, 3.2 * s)}
          />
        </g>
      ),
      1,
      was,
    );
    if (fNode) nodes.push(fNode);
    ground.push(feetShadow(cs, env, tPos, "sh-tech"));
  }

  // Modern Tour Visitors (S05a & S05b) — height 1.72 m, walking calmly in golden dry hall
  if (opts.showVisitors) {
    const walkZ = Math.min(3.5, localFrame * 0.014);
    const v1Pos = v(-1.35, 0, -14.0 + walkZ);
    const v2Pos = v(0.85, 0, -11.5 + walkZ * 0.85);
    const tp = Math.min(1, Math.max(0, (localFrame - 18) / 18));
    const tpPrev = Math.min(1, Math.max(0, (localFrame - 19) / 18));
    const face1 = faceTurn({ x: 0.4, z: 0.9 }, { x: -0.25, z: 0.96 }, tp);
    const was1 = localFrame > 18 ? faceTurn({ x: 0.4, z: 0.9 }, { x: -0.25, z: 0.96 }, tpPrev) : undefined;

    const n1 = figure(cs, v1Pos, face1, { kind: "kamu", tilt: -8, walk: localFrame * 0.16, handR: { x: 105, y: -410 } }, "visitor-1", undefined, 1, was1);
    const n2 = figure(cs, v2Pos, { x: -0.35, z: 0.93 }, { kind: "crowd", tilt: -10, walk: localFrame * 0.14 + 1.5 }, "visitor-2");
    if (n1) nodes.push(n1);
    if (n2) nodes.push(n2);
    ground.push(feetShadow(cs, env, v1Pos, "sh-v1"), feetShadow(cs, env, v2Pos, "sh-v2"));
  }

  // World-mapped plaques via affineTo
  if (opts.plaque) {
    const pw = opts.plaque.widthM ?? 4.2;
    const ph = opts.plaque.heightM ?? 1.9;
    const pl = worldPlaque(
      cs,
      opts.plaque.pos,
      v(pw, 0, 0),
      v(0, -ph, 0),
      opts.plaque.headline,
      opts.plaque.subLine,
      opts.plaque.accent,
      "hall-plaque-1",
    );
    if (pl) nodes.push(pl);
  }
  if (opts.secondPlaque) {
    const pl2 = worldPlaque(
      cs,
      opts.secondPlaque.pos,
      v(4.0, 0, 0),
      v(0, -1.75, 0),
      opts.secondPlaque.headline,
      opts.secondPlaque.subLine,
      opts.secondPlaque.accent,
      "hall-plaque-2",
    );
    if (pl2) nodes.push(pl2);
  }

  // Ballast arrows overlay in S04d (pillar weight downward vs neutralized uplift)
  let overlay: React.ReactNode = null;
  if (ballast > 0.05) {
    const upRemain = Math.max(0.22, 1 - ballast * 0.72);
    overlay = (
      <g>
        {[-7.2, 7.2].map((px, i) => (
          <React.Fragment key={px}>
            {worldForceArrow(cs, v(px, 13.5, -10), v(px, 2.2, -10), C.accent, `ballast-dn-${i}`, ballast, 12)}
            {worldForceArrow(cs, v(px, -0.4, -10), v(px, 2.8 * upRemain, -10), C.forceUplift, `uplift-res-${i}`, upRemain, 8)}
          </React.Fragment>
        ))}
        {worldForceArrow(cs, v(-7.2, 12.5, 8), v(-7.2, 3.0, 8), C.forceFlow, "ballast-dn-far-l", ballast, 9)}
        {worldForceArrow(cs, v(7.2, 12.5, 8), v(7.2, 3.0, 8), C.forceFlow, "ballast-dn-far-r", ballast, 9)}
      </g>
    );
  }

  return { nodes, ground, background: bg, overlay };
}

// ========================================================================
// SET B1 — Control Room Wooden Desk (S02a Japan Map / S04c Bucket Analogy)
// ========================================================================
export function renderControlDesk(
  cs: CamSpace,
  absFrame: number,
  opts: {
    mode: "map" | "bucket";
    pinProgress?: number;
    badgeProgress?: number;
    weightProgress?: number;
  },
): WorldOutput {
  const isMap = opts.mode === "map";
  const env = makeEnv(isMap ? "day" : "aha");
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const tc = v(3.0, 0, -0.4);
  const topY = 0.78;

  // Sky / analytical glow seen through control room window
  if (isMap) {
    ground.push(...daySky(cs, absFrame, env.light, "ctrl-win-sky"));
  }

  // Control room concrete floor (patches) & plaster back wall with wide window opening
  ground.push(texQuad(cs, rectY(-2, 9, -6, 6, 0), isMap ? C.concreteMid : C.concreteWet, ["patches", "stone"], "ctrl-floor", 401));
  // Lower wall under window (y = 0..1.25) & left/right wall piers (plaster)
  const wZ = 2.4;
  ground.push(
    texQuad(cs, [v(-2, 0, wZ), v(9, 0, wZ), v(9, 1.25, wZ), v(-2, 1.25, wZ)], C.concreteLight, ["plaster"], "ctrl-wall-low", 402, 2),
    texQuad(cs, [v(-2, 1.25, wZ), v(1.1, 1.25, wZ), v(1.1, 3.8, wZ), v(-2, 3.8, wZ)], C.concreteLight, ["plaster"], "ctrl-wall-l", 403, 2),
    texQuad(cs, [v(5.4, 1.25, wZ), v(9, 1.25, wZ), v(9, 3.8, wZ), v(5.4, 3.8, wZ)], C.concreteLight, ["plaster"], "ctrl-wall-r", 404, 2),
    texQuad(cs, [v(-2, 3.1, wZ), v(9, 3.1, wZ), v(9, 4.2, wZ), v(-2, 4.2, wZ)], C.concreteLight, ["plaster"], "ctrl-wall-top", 405, 2),
  );

  // Sturdy wooden control desk (legs pushed slightly behind tabletop in painter order so top slab never clips!)
  const legBoxes = [
    box(cs, { x0: tc.x - 0.96, x1: tc.x - 0.85, y0: 0, y1: topY - 0.08, z0: tc.z - 0.54, z1: tc.z - 0.43, color: C.woodDark }, "desk-l1", env),
    box(cs, { x0: tc.x + 0.85, x1: tc.x + 0.96, y0: 0, y1: topY - 0.08, z0: tc.z - 0.54, z1: tc.z - 0.43, color: C.woodDark }, "desk-l2", env),
    box(cs, { x0: tc.x - 0.96, x1: tc.x - 0.85, y0: 0, y1: topY - 0.08, z0: tc.z + 0.43, z1: tc.z + 0.54, color: C.woodDark }, "desk-l3", env),
    box(cs, { x0: tc.x + 0.85, x1: tc.x + 0.96, y0: 0, y1: topY - 0.08, z0: tc.z + 0.43, z1: tc.z + 0.54, color: C.woodDark }, "desk-l4", env),
  ].map((n) => ({ ...n, d: n.d + 0.75 }));
  const deskSlab = box(
    cs,
    { x0: tc.x - 1.05, x1: tc.x + 1.05, y0: topY - 0.08, y1: topY, z0: tc.z - 0.65, z1: tc.z + 0.65, color: C.woodDesk },
    "desk-slab",
    env,
  );
  nodes.push(...legBoxes, deskSlab);
  const deskWoodTop = texQuad(cs, rectY(tc.x - 1.05, tc.x + 1.05, tc.z - 0.65, tc.z + 0.65, topY + 0.005), C.woodDesk, ["wood"], "desk-wood-surf", 410, 2);
  if (deskWoodTop) nodes.push({ d: deskSlab.d - 0.01, el: deskWoodTop });

  // Accent fabric runner draped along left side of table (fabric texture)
  const clothPts = rectY(tc.x - 1.04, tc.x - 0.66, tc.z - 0.64, tc.z + 0.64, topY + 0.01);
  const clothEl = texQuad(cs, clothPts, C.clothAccent, ["fabric"], "desk-cloth-runner", 411, 1.5);
  if (clothEl) nodes.push({ d: deskSlab.d - 0.02, el: clothEl });
  const clothDrop = [v(tc.x - 1.04, topY, tc.z - 0.64), v(tc.x - 0.66, topY, tc.z - 0.64), v(tc.x - 0.66, topY - 0.34, tc.z - 0.64), v(tc.x - 1.04, topY - 0.34, tc.z - 0.64)];
  const clothDropEl = texQuad(cs, clothDrop, mixHex(C.clothAccent, T.outline, 0.14), ["fabric"], "desk-cloth-drop", 412, 1.5);
  if (clothDropEl) nodes.push({ d: deskSlab.d - 0.03, el: clothDropEl });

  let overlay: React.ReactNode = null;
  if (isMap) {
    const mapNode = japanMapSurface(cs, tc, topY, absFrame, opts.pinProgress ?? 1, opts.badgeProgress ?? 1);
    if (mapNode) nodes.push(mapNode);
  } else {
    const bRes = bucketAnalogyNodes(cs, env, tc, topY, absFrame, opts.weightProgress ?? 0);
    nodes.push(...bRes.nodes);
    overlay = bRes.overlay;
  }

  return { nodes, ground, background: isMap ? "url(#pov-sky)" : C.panelNight, overlay };
}

// ========================================================================
// SET B2 — Typhoon River Embankment (S03a)
// ========================================================================
export function renderTyphoonLevee(cs: CamSpace, absFrame: number, surgeProgress: number): WorldOutput {
  const env = makeEnv("tension");
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  // Stormy sky gradient fill
  ground.push(<rect key="storm-sky" x={0} y={0} width={1080} height={1920} fill={C.stormCloud} />);

  // Swollen rushing typhoon river rising toward levee crest
  const waterY = 0.6 + surgeProgress * 2.1 + Math.sin(absFrame * 0.25) * 0.12;
  ground.push(flat(cs, rectY(2.5, 46, -45, 70, waterY), C.floodWater, "typhoon-river"));
  // Animated white foam wave crests
  for (let i = 0; i < 8; i++) {
    const wz = -20 + ((i * 11 + absFrame * 0.65) % 68);
    const wx = 6 + (i % 3) * 6;
    ground.push(flat(cs, rectY(wx, wx + 2.4, wz, wz + 0.45, waterY + 0.05), C.floodFoam, `foam-${i}`, 0, 0.55));
  }

  // Concrete & earth sloped flood embankment separating river from suburban houses
  const slopePts = [v(2.8, 0, -42), v(-2.4, 3.8, -42), v(-2.4, 3.8, 65), v(2.8, 0, 65)];
  ground.push(texQuad(cs, slopePts, C.concreteMid, ["stone", "patches"], "levee-slope", 501, 2));
  ground.push(texQuad(cs, rectY(-6.2, -2.4, -42, 65, 3.8), C.concreteLight, ["patches", "sand"], "levee-crest", 502, 2));
  ground.push(texQuad(cs, rectY(-40, -6.2, -42, 65, 1.2), C.pitchDark, ["grass", "patches"], "town-ground", 503));

  // Suburban houses behind the levee (threatened by rising river!)
  const houses = [
    { x0: -18, x1: -10, z0: -4, z1: 4, h: 5.2, col: C.concreteLight },
    { x0: -17, x1: -9.5, z0: 9, z1: 17, h: 5.8, col: mixHex(C.woodDesk, C.concreteLight, 0.5) },
    { x0: -19, x1: -11, z0: 22, z1: 31, h: 5.4, col: C.concreteMid },
    { x0: -28, x1: -20, z0: 2, z1: 11, h: 6.2, col: C.concreteMid },
  ];
  houses.forEach((h, idx) => {
    nodes.push(
      box(
        cs,
        {
          x0: h.x0,
          x1: h.x1,
          y0: 1.2,
          y1: 1.2 + h.h,
          z0: h.z0,
          z1: h.z1,
          color: h.col,
          tex: true,
          win: { rows: 2, cols: 2, color: C.accent },
        },
        `suburb-h-${idx}`,
        env,
      ),
      box(cs, { x0: h.x0 - 0.3, x1: h.x1 + 0.3, y0: 1.2 + h.h, y1: 1.2 + h.h + 1.1, z0: h.z0 - 0.3, z1: h.z1 + 0.3, color: C.turbineSteel }, `suburb-r-${idx}`, env),
    );
  });

  // Embankment warning post & glowing red-amber beacon
  const post = cylinder(cs, env, v(-2.8, 3.8, 4.0), 0.14, 3.8, 6.4, C.turbineSteel, "levee-beacon-post");
  if (post) nodes.push(post);
  nodes.push(
    box(cs, { x0: -3.15, x1: -2.45, y0: 6.35, y1: 7.05, z0: 3.65, z1: 4.35, color: C.forceUplift, glow: true }, "levee-beacon-lamp", env),
  );

  // Compact foliage shrubs along levee shoulder
  [-5.8, -5.4].forEach((gx, idx) => {
    const g = sprite(
      cs,
      v(gx, 3.6, -8 + idx * 9),
      1.6,
      140,
      `levee-shrub-${idx}`,
      <Foliage cx={0} cy={-60} r={54} fill={C.pitchDark} seed={510 + idx} />,
    );
    if (g) nodes.push(g);
  });

  // Slanted typhoon rain streaks in overlay
  const rainLines = Array.from({ length: 34 }, (_, i) => {
    const rx = ((i * 73 + absFrame * 14) % 1200) - 60;
    const ry = ((i * 131 + absFrame * 46) % 1920) - 80;
    return <line key={`rain-${i}`} x1={rx} y1={ry} x2={rx - 22} y2={ry + 78} stroke={C.floodFoam} strokeWidth={2.4} opacity={0.35} />;
  });

  return { nodes, ground, background: C.stormCloud, overlay: <g>{rainLines}</g> };
}

// ========================================================================
// SET B3 — Empty Concrete Hall Uplift Cutaway (S03b)
// ========================================================================
export function renderUpliftCutaway(cs: CamSpace, absFrame: number, upliftProgress: number): WorldOutput {
  const env = makeEnv("tension");
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  // Deep subterranean soil cutaway & saturated groundwater zone
  ground.push(texQuad(cs, rectY(-45, 45, -30, 50, -9.5), C.groundWater, ["patches"], "gw-bottom", 601));
  // Saturated blue groundwater cutaway back plane
  const soilBack = [v(-32, -9.5, 22), v(32, -9.5, 22), v(32, 16, 22), v(-32, 16, 22)];
  ground.push(texQuad(cs, soilBack, C.soilDeep, ["patches", "sand"], "soil-cut-back", 602));
  const gwBand = [v(-32, -9.5, 21.6), v(32, -9.5, 21.6), v(32, 2.2, 21.6), v(-32, 2.2, 21.6)];
  ground.push(flat(cs, gwBand, C.groundWater, "gw-band", 0, 0.78));

  // Green soccer turf cap at top of earth cutaway (y = 14.5 m)
  nodes.push(
    box(cs, { x0: -20, x1: 20, y0: 13.8, y1: 15.2, z0: -4, z1: 16, color: C.pitchGrass }, "cut-turf-cap", env),
    box(cs, { x0: -20, x1: 20, y0: 11.4, y1: 13.8, z0: -4, z1: 16, color: C.soilCross, tex: true }, "cut-soil-top", env),
  );

  // Empty hollow concrete chamber trembling upward under groundwater uplift!
  const lift = upliftProgress * 0.65 + Math.sin(absFrame * 0.9) * 0.16 * upliftProgress;
  const by0 = 0.4 + lift;
  const by1 = 10.6 + lift;
  // Back wall, floor slab, roof slab, and right wall of the cutaway empty hall (left side open so camera sees inside!)
  nodes.push(
    box(cs, { x0: -14, x1: 14, y0: by0, y1: by0 + 1.1, z0: -3, z1: 14, color: C.concreteMid, tex: true }, "tank-slab-bot", env),
    box(cs, { x0: -14, x1: 14, y0: by1 - 1.1, y1: by1, z0: -3, z1: 14, color: C.concreteLight, tex: true }, "tank-slab-top", env),
    box(cs, { x0: -14, x1: 14, y0: by0, y1: by1, z0: 12.8, z1: 14, color: C.concreteDark, tex: true }, "tank-wall-back", env),
    box(cs, { x0: 12.8, x1: 14, y0: by0, y1: by1, z0: -3, z1: 14, color: C.concreteMid, tex: true }, "tank-wall-right", env),
  );
  // Clear interior label mounted high on the back concrete wall via affineTo
  const emptyPlaque = worldPlaque(
    cs,
    v(-5.5, by0 + 8.3, 12.6),
    v(11.0, 0, 0),
    v(0, -3.2, 0),
    "AULA KOSONG",
    "Ditekan Air Tanah",
    C.forceUplift,
    "empty-tank-plaque",
  );
  if (emptyPlaque) nodes.push(emptyPlaque);

  // Pulsing red groundwater uplift arrows pushing UP under the concrete slab
  const overlay = (
    <g>
      {[-9, -3, 3, 9].map((ax, idx) =>
        worldForceArrow(cs, v(ax, -5.8, 3.5), v(ax, by0 - 0.15, 3.5), C.forceUplift, `uplift-arr-${idx}`, 0.45 + 0.55 * upliftProgress, 11),
      )}
    </g>
  );

  return { nodes, ground, background: C.panelNight, overlay };
}

// ========================================================================
// SET B4 — 5 Giant Silos + 6.3 km Tunnel Hydraulic Cutaway (S04a)
// ========================================================================
export function renderFiveSilosCutaway(cs: CamSpace, absFrame: number, flowProgress: number): WorldOutput {
  const env = makeEnv("aha");
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  // Subterranean cutaway earth & ground base
  ground.push(texQuad(cs, rectY(-48, 48, -45, 75, -24), C.soilDeep, ["patches", "sand"], "silo-floor", 701));
  const surfaceCap = rectY(-34, 34, -18, 48, 4.0);
  ground.push(texQuad(cs, surfaceCap, C.pitchDark, ["grass", "patches"], "silo-surface", 702, 2));

  // Connecting 6.3 km horizontal underground tunnel linking all 5 silos to the surge tank
  nodes.push(
    box(
      cs,
      { x0: -26, x1: 24, y0: -21.5, y1: -16.5, z0: 3.5, z1: 8.5, color: C.concreteDark, tex: true },
      "tunnel-63km-casing",
      env,
    ),
    box(
      cs,
      { x0: -25.5, x1: 23.5, y0: -20.5, y1: -17.5, z0: 2.8, z1: 3.6, color: C.forceFlow, glow: true, opacity: 0.72 },
      "tunnel-water-stream",
      env,
    ),
  );

  // 5 Massive Vertical Cylindrical Containment Shafts (~65 m deep, 32 m diameter scaled cleanly)
  const siloXs = [-22, -13, -4, 5, 14];
  siloXs.forEach((sx, i) => {
    const cNode = cylinder(cs, env, v(sx, -22, 6), 3.4, -22, 4.2, C.concreteMid, `silo-${i}`, {
      top: C.floodWater,
      seg: 16,
    });
    if (cNode) nodes.push(cNode);
    // Glowing water level ring pulsing inside each shaft
    const wLevel = -19 + Math.min(1, flowProgress * 1.15 - i * 0.08) * 14;
    if (wLevel > -19) {
      const wNode = cylinder(cs, env, v(sx, -21, 6), 3.0, -21, wLevel, C.forceFlow, `silo-w-${i}`, {
        top: C.floodFoam,
        seg: 14,
        glow: true,
      });
      if (wNode) nodes.push(wNode);
    }
  });

  // Surge-damping hall receiver box on the far right (x = 19..33)
  nodes.push(
    box(cs, { x0: 19, x1: 33, y0: -22, y1: -8, z0: -2, z1: 16, color: C.concreteLight, tex: true }, "silo-end-hall", env),
    box(cs, { x0: 19.6, x1: 32.4, y0: -21.2, y1: -14.5, z0: -2.2, z1: -1.6, color: C.floodWater, glow: true, opacity: 0.85 }, "silo-hall-fill", env),
  );

  // Animated cyan water-flow arrows plunging into the 5 silos and along the tunnel
  const pulse = 0.72 + 0.28 * Math.sin(absFrame * 0.2);
  const overlay = (
    <g>
      {siloXs.map((sx, i) =>
        worldForceArrow(cs, v(sx, 12.0, 6), v(sx, 4.4, 6), C.forceFlow, `silo-in-${i}`, Math.max(0.55, Math.min(1, flowProgress * 1.4)), 10),
      )}
      {worldForceArrow(cs, v(-18, -19, 1.5), v(18, -19, 1.5), C.accent, "tunnel-flow-arr", Math.min(1, flowProgress * pulse + 0.35), 11)}
    </g>
  );

  return { nodes, ground, background: C.panelNight, overlay };
}

// ========================================================================
// SET B5 — Showa Pump Station: 4 Turbine Pumps -> Edo River (S04b)
// ========================================================================
export function renderTurbinePumpStation(cs: CamSpace, absFrame: number, blastProgress: number): WorldOutput {
  const env = makeEnv("aha");
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  // Pump hall floor & concrete retaining wall
  ground.push(texQuad(cs, rectY(-20, 26, -24, 24, 0), C.concreteWet, ["patches", "stone"], "pump-floor", 801));
  const backW = [v(-16, 0, 14), v(22, 0, 14), v(22, 11, 14), v(-16, 11, 14)];
  ground.push(texQuad(cs, backW, C.concreteDark, ["plaster"], "pump-wall-back", 802, 2));

  // Edo River discharge basin on the far right (x = 9..24)
  ground.push(flat(cs, rectY(8.5, 24, -18, 16, 0.08), C.floodWater, "edo-river-basin"));

  // 4 Monumental Turbine Pump Units (turbineSteel + turbineAccent industrial rings)
  const pumpZs = [-5.5, -1.5, 2.5, 6.5];
  pumpZs.forEach((pz, i) => {
    // Concrete plinth + heavy steel turbine drum + orange discharge conduit
    nodes.push(
      box(cs, { x0: -2.5, x1: 2.2, y0: 0, y1: 1.0, z0: pz - 1.3, z1: pz + 1.3, color: C.concreteMid, tex: true }, `pbase-${i}`, env),
      box(cs, { x0: -1.8, x1: 2.4, y0: 1.0, y1: 4.1, z0: pz - 1.15, z1: pz + 1.15, color: C.turbineSteel }, `pbody-${i}`, env),
      box(cs, { x0: 2.4, x1: 8.8, y0: 1.7, y1: 3.3, z0: pz - 0.72, z1: pz + 0.72, color: C.turbineAccent }, `ppipe-${i}`, env),
    );
    const dome = cylinder(cs, env, v(0.2, 4.1, pz), 0.95, 4.1, 5.2, C.turbineAccent, `pdome-${i}`, { top: C.safetyYellow, seg: 14 });
    if (dome) nodes.push(dome);

    // Foaming high-pressure discharge jet blasting into Edo River
    if (blastProgress > 0.08) {
      const jetLen = 3.5 + blastProgress * 4.2 + Math.sin(absFrame * 0.45 + i) * 0.55;
      nodes.push(
        box(
          cs,
          { x0: 8.6, x1: 8.6 + jetLen, y0: 1.5, y1: 3.1, z0: pz - 0.55, z1: pz + 0.55, color: C.floodFoam, glow: true, opacity: 0.85 },
          `pjet-${i}`,
          env,
        ),
      );
    }

    // Spinning turbine rotor indicator on front face of each pump
    const rc = project(cs, v(-1.85, 2.55, pz));
    if (rc) {
      const rPx = Math.max(12, (cs.cam.f * 0.75) / rc.z);
      const ang = (absFrame * 24 + i * 35) % 360;
      nodes.push({
        d: rc.z - 0.1,
        el: (
          <g key={`rotor-${i}`} transform={`translate(${rc.x.toFixed(1)} ${rc.y.toFixed(1)}) rotate(${ang})`}>
            <circle cx={0} cy={0} r={rPx} fill={C.panel} stroke={C.safetyYellow} strokeWidth={3} />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line
                key={a}
                x1={0}
                y1={0}
                x2={Math.cos((a * Math.PI) / 180) * rPx * 0.82}
                y2={Math.sin((a * Math.PI) / 180) * rPx * 0.82}
                stroke={C.forceFlow}
                strokeWidth={3.5}
              />
            ))}
          </g>
        ),
      });
    }
  });

  // Discharge arrow overlay into Sungai Edo
  const overlay = (
    <g>
      {worldForceArrow(cs, v(3.0, 4.6, 0.5), v(13.5, 4.6, 0.5), C.forceFlow, "edo-discharge-arr", Math.min(1, 0.3 + blastProgress), 12)}
    </g>
  );

  return { nodes, ground, background: C.panelNight, overlay };
}
