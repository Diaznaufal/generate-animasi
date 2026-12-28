import React from "react";
import { interpolate } from "remotion";
import { T, mixHex } from "../theme";
import { box, cylinder, flatNode, lightFace, type Node } from "./engine";
import { depthOf, polyPts, project, v, type CamSpace, type V3 } from "./proj";
import { NIGHT_ENV, cardAffine, moodSky, texturedNode, texturedPoly } from "./specCam";

export interface CutawaySceneOptions {
  cs: CamSpace;
  absFrame: number;
  localFrame: number;
  mode: "threat" | "secret";
  shotId: string;
}

const R_IN = 21.65;
const DRUM_H = 21.65;
const SEGS = 12; // Back half (theta 0..PI -> z >= 0)

const domeIn = (theta: number, phi: number): V3 => {
  const rad = R_IN * Math.cos(phi);
  return v(Math.cos(theta) * rad, DRUM_H + R_IN * Math.sin(phi), Math.sin(theta) * rad);
};

/** Real Pantheon thickness taper: 6.0m at base down to 1.5m at oculus rim. */
const thicknessAt = (phi: number) => {
  const t = Math.max(0, Math.min(1, phi / 1.36));
  return 6.0 - 4.5 * Math.pow(t, 0.85);
};

const domeOut = (theta: number, phi: number): V3 => {
  const rOut = R_IN + thicknessAt(phi);
  const rad = rOut * Math.cos(phi);
  return v(Math.cos(theta) * rad, DRUM_H + rOut * Math.sin(phi), Math.sin(theta) * rad);
};

const floorY = (x: number, z: number) => {
  const r2 = Math.min(1, (x * x + z * z) / (R_IN * R_IN));
  return 0.08 * (1 - r2);
};

