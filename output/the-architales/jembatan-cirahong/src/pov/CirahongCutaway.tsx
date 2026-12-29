import React from "react";
import { T, mixHex } from "../theme";
import { beam3D, flatTextured, pushShelfAnalogyTable, pushTrain } from "./CirahongProps";
import { buildBridgeAndValley } from "./CirahongValley";
import { type Env, type Node } from "./engine";
import { depthOf, norm, project, v, type CamSpace } from "./proj";

const C = T.c;

export interface CutawayOptions {
  cs: CamSpace;
  absFrame: number;
  mode: "tension" | "aha";
  trainZ: number;
  diesel?: boolean;
  showGhostSecondBridge?: boolean;
  ghostCrossPop?: number;
  stressAmp?: number;
  flowProgress?: number;
  showShelfTable?: boolean;
  showArch?: boolean;
  archProgress?: number;
  zRange?: [number, number];
}

/** Set B renderer: dark cliff threat test (S03) & analytical truss/4-pier/shelf/1954-arch breakdown (S04). */
export function renderCirahongCutaway(opts: CutawayOptions): {
  nodes: Node[];
  ground: React.ReactNode[];
  background: string;
  defs: React.ReactNode;
} {
  const {
    cs,
    absFrame,
    mode,
    trainZ,
    diesel = false,
    showGhostSecondBridge = false,
    ghostCrossPop = 0,
    stressAmp = 0,
    flowProgress = 0,
    showShelfTable = false,
    showArch = false,
    archProgress = 0,
    zRange = [-100, 100],
  } = opts;

  const isAha = mode === "aha";
  const env: Env = {
    mode: "sun",
    light: norm(v(-0.4, 0.85, -0.35)),
    warm: isAha ? C.forceFlow : C.nightSkyLow,
    fog: {
      near: 60,
      span: 140,
      max: 0.5,
      color: isAha ? C.nightSkyTop : C.panelNight,
    },
  };

  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  ground.push(
    <rect
      key="cutaway-sky"
      x={-200}
      y={-200}
      width={1480}
      height={2320}
      fill={isAha ? "url(#cirahong-aha-sky)" : "url(#cirahong-tension-sky)"}
    />,
  );

  // Valley mist bands in tension mode
  if (!isAha) {
    for (let m = 0; m < 3; m++) {
      const mx = ((absFrame * (0.4 + m * 0.25) + m * 290) % 1300) - 200;
      ground.push(
        <ellipse
          key={`valley-mist-${m}`}
          cx={mx}
          cy={1240 + m * 120}
          rx={380}
          ry={55}
          fill={C.nightSkyLow}
          opacity={0.18}
        />,
      );
    }
  }

  buildBridgeAndValley(nodes, ground, cs, env, absFrame, {
    showArch,
    archProgress,
    stressAmp,
    flowProgress,
    zRange,
    darkValley: true,
  });

  // Ghost second bridge silhouette crossed out in red (S03a: "terlalu curam untuk dua jembatan terpisah")
  if (showGhostSecondBridge) {
    const gx = -12.5;
    for (let z = -64; z < 40; z += 16) {
      const top = beam3D(cs, v(gx, 4.5, z), v(gx, 4.5, z + 16), 0.35, C.forceStress, `ghost-top-${z}`, true);
      const bot = beam3D(cs, v(gx, 0.5, z), v(gx, 0.5, z + 16), 0.35, C.forceStress, `ghost-bot-${z}`, true);
      const diag = beam3D(cs, v(gx, 0.5, z), v(gx, 4.5, z + 16), 0.25, C.forceStress, `ghost-d-${z}`, true);
      [top, bot, diag].forEach((n) => n && nodes.push(n));
    }
    if (ghostCrossPop > 0.05) {
      const cp = project(cs, v(gx, 6.2, 6));
      if (cp) {
        const s = 76 * ghostCrossPop;
        nodes.push({
          d: depthOf(cs, v(gx, 6.2, 6)) - 6,
          el: (
            <g key="ghost-red-x" opacity={ghostCrossPop}>
              <line x1={cp.x - s} y1={cp.y - s} x2={cp.x + s} y2={cp.y + s} stroke={T.outline} strokeWidth={24} strokeLinecap="round" />
              <line x1={cp.x + s} y1={cp.y - s} x2={cp.x - s} y2={cp.y + s} stroke={T.outline} strokeWidth={24} strokeLinecap="round" />
              <line x1={cp.x - s} y1={cp.y - s} x2={cp.x + s} y2={cp.y + s} stroke={C.forceStress} strokeWidth={14} strokeLinecap="round" />
              <line x1={cp.x + s} y1={cp.y - s} x2={cp.x - s} y2={cp.y + s} stroke={C.forceStress} strokeWidth={14} strokeLinecap="round" />
            </g>
          ),
        });
      }
    }
  }

  // Stress force arrows pressing down onto rail deck during S03b
  if (stressAmp > 0.05) {
    for (const az of [-6, 2, 10]) {
      const bob = Math.sin(absFrame * 0.55 + az) * 0.4;
      const pTop = project(cs, v(0, 12.2 + bob, az));
      const pTip = project(cs, v(0, 8.2 + bob, az));
      if (pTop && pTip) {
        nodes.push({
          d: depthOf(cs, v(0, 10, az)) - 3,
          el: (
            <g key={`stress-arrow-${az}`}>
              <line x1={pTop.x} y1={pTop.y} x2={pTip.x} y2={pTip.y} stroke={T.outline} strokeWidth={14} strokeLinecap="round" />
              <line x1={pTop.x} y1={pTop.y} x2={pTip.x} y2={pTip.y} stroke={C.forceStress} strokeWidth={8} strokeLinecap="round" />
              <polygon
                points={`${pTip.x},${pTip.y + 12} ${pTip.x - 14},${pTip.y - 12} ${pTip.x + 14},${pTip.y - 12}`}
                fill={C.forceStress}
                stroke={T.outline}
                strokeWidth={3}
              />
            </g>
          ),
        });
      }
    }
  }

  // Cliff observation deck & cross-braced shelf analogy table (S04b)
  // Put platform surface in ground layer so table top and cloth always render cleanly above it
  if (showShelfTable) {
    const platQuad = [v(-15.5, -0.02, -21.5), v(-9.5, -0.02, -21.5), v(-9.5, -0.02, -15.5), v(-15.5, -0.02, -15.5)];
    ground.push(flatTextured(cs, platQuad, C.stonePierDark, ["stone", "patches"], 81, "shelf-cliff-platform", 1.5));
    pushShelfAnalogyTable(nodes, cs, env, absFrame, flowProgress);
  }

  // Flowing analytical force pulses down the 4 piers in S04a
  if (flowProgress > 0.15) {
    for (const pz of [-24, 24]) {
      const tDrop = (absFrame * 0.035 + (pz > 0 ? 0.5 : 0)) % 1;
      const py = -2 - tDrop * 40;
      const pp = project(cs, v(-2.6, py, pz));
      if (pp) {
        nodes.push({
          d: depthOf(cs, v(-2.6, py, pz)) - 2,
          el: (
            <g key={`flow-orb-${pz}`}>
              <circle cx={pp.x} cy={pp.y} r={18} fill={C.forceFlow} opacity={0.35} />
              <circle cx={pp.x} cy={pp.y} r={9} fill={C.accent} stroke={T.outline} strokeWidth={2.5} />
            </g>
          ),
        });
      }
    }
  }

  // Railway train running across upper deck
  pushTrain(nodes, cs, env, trainZ, absFrame, diesel, !isAha || diesel);

  const defs = (
    <>
      <linearGradient id="cirahong-tension-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={C.panelNight} />
        <stop offset="0.58" stopColor={C.nightSkyTop} />
        <stop offset="1" stopColor={C.nightSkyLow} />
      </linearGradient>
      <linearGradient id="cirahong-aha-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mixHex(C.nightSkyTop, C.panelNight, 0.25)} />
        <stop offset="0.6" stopColor={C.nightSkyTop} />
        <stop offset="1" stopColor={mixHex(C.forceFlow, C.nightSkyTop, 0.65)} />
      </linearGradient>
    </>
  );

  return {
    nodes,
    ground,
    background: isAha ? "url(#cirahong-aha-sky)" : "url(#cirahong-tension-sky)",
    defs,
  };
}
