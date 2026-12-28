import React from "react";
import { Easing, interpolate } from "remotion";
import { T, mixHex } from "../theme";
import { box, cylinder, daySky, feetShadow, flat, flatNode, lightFace, strokeAt, type Env, type Node } from "./engine";
import { figure } from "./person";
import { H, W, depthOf, faceTurn, project, v, type CamSpace, type Facing, type V3 } from "./proj";
import { DAY_ENV, GOLD_ENV, cardAffine, moodSky, texturedNode, texturedPoly } from "./specCam";

export interface RotundaSceneOptions {
  cs: CamSpace;
  absFrame: number;
  localFrame: number;
  mode: "hook" | "map-scale" | "gold-legacy";
  shotId: string;
}

const R = 21.65; // Real Pantheon radius (43.3m diameter)
const DRUM_H = 21.65;
const SEGS = 16;

const domePt = (theta: number, phi: number): V3 => {
  // phi = 0 at drum rim (y = DRUM_H), phi = PI/2 at apex (y = 43.3)
  const rad = R * Math.cos(phi);
  return v(Math.cos(theta) * rad, DRUM_H + R * Math.sin(phi), Math.sin(theta) * rad);
};

const floorY = (x: number, z: number) => {
  const r2 = Math.min(1, (x * x + z * z) / (R * R));
  return 0.08 * (1 - r2); // Subtle Roman convex floor profile
};