/** Renders Set B (pantheon-cutaway) in real metres for S03 (threat/rain) and S04 (graded concrete/compression ring/drainage). */
export function buildPantheonCutaway({ cs, absFrame, localFrame, mode, shotId }: CutawaySceneOptions) {
  const C = T.c;
  const env = NIGHT_ENV;
  const isThreat = mode === "threat";
  const sunDir = v(0.2, 0.9, -0.35);

  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const overlayEls: React.ReactNode[] = [];

  // 1. Mood sky (storm tension in S03, analytical blueprint twilight in S04)
  ground.push(...moodSky(cs, absFrame, isThreat ? "tension" : "aha", sunDir, `cutaway-sky-${mode}`));

  // 2. Convex circular marble floor (full disc so low shots S03b & S04d read clearly)
  const rings = [0, 5.5, 11.5, 17.0, R_IN];
  for (let rIdx = 0; rIdx < rings.length - 1; rIdx++) {
    const r0 = rings[rIdx];
    const r1 = rings[rIdx + 1];
    for (let s = 0; s < 16; s++) {
      const a0 = (s / 16) * Math.PI * 2;
      const a1 = ((s + 1) / 16) * Math.PI * 2;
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
      const base = (rIdx + s) % 2 === 0 ? mixHex(C.marbleLight, C.shadeCool, 0.35) : mixHex(C.marbleDark, C.shadeCool, 0.25);
      ground.push(texturedPoly(cs, pts, base, ["stone", "patches"], 700 + rIdx * 19 + s, `cut-fl-${rIdx}-${s}`, 0.45));
    }
  }

  // 3. Back Half Rotunda Drum & Interior 5-Tier Coffered Dome (theta = 0..PI -> z >= 0)
  for (let s = 0; s < SEGS; s++) {
    const a0 = (s / SEGS) * Math.PI;
    const a1 = ((s + 1) / SEGS) * Math.PI;
    const am = (a0 + a1) / 2;
    const x0 = Math.cos(a0) * R_IN;
    const z0 = Math.sin(a0) * R_IN;
    const x1 = Math.cos(a1) * R_IN;
    const z1 = Math.sin(a1) * R_IN;
    const nIn = v(-Math.cos(am), 0, -Math.sin(am));
    const wallFill = lightFace(mixHex(C.travertine, C.shadeCool, 0.22), nIn, env);
    const drumNode = texturedNode(
      cs,
      [v(x0, 0, z0), v(x1, 0, z1), v(x1, DRUM_H, z1), v(x0, DRUM_H, z0)],
      wallFill,
      ["plaster", "stone"],
      800 + s,
      `cut-drum-${s}`,
      0.7,
    );
    if (drumNode) nodes.push(drumNode);
  }

  // Coffered interior back dome (glow highlights 140 coffers during S04b!)
  const phiBands = [0.0, 0.26, 0.52, 0.78, 1.04, 1.28];
  const oculusPhi = 1.36;
  const cofferHighlight = !isThreat && shotId === "S04b" ? interpolate(localFrame, [305, 345], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;

  for (let b = 0; b < phiBands.length - 1; b++) {
    const p0 = phiBands[b];
    const p1 = phiBands[b + 1];
    const pm = (p0 + p1) / 2;
    const tierCol = mixHex(C.tuffStone, C.pumiceLight, b / (phiBands.length - 1));
    for (let s = 0; s < SEGS; s++) {
      const a0 = (s / SEGS) * Math.PI;
      const a1 = ((s + 1) / SEGS) * Math.PI;
      const am = (a0 + a1) / 2;
      const qPts = [domeIn(a0, p0), domeIn(a1, p0), domeIn(a1, p1), domeIn(a0, p1)];
      const nIn = v(-Math.cos(am) * Math.cos(pm), -Math.sin(pm), -Math.sin(am) * Math.cos(pm));
      const fill = lightFace(tierCol, nIn, env);
      const pNode = texturedNode(cs, qPts, fill, ["plaster", "stucco"], 850 + b * 15 + s, `cut-dome-${b}-${s}`, 0.65);
      if (pNode) nodes.push(pNode);

      const padA = (a1 - a0) * 0.16;
      const padP = (p1 - p0) * 0.16;
      const cofPts = [domeIn(a0 + padA, p0 + padP), domeIn(a1 - padA, p0 + padP), domeIn(a1 - padA, p1 - padP), domeIn(a0 + padA, p1 - padP)];
      const cofCol = cofferHighlight > 0.05 ? mixHex(C.cofferShadow, C.accent, cofferHighlight * 0.55) : mixHex(fill, C.cofferShadow, 0.5);
      const cNode = flatNode(cs, cofPts, cofCol, `cut-cof-${b}-${s}`, 1.0, 0.94);
      if (cNode) nodes.push({ ...cNode, d: (pNode?.d ?? cNode.d) - 0.18 });
    }
  }

  // 4. Exposed Sliced Cross-Section Walls along z = 0 (Left x < 0 AND Right x > 0) showing 6.0m -> 1.5m taper & 3 material strata!
  const cutSides: { side: number; theta: number; label: string }[] = [
    { side: 1, theta: 0, label: "R" },
    { side: -1, theta: Math.PI, label: "L" },
  ];
  for (const { side, theta, label } of cutSides) {
    // Lower drum cut face (0..21.65m, 6.0m thick travertine/tuff)
    const xIn = side * R_IN;
    const xOut = side * (R_IN + 6.0);
    const drumCutPts = [v(xIn, 0, 0), v(xOut, 0, 0), v(xOut, DRUM_H, 0), v(xIn, DRUM_H, 0)];
    const dcNode = texturedNode(cs, drumCutPts, C.tuffStone, ["stone", "plaster"], 900 + (side > 0 ? 1 : 2), `cut-drum-face-${label}`, 1.2);
    if (dcNode) nodes.push(dcNode);

    // Tapered dome cross-section segments (phi 0 -> 1.36) colored by real Roman aggregate strata!
    const strataPhis = [0.0, 0.22, 0.44, 0.68, 0.92, 1.14, oculusPhi];
    for (let i = 0; i < strataPhis.length - 1; i++) {
      const p0 = strataPhis[i];
      const p1 = strataPhis[i + 1];
      const pts = [domeIn(theta, p0), domeOut(theta, p0), domeOut(theta, p1), domeIn(theta, p1)];
      // Strata: 0-1 heavy travertine/tuff, 2-3 tuff + Roman brick, 4-5 lightweight pale volcanic pumice!
      const stratumColor =
        i <= 1 ? C.tuffStone : i <= 3 ? mixHex(C.romanBrick, C.tuffStone, 0.35) : C.pumiceLight;
      const stNode = texturedNode(cs, pts, stratumColor, ["stone", "plaster"], 940 + i * 7 + (side > 0 ? 1 : 2), `cut-stratum-${label}-${i}`, 1.15);
      if (stNode) nodes.push(stNode);
    }
  }

  // 5. Full 360-degree Roman Brick Compression Ring around Oculus at top (phi 1.28..1.36)
  const ringGlow = !isThreat && shotId === "S04c" ? 0.5 + 0.35 * Math.sin(absFrame * 0.28) : 0;
  for (let s = 0; s < 16; s++) {
    const a0 = (s / 16) * Math.PI * 2;
    const a1 = ((s + 1) / 16) * Math.PI * 2;
    const rPts = [domeIn(a0, 1.28), domeIn(a1, 1.28), domeIn(a1, oculusPhi), domeIn(a0, oculusPhi)];
    const rCol = ringGlow > 0 ? mixHex(C.romanBrick, C.forceLock, ringGlow * 0.65) : C.romanBrick;
    const rNode = flatNode(cs, rPts, rCol, `cut-oculus-ring-${s}`, 1.8);
    if (rNode) nodes.push(rNode);
  }

  // 6. S03 Threat Elements: Outward Hoop-Tension Arrows, Cracks, and Storm Rain!
  if (isThreat) {
    if (shotId === "S03a") {
      // Animated stress arrows pushing outward on right lower dome wall (1:1 cardAffine!)
      const stressPulse = 0.5 + 0.5 * Math.sin(absFrame * 0.35);
      const crackP = interpolate(localFrame, [90, 125], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const stressM = cardAffine(cs, v(15.2, 24.8, -0.35), v(11.4, 0, 0), v(0, -10.4, 0), 570, 520);
      if (stressM) {
        nodes.push({
          d: depthOf(cs, v(21.0, 19.6, -0.35)) - 0.8,
          el: (
            <g key="stress-overlay" transform={stressM}>
              {[155, 285, 415].map((vy, idx) => {
                const endX = 345 + 48 * stressPulse;
                return (
                  <g key={idx} opacity={0.8 + 0.2 * stressPulse}>
                    <line x1={68} y1={vy} x2={endX} y2={vy} stroke={C.forceStress} strokeWidth={28} strokeLinecap="round" />
                    <polygon points={`${endX + 42},${vy} ${endX - 18},${vy - 34} ${endX - 18},${vy + 34}`} fill={C.forceStress} />
                  </g>
                );
              })}
              {crackP > 0.05 && (
                <polyline
                  points="265,485 242,390 286,305 246,210 278,120"
                  fill="none"
                  stroke={C.accent}
                  strokeWidth={22}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={crackP}
                />
              )}
              <rect x={24} y={14} width={492} height={82} rx={18} fill={C.panelNight} stroke={C.forceStress} strokeWidth={10} />
              <text x={270} y={70} textAnchor="middle" fill={C.forceStress} fontFamily={T.font} fontWeight={900} fontSize={44}>
                TEKANAN SAMPING
              </text>
            </g>
          ),
        });
      }
    }

    if (shotId === "S03b") {
      // Rain streaks pouring through oculus onto dark marble floor + expanding floor splashes
      for (let i = 0; i < 42; i++) {
        const phase = (absFrame * 0.075 + i * 0.123) % 1;
        const rx = ((i * 2.13) % 8.4) - 4.2;
        const rz = ((i * 1.79) % 8.4) - 4.2;
        const ryTop = 18 * (1 - phase) + 1.4;
        const ryBot = Math.max(0.08, ryTop - 2.0);
        const p1 = project(cs, v(rx, ryTop, rz));
        const p2 = project(cs, v(rx + 0.18, ryBot, rz));
        if (p1 && p2) {
          overlayEls.push(
            <line key={`rain-${i}`} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={C.rainDrop} strokeWidth={3.5} strokeLinecap="round" opacity={0.82} />,
          );
        }
        if (phase > 0.78) {
          const sp = (phase - 0.78) / 0.22;
          const rRing = 0.28 + sp * 1.35;
          const ringPts = Array.from({ length: 12 }, (_, j) => {
            const a = (j / 12) * Math.PI * 2;
            return v(rx + Math.cos(a) * rRing, floorY(rx, rz) + 0.025, rz + Math.sin(a) * rRing);
          });
          const ptsStr = polyPts(cs, ringPts);
          if (ptsStr) {
            overlayEls.push(<polygon key={`spl-${i}`} points={ptsStr} fill="none" stroke={C.rainDrop} strokeWidth={3} opacity={(1 - sp) * 0.88} />);
          }
        }
      }
    }
  }

  // 7. S04 Secret Elements: Shot-Scoped 1:1 `cardAffine` Callouts, Workbench + Bowl Analogy, Compression Ring & Convex Floor!
  if (!isThreat) {
    // S04a ONLY: Dimension & material callouts mapped flat along the left sliced wall (cleanly inside frame!)
    if (shotId === "S04a") {
      const baseTagP = interpolate(localFrame, [55, 82], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const topTagP = interpolate(localFrame, [145, 175], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

      const baseTagM = cardAffine(cs, v(-24.2, 25.4, -0.45), v(11.4, 0, 0), v(0, -4.3, 0), 696, 264);
      if (baseTagM && baseTagP > 0.02) {
        nodes.push({
          d: depthOf(cs, v(-18.5, 23.2, -0.45)) - 1.2,
          el: (
            <g key="callout-6m-base" transform={baseTagM} opacity={baseTagP}>
              <rect x={0} y={0} width={696} height={264} rx={26} fill={C.panelNight} stroke={C.accent} strokeWidth={12} />
              <text x={348} y={118} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={64}>
                6 m · BATU BERAT
              </text>
              <text x={348} y={202} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={36}>
                TRAVERTIN &amp; TUFA DI DASAR
              </text>
            </g>
          ),
        });
      }

      const topTagM = cardAffine(cs, v(-20.2, 38.6, -0.45), v(11.6, 0, 0), v(0, -4.4, 0), 696, 264);
      if (topTagM && topTagP > 0.02) {
        nodes.push({
          d: depthOf(cs, v(-14.4, 36.4, -0.45)) - 1.2,
          el: (
            <g key="callout-15m-top" transform={topTagM} opacity={topTagP}>
              <rect x={0} y={0} width={696} height={264} rx={26} fill={C.panelNight} stroke={C.forceLock} strokeWidth={12} />
              <text x={348} y={118} textAnchor="middle" fill={C.forceLock} fontFamily={T.font} fontWeight={900} fontSize={60}>
                1,5 m · BATU APUNG
              </text>
              <text x={348} y={202} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={36}>
                MAKIN TIPIS &amp; RINGAN KE ATAS
              </text>
            </g>
          ),
        });
      }
    }

    // S04b: Wooden demonstration workbench (`wood` + terracotta `fabric` cloth runner) with Inverted Thin Bowl Model
    const bx = 6.5;
    const bz = -8.5;
    nodes.push(box(cs, { x0: bx - 1.15, x1: bx + 1.15, y0: 0, y1: 0.74, z0: bz - 0.72, z1: bz + 0.72, color: C.woodBench }, "bench-demo-body", env));
    const benchTop = [v(bx - 1.25, 0.76, bz - 0.8), v(bx + 1.25, 0.76, bz - 0.8), v(bx + 1.25, 0.76, bz + 0.8), v(bx - 1.25, 0.76, bz + 0.8)];
    const btNode = texturedNode(cs, benchTop, C.woodBench, ["wood", "woodV"], 980, "bench-demo-top", 1.0);
    if (btNode) nodes.push(btNode);

    const clothPts = [v(bx - 0.85, 0.77, bz - 0.82), v(bx + 0.85, 0.77, bz - 0.82), v(bx + 0.85, 0.77, bz + 0.82), v(bx - 0.85, 0.77, bz + 0.82)];
    const clNode = texturedNode(cs, clothPts, C.clothAccent, ["fabric"], 985, "bench-cloth-runner", 0.8);
    if (clNode) nodes.push(clNode);

    const bowlLevels: [number, number, number, string][] = [
      [0.78, 0.98, 0.56, C.tuffStone],
      [0.98, 1.16, 0.46, C.romanBrick],
      [1.16, 1.32, 0.34, C.pumiceLight],
      [1.32, 1.42, 0.19, C.accent],
    ];
    for (let i = 0; i < bowlLevels.length; i++) {
      const [y0, y1, rad, col] = bowlLevels[i];
      const cy = cylinder(cs, env, v(bx - 0.12, 0, bz + 0.16), rad, y0, y1, col, `bowl-ring-${i}`, { seg: 14 });
      if (cy) nodes.push(cy);
    }

    // S04b ONLY: Compact tabletop plaque & upright museum gallery easel behind bowl (100% inside safe area, clear of caption!)
    if (shotId === "S04b") {
      const cardM = cardAffine(cs, v(bx - 1.1, 2.38, bz + 0.72), v(1.92, 0, 0.42), v(0, -0.76, 0), 640, 250);
      if (cardM) {
        nodes.push({
          d: depthOf(cs, v(bx - 0.1, 2.0, bz + 0.9)) - 0.1,
          el: (
            <g key="bench-analogy-card" transform={cardM}>
              <rect x={0} y={0} width={640} height={250} rx={20} fill={C.panelNight} stroke={C.accent} strokeWidth={10} />
              <text x={320} y={78} textAnchor="middle" fill={C.accent} fontFamily={T.font} fontWeight={900} fontSize={44}>
                MANGKUK TERBALIK
              </text>
              <text x={320} y={138} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={800} fontSize={30}>
                140 CEKUNGAN PENGURANG BEBAN
              </text>
              <text x={320} y={204} textAnchor="middle" fill={C.textSecondary} fontFamily={T.font} fontWeight={600} fontSize={23}>
                Mark &amp; Hutchinson (1986) · Lancaster (2005) · Britannica
              </text>
            </g>
          ),
        });
      }
    }

    // S04c ONLY: Compression Ring Locking Arrows + crisp 1:1 Plaque cleanly below Oculus!
    if (shotId === "S04c") {
      const lockPulse = 0.72 + 0.28 * Math.sin(absFrame * 0.35);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + absFrame * 0.025;
        const pOuter = project(cs, v(Math.cos(a) * 8.2, 41.2, Math.sin(a) * 8.2));
        const pInner = project(cs, v(Math.cos(a) * 5.0, 42.4, Math.sin(a) * 5.0));
        if (pOuter && pInner) {
          overlayEls.push(
            <line
              key={`lock-arr-${i}`}
              x1={pOuter.x}
              y1={pOuter.y}
              x2={pInner.x}
              y2={pInner.y}
              stroke={C.forceLock}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={lockPulse}
            />,
          );
        }
      }
      const ringTagM = cardAffine(cs, v(-5.4, 34.4, -3.2), v(10.8, 0, 0), v(0, -3.4, 0), 648, 204);
      if (ringTagM) {
        nodes.push({
          d: depthOf(cs, v(0, 32.7, -3.2)) - 2.0,
          el: (
            <g key="ring-lock-plaque" transform={ringTagM}>
              <rect x={0} y={0} width={648} height={204} rx={24} fill={C.panelNight} stroke={C.forceLock} strokeWidth={10} />
              <text x={324} y={92} textAnchor="middle" fill={C.forceLock} fontFamily={T.font} fontWeight={900} fontSize={52}>
                CINCIN TEKAN BATA
              </text>
              <text x={324} y={154} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={32}>
                MENGUNCI DORONGAN KUBAH
              </text>
            </g>
          ),
        });
      }
    }

    // S04d ONLY: Convex marble floor water runoff ripples + right-side-up 1:1 floor label!
    if (shotId === "S04d") {
      for (let i = 0; i < 6; i++) {
        const p = ((absFrame * 0.035 + i * 0.166) % 1);
        const rad = 1.2 + p * 12.5;
        const rPts = Array.from({ length: 20 }, (_, j) => {
          const a = (j / 20) * Math.PI * 2;
          const rx = Math.cos(a) * rad;
          const rz = Math.sin(a) * rad;
          return v(rx, floorY(rx, rz) + 0.035, rz);
        });
        const ptsStr = polyPts(cs, rPts);
        if (ptsStr) {
          overlayEls.push(
            <polygon key={`runoff-${i}`} points={ptsStr} fill="none" stroke={C.rainDrop} strokeWidth={5} opacity={(1 - p) * 0.9} />,
          );
        }
      }
      const flTagM = cardAffine(cs, v(0.2, 6.2, 7.6), v(7.6, 0, -2.2), v(0, -2.9, 0), 720, 276);
      if (flTagM) {
        nodes.push({
          d: depthOf(cs, v(4.0, 4.8, 6.5)) - 1.0,
          el: (
            <g key="convex-floor-label" transform={flTagM}>
              <rect x={0} y={0} width={720} height={276} rx={28} fill={C.panelNight} stroke={C.rainDrop} strokeWidth={12} />
              <text x={360} y={118} textAnchor="middle" fill={C.rainDrop} fontFamily={T.font} fontWeight={900} fontSize={54}>
                LANTAI CEMBUNG
              </text>
              <text x={360} y={196} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={700} fontSize={38}>
                AIR HUJAN → DRAINASE TEPI
              </text>
            </g>
          ),
        });
      }
    }
  }

  // Painter sort far -> near
  nodes.sort((a, b) => b.d - a.d);

  return {
    ground,
    nodes,
    overlay: <g pointerEvents="none">{overlayEls}</g>,
    background: isThreat ? C.nightSkyTop : C.panelNight,
  };
}