/** Renders Set A (pantheon-rotunda) in real metres for S01, S02, and S05. */
export function buildPantheonRotunda({ cs, absFrame, localFrame, mode, shotId }: RotundaSceneOptions) {
  const C = T.c;
  const isGold = mode === "gold-legacy";
  const env: Env = isGold ? GOLD_ENV : DAY_ENV;
  const sunDir = isGold ? v(-0.45, 0.55, 0.7) : v(0.28, 0.9, 0.34);

  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  // 1. Real sky (daySky for day scenes, warm dusk sky for S05)
  if (isGold) {
    ground.push(...moodSky(cs, absFrame, "gold", sunDir, "rotunda-gold-sky"));
  } else {
    ground.push(...daySky(cs, absFrame, sunDir, "rotunda-day-sky"));
  }

  // 2. Exterior Roman plaza & cypress silhouettes visible through portico doorway (z < -22)
  const plazaPts = [v(-26, -0.05, -42), v(26, -0.05, -42), v(26, -0.05, -21), v(-26, -0.05, -21)];
  ground.push(texturedPoly(cs, plazaPts, mixHex(C.marbleLight, C.tuffStone, 0.35), ["stone", "patches"], 19, "plaza-ext", 0.5));

  // Distant Roman cypress trees outside the portico (leaf texture)
  const trees: [number, number, number][] = [
    [-12, -34, 9.5],
    [-8.5, -37, 11.2],
    [9.2, -36, 10.4],
    [13.4, -33, 8.8],
  ];
  for (let i = 0; i < trees.length; i++) {
    const [tx, tz, th] = trees[i];
    const base = project(cs, v(tx, 0, tz));
    const top = project(cs, v(tx, th, tz));
    if (base && top) {
      const hPx = Math.abs(base.y - top.y);
      const wPx = hPx * 0.24;
      const d = depthOf(cs, v(tx, th * 0.5, tz));
      const treeFill = isGold ? mixHex(C.romanFoliage, C.accentSecondary, 0.35) : C.romanFoliage;
      nodes.push({
        d,
        el: (
          <g key={`cypress-${i}`}>
            <ellipse
              cx={base.x}
              cy={base.y - hPx * 0.52}
              rx={Math.max(4, wPx)}
              ry={Math.max(10, hPx * 0.48)}
              fill={treeFill}
              stroke={T.outline}
              strokeWidth={strokeAt(cs, d) * 0.7}
            />
            <line x1={base.x} y1={base.y} x2={base.x} y2={base.y - hPx * 0.2} stroke={T.outline} strokeWidth={strokeAt(cs, d) * 1.1} />
          </g>
        ),
      });
    }
  }

  // Portico columns flanking the south entrance (z = -24.5 and -28.5)
  const colPositions: [number, number][] = [
    [-6.2, -24.5],
    [-2.8, -28.5],
    [2.8, -28.5],
    [6.2, -24.5],
  ];
  for (let i = 0; i < colPositions.length; i++) {
    const [cx, cz] = colPositions[i];
    const col = cylinder(cs, env, v(cx, 0, cz), 0.72, 0, 12.5, C.travertine, `portico-col-${i}`, { seg: 12 });
    if (col) nodes.push(col);
  }

  // 3. Convex circular marble rotunda floor (radial sectors + geometric Roman inlay pattern, textured via texTf)
  const floorRings = [0, 5.5, 11.5, 17.0, R];
  for (let rIdx = 0; rIdx < floorRings.length - 1; rIdx++) {
    const r0 = floorRings[rIdx];
    const r1 = floorRings[rIdx + 1];
    for (let s = 0; s < SEGS; s++) {
      const a0 = (s / SEGS) * Math.PI * 2;
      const a1 = ((s + 1) / SEGS) * Math.PI * 2;
      const pts =
        r0 === 0
          ? [
              v(0, floorY(0, 0), 0),
              v(Math.cos(a0) * r1, floorY(Math.cos(a0) * r1, Math.sin(a0) * r1), Math.sin(a0) * r1),
              v(Math.cos(a1) * r1, floorY(Math.cos(a1) * r1, Math.sin(a1) * r1), Math.sin(a1) * r1),
            ]
          : [
              v(Math.cos(a0) * r0, floorY(Math.cos(a0) * r0, Math.sin(a0) * r0), Math.sin(a0) * r0),
              v(Math.cos(a0) * r1, floorY(Math.cos(a0) * r1, Math.sin(a0) * r1), Math.sin(a0) * r1),
              v(Math.cos(a1) * r1, floorY(Math.cos(a1) * r1, Math.sin(a1) * r1), Math.sin(a1) * r1),
              v(Math.cos(a1) * r0, floorY(Math.cos(a1) * r0, Math.sin(a1) * r0), Math.sin(a1) * r0),
            ];
      const checker = (rIdx + s) % 2 === 0;
      const baseCol = checker ? C.marbleLight : mixHex(C.marbleOchre, C.marbleLight, 0.38);
      const col = isGold ? mixHex(baseCol, C.sunLight, 0.22) : baseCol;
      ground.push(texturedPoly(cs, pts, col, ["stone", "patches"], 40 + rIdx * 17 + s, `fl-${rIdx}-${s}`, 0.45));
    }
  }

  // Sunlit bright oval pool on the marble floor cast from the oculus
  const sunPoolCenter = isGold ? v(4.2, 0.08, 4.8) : v(2.6, 0.08, 2.2);
  const sunPoolPts = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const x = sunPoolCenter.x + Math.cos(a) * 4.2;
    const z = sunPoolCenter.z + Math.sin(a) * 3.8;
    return v(x, floorY(x, z) + 0.015, z);
  });
  ground.push(flat(cs, sunPoolPts, isGold ? C.accent : C.sunLight, "oculus-floor-pool", 0, isGold ? 0.34 : 0.28));

  // 4. Cylindrical rotunda drum (16 segments, y = 0..21.65m) with open south portico doorway
  for (let s = 0; s < SEGS; s++) {
    const a0 = (s / SEGS) * Math.PI * 2;
    const a1 = ((s + 1) / SEGS) * Math.PI * 2;
    const midA = (a0 + a1) / 2;
    // South portico opening centered around -PI/2 (z = -R)
    const isDoorSeg = Math.sin(midA) < -0.92;
    const x0 = Math.cos(a0) * R;
    const z0 = Math.sin(a0) * R;
    const x1 = Math.cos(a1) * R;
    const z1 = Math.sin(a1) * R;
    const inwardN = v(-Math.cos(midA), 0, -Math.sin(midA));

    // Lower drum wall (skipped on doorway segment so exterior portico + cypress + sky show through!)
    if (!isDoorSeg) {
      const lowerPts = [v(x0, 0, z0), v(x1, 0, z1), v(x1, 10.8, z1), v(x0, 10.8, z0)];
      const lowerFill = lightFace(C.travertine, inwardN, env);
      const nLower = texturedNode(cs, lowerPts, lowerFill, ["plaster", "stone"], 100 + s, `drum-lo-${s}`, 0.75);
      if (nLower) nodes.push(nLower);

      // Architectural recessed niche pilaster inset on alternating segments
      if (s % 2 === 0) {
        const inset = 0.25;
        const insetX0 = Math.cos(a0 + 0.08) * (R - inset);
        const insetZ0 = Math.sin(a0 + 0.08) * (R - inset);
        const insetX1 = Math.cos(a1 - 0.08) * (R - inset);
        const insetZ1 = Math.sin(a1 - 0.08) * (R - inset);
        const nichePts = [v(insetX0, 1.2, insetZ0), v(insetX1, 1.2, insetZ1), v(insetX1, 8.6, insetZ1), v(insetX0, 8.6, insetZ0)];
        const nicheNode = flatNode(cs, nichePts, mixHex(lowerFill, C.cofferShadow, 0.35), `niche-${s}`, 1.2, 0.85);
        if (nicheNode) nodes.push({ ...nicheNode, d: (nLower?.d ?? nicheNode.d) - 0.14 });
      }
    }

    // Cornice band (y = 10.8..12.0)
    const cornicePts = [v(x0, 10.8, z0), v(x1, 10.8, z1), v(x1, 12.0, z1), v(x0, 12.0, z0)];
    const cNode = flatNode(cs, cornicePts, lightFace(C.marbleOchre, inwardN, env), `cornice-${s}`, 1.4);
    if (cNode) nodes.push(cNode);

    // Upper attic drum (y = 12.0..21.65)
    const upperPts = [v(x0, 12.0, z0), v(x1, 12.0, z1), v(x1, DRUM_H, z1), v(x0, DRUM_H, z0)];
    const upperFill = lightFace(mixHex(C.travertine, C.tuffStone, 0.22), inwardN, env);
    const nUpper = texturedNode(cs, upperPts, upperFill, ["plaster", "stucco"], 200 + s, `drum-hi-${s}`, 0.75);
    if (nUpper) nodes.push(nUpper);
  }

  // 5. Hemispherical Coffered Dome (5 stepped rings up to oculus opening at phi = 1.36 rad -> R_oculus ~ 4.45m)
  const phiBands = [0.0, 0.26, 0.52, 0.78, 1.04, 1.28];
  const oculusPhi = 1.36;
  for (let b = 0; b < phiBands.length - 1; b++) {
    const p0 = phiBands[b];
    const p1 = phiBands[b + 1];
    const pm = (p0 + p1) / 2;
    // Material visually lightens slightly toward the pumice crown
    const bandColor = mixHex(C.tuffStone, C.pumiceLight, b / (phiBands.length - 1));
    for (let s = 0; s < SEGS; s++) {
      const a0 = (s / SEGS) * Math.PI * 2;
      const a1 = ((s + 1) / SEGS) * Math.PI * 2;
      const am = (a0 + a1) / 2;
      const qPts = [domePt(a0, p0), domePt(a1, p0), domePt(a1, p1), domePt(a0, p1)];
      const nIn = v(-Math.cos(am) * Math.cos(pm), -Math.sin(pm), -Math.sin(am) * Math.cos(pm));
      const fill = lightFace(bandColor, nIn, env);
      const panelNode = texturedNode(cs, qPts, fill, ["plaster", "stone"], 300 + b * 20 + s, `dome-${b}-${s}`, 0.65);
      if (panelNode) nodes.push(panelNode);

      // Recessed square coffer inset (5 tiers across dome ceiling)
      const padA = (a1 - a0) * 0.16;
      const padP = (p1 - p0) * 0.16;
      const cofPts = [domePt(a0 + padA, p0 + padP), domePt(a1 - padA, p0 + padP), domePt(a1 - padA, p1 - padP), domePt(a0 + padA, p1 - padP)];
      const cofNode = flatNode(cs, cofPts, mixHex(fill, C.cofferShadow, 0.48), `cof-${b}-${s}`, 1.0, 0.94);
      if (cofNode) nodes.push({ ...cofNode, d: (panelNode?.d ?? cofNode.d) - 0.18 });
    }
  }

  // Smooth upper crown band + Roman brick compression ring around open oculus
  for (let s = 0; s < SEGS; s++) {
    const a0 = (s / SEGS) * Math.PI * 2;
    const a1 = ((s + 1) / SEGS) * Math.PI * 2;
    const crownPts = [domePt(a0, 1.28), domePt(a1, 1.28), domePt(a1, oculusPhi), domePt(a0, oculusPhi)];
    const cFill = mixHex(C.romanBrick, C.accent, isGold ? 0.35 : 0.15);
    const crownNode = flatNode(cs, crownPts, cFill, `oculus-ring-${s}`, 1.8);
    if (crownNode) nodes.push(crownNode);
  }

  // 6. Museum Wooden Benches (`wood` texture) & Terracotta Fabric Drapes (`fabric` texture)
  const benchXs = [-13.5, 13.5];
  for (let i = 0; i < benchXs.length; i++) {
    const bx = benchXs[i];
    const seatPts = [v(bx - 0.5, 0.45, -7.3), v(bx + 0.5, 0.45, -7.3), v(bx + 0.5, 0.45, -4.7), v(bx - 0.5, 0.45, -4.7)];
    const seatNode = texturedNode(cs, seatPts, C.woodBench, ["wood", "woodV"], 500 + i, `bench-top-${i}`, 0.9);
    if (seatNode) nodes.push(seatNode);
    nodes.push(box(cs, { x0: bx - 0.42, x1: bx + 0.42, y0: 0, y1: 0.44, z0: -7.1, z1: -6.7, color: C.woodBench }, `bench-l1-${i}`, env));
    nodes.push(box(cs, { x0: bx - 0.42, x1: bx + 0.42, y0: 0, y1: 0.44, z0: -5.3, z1: -4.9, color: C.woodBench }, `bench-l2-${i}`, env));
  }

  const drapeXs = [-6.5, 6.5];
  for (let i = 0; i < drapeXs.length; i++) {
    const dx = drapeXs[i];
    const drapePts = [v(dx - 1.4, 0.05, -18.5), v(dx + 1.4, 0.05, -18.5), v(dx + 1.4, 1.05, -18.5), v(dx - 1.4, 1.05, -18.5)];
    const dNode = texturedNode(cs, drapePts, C.clothAccent, ["fabric"], 540 + i, `drape-${i}`, 0.9);
    if (dNode) nodes.push(dNode);
    const postL = cylinder(cs, env, v(dx - 1.4, 0, -18.5), 0.09, 0, 1.15, C.accent, `post-l-${i}`, { seg: 8 });
    const postR = cylinder(cs, env, v(dx + 1.4, 0, -18.5), 0.09, 0, 1.15, C.accent, `post-r-${i}`, { seg: 8 });
    if (postL) nodes.push(postL);
    if (postR) nodes.push(postR);
  }

  // 7. Two Present-Day Modern Visitors (`Person` rig via `figure()`, front + back views & smooth `faceTurn`)
  const visAPos = v(0.8, floorY(0.8, -2.2), -2.2);
  const visAFace: Facing = { x: 0.15, z: 0.98 }; // Facing toward center & oculus (back view in S01a, front/side in S01b & S02b)
  const breath = Math.sin(absFrame * 0.08) * 3;
  ground.push(feetShadow(cs, env, visAPos, "shadow-vis-a", 1.3));
  const visA = figure(
    cs,
    visAPos,
    visAFace,
    {
      kind: "kamu",
      tilt: -14,
      bob: breath,
      handR: { x: 96, y: -415 },
      fingerR: mode === "hook" ? 0.8 : 0.3,
    },
    "visitor-a",
  );
  if (visA) nodes.push(visA);

  // Visitor B smoothly turns using faceTurn over 18 frames during S02b and S05a
  const turnStart = mode === "gold-legacy" ? 1310 : 370;
  const turnP = (f: number) =>
    interpolate(f, [turnStart, turnStart + 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.33, 0, 0.67, 1),
    });
  const visBFaceFrom: Facing = { x: 0.85, z: 0.52 };
  const visBFaceTo: Facing = { x: -0.35, z: -0.94 };
  const visBFace = faceTurn(visBFaceFrom, visBFaceTo, turnP(absFrame));
  const visBFacePrev = faceTurn(visBFaceFrom, visBFaceTo, turnP(absFrame - 1));
  const visBPos = v(-3.4, floorY(-3.4, 3.5), 3.5);
  ground.push(feetShadow(cs, env, visBPos, "shadow-vis-b", 1.3));
  const visB = figure(
    cs,
    visBPos,
    visBFace,
    {
      kind: "crowd",
      shirt: C.accentSecondary,
      tilt: -10,
      bob: Math.sin(absFrame * 0.08 + 1.5) * 2.5,
    },
    "visitor-b",
    undefined,
    1,
    absFrame > turnStart ? visBFacePrev : undefined,
  );
  if (visB) nodes.push(visB);

  // 8. Scene-Specific In-World Props (ALL text mapped flat to 3D surfaces with 1:1 `cardAffine`, ZERO texture on text/cards!)
  if (mode === "hook" && shotId === "S01a") {
    // Wall plaque "TANPA BESI TULANGAN" cleanly centered below oculus and above captions
    const plaquePop = interpolate(localFrame, [42, 58], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
    if (plaquePop > 0.02) {
      const m = cardAffine(cs, v(-4.6, 20.6, 12.2), v(9.2, 0, 0), v(0, -3.1, 0), 600, 200);
      if (m) {
        nodes.push({
          d: depthOf(cs, v(0, 19.0, 12.2)) - 1.5,
          el: (
            <g key="plaque-no-rebar" transform={m} opacity={plaquePop}>
              <rect x={0} y={0} width={600} height={200} rx={22} fill={C.panel} stroke={C.accent} strokeWidth={8} />
              {/* Crossed-out steel rebar icon */}
              <g transform="translate(84 100)">
                <line x1={-16} y1={-46} x2={-16} y2={46} stroke={C.textSecondary} strokeWidth={10} strokeLinecap="round" />
                <line x1={14} y1={-46} x2={14} y2={46} stroke={C.textSecondary} strokeWidth={10} strokeLinecap="round" />
                <circle r={54} fill="none" stroke={C.forceStress} strokeWidth={10} />
                <line x1={-38} y1={-38} x2={38} y2={38} stroke={C.forceStress} strokeWidth={10} />
              </g>
              <text x={358} y={92} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={46}>
                TANPA BESI
              </text>
              <text x={358} y={146} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={32}>
                TULANGAN · ROMA
              </text>
            </g>
          ),
        });
      }
    }
  }

  if (mode === "map-scale") {
    // Marble display table near portico (x = -2.2, z = -14.5, y = 0.78m)
    nodes.push(box(cs, { x0: -3.3, x1: -1.1, y0: 0, y1: 0.76, z0: -15.2, z1: -13.8, color: C.travertine, tex: true }, "map-table-base", env));
    const topPts = [v(-3.4, 0.78, -15.25), v(-1.0, 0.78, -15.25), v(-1.0, 0.78, -13.75), v(-3.4, 0.78, -13.75)];
    const topNode = texturedNode(cs, topPts, C.marbleLight, ["stone"], 610, "map-table-top", 1.1);
    if (topNode) nodes.push(topNode);

    // Map of Italy + pulsing Rome pin + 126 M plaque compactly framed inside safe area on tabletop
    const mapM = cardAffine(cs, v(-3.24, 0.795, -13.9), v(1.82, 0, 0), v(0, 0, -1.24), 620, 420);
    if (mapM) {
      const pinPulse = 14 + 7 * Math.sin(absFrame * 0.24);
      const yearPop = interpolate(localFrame, [70, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      nodes.push({
        d: depthOf(cs, v(-2.3, 0.8, -14.5)) - 0.25,
        el: (
          <g key="italy-map-surface" transform={mapM}>
            <rect x={0} y={0} width={620} height={420} rx={20} fill={C.panel} stroke={C.accent} strokeWidth={10} />
            {/* Stylized Italian peninsula silhouette */}
            <path
              d="M72 52 L172 44 L212 108 L268 190 L328 265 L364 296 L322 338 L278 304 L240 246 L184 172 L112 118 Z"
              fill={C.marbleOchre}
              stroke={C.text}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Sicily */}
            <path d="M258 342 L314 334 L298 378 L250 368 Z" fill={C.marbleOchre} stroke={C.text} strokeWidth={6} />
            {/* Pulsing pin at Rome */}
            <circle cx={216} cy={204} r={pinPulse * 1.9} fill="none" stroke={C.accent} strokeWidth={7} opacity={0.7} />
            <circle cx={216} cy={204} r={16} fill={C.accent} stroke={C.panel} strokeWidth={5} />
            {/* Labels mapped flat & right-side-up cleanly inside safe frame */}
            <text x={456} y={126} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={40}>
              KOTA ROMA
            </text>
            <text x={456} y={176} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={32}>
              ITALIA
            </text>
            <g opacity={yearPop}>
              <rect x={360} y={210} width={192} height={80} rx={14} fill={C.accent} />
              <text x={456} y={266} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontWeight={900} fontSize={48}>
                126 M
              </text>
            </g>
          </g>
        ),
      });
    }

    // Wall-mounted scale ruler "43,3 m" in Shot S02b cleanly inside safe zone above the visitors (zero near-plane clipping!)
    if (shotId === "S02b") {
      const rulerP = interpolate(localFrame, [190, 218], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const rulerM = cardAffine(cs, v(-6.6, 13.8, 12.0), v(15.0, 0, -2.5), v(0, -2.5, 0), 900, 150);
      if (rulerM && rulerP > 0.02) {
        nodes.push({
          d: depthOf(cs, v(0.9, 12.5, 10.75)) - 2.0,
          el: (
            <g key="floor-ruler-43m" transform={rulerM} opacity={rulerP}>
              <line x1={20} y1={75} x2={20 + 860 * rulerP} y2={75} stroke={C.accent} strokeWidth={18} strokeLinecap="round" />
              <line x1={20} y1={24} x2={20} y2={126} stroke={C.accent} strokeWidth={14} />
              <line x1={20 + 860 * rulerP} y1={24} x2={20 + 860 * rulerP} y2={126} stroke={C.accent} strokeWidth={14} />
              <rect x={300} y={14} width={300} height={122} rx={22} fill={C.panel} stroke={C.accent} strokeWidth={10} />
              <text x={450} y={96} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={66}>
                43,3 m
              </text>
            </g>
          ),
        });
      }

      // Oculus span banner "~8,9 m" clearly inside rotunda in front of dome (zero clipping behind dome!)
      const oculusP = interpolate(localFrame, [235, 258], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const oculusM = cardAffine(cs, v(-4.2, 26.8, 3.0), v(9.6, 0, 0), v(0, -3.2, 0), 600, 200);
      if (oculusM && oculusP > 0.02) {
        nodes.push({
          d: depthOf(cs, v(0.6, 25.2, 3.0)) - 4.0,
          el: (
            <g key="oculus-span-9m" transform={oculusM} opacity={oculusP}>
              <rect x={0} y={0} width={600} height={200} rx={24} fill={C.panel} stroke={C.accent} strokeWidth={10} />
              <text x={300} y={94} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={54}>
                OCULUS ~8,9 m
              </text>
              <text x={300} y={152} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={32}>
                LUBANG TERBUKA KE LANGIT
              </text>
            </g>
          ),
        });
      }
    }
  }

  if (mode === "gold-legacy") {
    // Heritage wall plaque "~1.900 TAHUN" & "WARISAN DUNIA UNESCO · 1980" mapped 1:1 on NW wall via cardAffine
    const plPop = interpolate(localFrame, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const unescoPop = interpolate(localFrame, [120, 148], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const plM = cardAffine(cs, v(-8.4, 5.8, 12.6), v(6.6, 0, 1.3), v(0, -3.3, 0), 660, 330);
    if (plM && plPop > 0.02) {
      nodes.push({
        d: depthOf(cs, v(-5.1, 4.15, 13.25)) - 1.5,
        el: (
          <g key="heritage-plaque-unesco" transform={plM} opacity={plPop}>
            <rect x={0} y={0} width={660} height={330} rx={24} fill={C.panel} stroke={C.accent} strokeWidth={10} />
            <text x={330} y={108} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={68}>
              ~1.900 TAHUN
            </text>
            <text x={330} y={176} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={32}>
              KUBAH BETON TANPA BESI TERBESAR
            </text>
            <g opacity={unescoPop}>
              <rect x={54} y={214} width={552} height={82} rx={16} fill={C.accent} />
              <text x={330} y={268} textAnchor="middle" fill={C.panel} fontFamily={T.font} fontWeight={900} fontSize={34}>
                WARISAN DUNIA UNESCO · 1980
              </text>
            </g>
          </g>
        ),
      });
    }
  }

  // 9. Volumetric Oculus Sunbeam Shaft (feathered top below oculus rim so blue sky inside oculus stays 100% clean!)
  const beamTopL = project(cs, v(-3.6, 39.2, 0));
  const beamTopR = project(cs, v(3.6, 39.2, 0));
  const beamBotL = project(cs, v(sunPoolCenter.x - 4.5, 0.2, sunPoolCenter.z));
  const beamBotR = project(cs, v(sunPoolCenter.x + 4.5, 0.2, sunPoolCenter.z));
  const beamOverlay: React.ReactNode[] = [];
  if (beamTopL && beamTopR && beamBotL && beamBotR) {
    beamOverlay.push(
      <polygon
        key="oculus-sunbeam-cone"
        points={`${beamTopL.x.toFixed(1)},${beamTopL.y.toFixed(1)} ${beamTopR.x.toFixed(1)},${beamTopR.y.toFixed(1)} ${beamBotR.x.toFixed(1)},${beamBotR.y.toFixed(1)} ${beamBotL.x.toFixed(1)},${beamBotL.y.toFixed(1)}`}
        fill="url(#pantheon-beam-grad)"
        opacity={isGold ? 0.34 : 0.24}
      />,
    );
  }
  // Floating dust motes inside the sunbeam
  for (let i = 0; i < 14; i++) {
    const t = ((absFrame * 0.004 + i * 0.071) % 1);
    const mx = sunPoolCenter.x * t + Math.sin(absFrame * 0.05 + i * 2.1) * 2.4;
    const my = 34 * (1 - t) + 1.8;
    const mz = sunPoolCenter.z * t + Math.cos(absFrame * 0.04 + i * 1.7) * 2.2;
    const mp = project(cs, v(mx, my, mz));
    if (mp && mp.x > 0 && mp.x < W && mp.y > 0 && mp.y < H) {
      beamOverlay.push(
        <circle
          key={`mote-${i}`}
          cx={mp.x}
          cy={mp.y}
          r={Math.max(2, (cs.cam.f * 0.06) / mp.z)}
          fill={isGold ? C.accent : C.sunLight}
          opacity={0.45 + 0.35 * Math.sin(absFrame * 0.1 + i)}
        />,
      );
    }
  }

  // Painter sort far -> near
  nodes.sort((a, b) => b.d - a.d);

  const defs = (
    <linearGradient id="pantheon-beam-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={isGold ? C.accent : C.sunLight} stopOpacity={0} />
      <stop offset="0.14" stopColor={isGold ? C.accent : C.sunLight} stopOpacity={0.8} />
      <stop offset="1" stopColor={isGold ? C.accent : C.sunLight} stopOpacity={0.04} />
    </linearGradient>
  );

  return {
    ground,
    nodes,
    overlay: <g pointerEvents="none">{beamOverlay}</g>,
    defs,
    background: isGold ? C.accentSecondary : C.skyTop,
  };
}
