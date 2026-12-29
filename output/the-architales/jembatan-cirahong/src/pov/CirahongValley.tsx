import React from "react";
import { T, mixHex } from "../theme";
import {
  beam3D,
  flat,
  flatTextured,
  pushMapTable,
  pushMotorbike,
  pushPortalSigns,
  pushTrain,
  texturedPoly,
} from "./CirahongProps";
import { box, daySky, feetShadow, lightFace, strokeAt, type Env, type Node } from "./engine";
import { figure, sitFor } from "./person";
import { depthOf, faceTurn, norm, project, v, type CamSpace } from "./proj";

const C = T.c;

export interface ValleyOptions {
  cs: CamSpace;
  absFrame: number;
  localFrame: number;
  mode: "day" | "gold";
  showMapTable?: boolean;
  mapPinPop?: number;
  mapBadgePop?: number;
  showPortalSigns?: boolean;
  portalSignPop?: number;
  trainZ?: number;
  motoZ?: number | null;
  pedestrianZ?: number | null;
  pedestrianTurnP?: number;
  pedestrianPrevTurnP?: number;
  showArch?: boolean;
  /** Optimization: limit truss detail range around camera Z when inside corridor. */
  zRange?: [number, number];
}

/** Shared valley terrain, river Citanduy, bridge truss, 4 piers, wooden lower deck, and optional 1954 arch. */
export function buildBridgeAndValley(
  nodes: Node[],
  ground: React.ReactNode[],
  cs: CamSpace,
  env: Env,
  absFrame: number,
  opts: {
    showArch?: boolean;
    archProgress?: number;
    stressAmp?: number;
    flowProgress?: number;
    zRange?: [number, number];
    darkValley?: boolean;
  } = {},
) {
  const { showArch = true, archProgress = 1, stressAmp = 0, flowProgress = 0, zRange = [-102, 102], darkValley = false } = opts;

  const grassCol = darkValley ? mixHex(C.valleyDark, C.panelNight, 0.45) : C.valleyGrass;
  const darkGrassCol = darkValley ? mixHex(C.valleyDark, C.panelNight, 0.65) : C.valleyDark;
  const cliffCol = darkValley ? mixHex(C.cliffEarth, C.panelNight, 0.55) : C.cliffEarth;
  const riverCol = darkValley ? mixHex(C.riverWater, C.panelNight, 0.52) : C.riverWater;

  // Far layered Priangan valley mountains & hills in ground layer
  const hillBackL = [v(-190, -58, 120), v(-190, 28, 120), v(-60, 44, 165), v(40, 24, 175), v(190, 38, 150), v(190, -58, 120)];
  const hillBackR = [v(-190, -58, -145), v(-190, 22, -145), v(-40, 34, -170), v(90, 18, -165), v(190, 30, -140), v(190, -58, -145)];
  ground.push(
    flat(cs, hillBackL, mixHex(darkGrassCol, C.skyTop, darkValley ? 0.15 : 0.32), "hill-far-n"),
    flat(cs, hillBackR, mixHex(darkGrassCol, C.skyTop, darkValley ? 0.15 : 0.32), "hill-far-s"),
  );

  // Steep valley walls sloping down to Citanduy river (-58 m)
  const southSlope = [v(-120, 0, -101), v(120, 0, -101), v(120, -58, -32), v(-120, -58, -32)];
  const northSlope = [v(-120, 0, 101), v(120, 0, 101), v(120, -58, 32), v(-120, -58, 32)];
  const southPlateau = [v(-120, 0, -150), v(120, 0, -150), v(120, 0, -101), v(-120, 0, -101)];
  const northPlateau = [v(-120, 0, 101), v(120, 0, 101), v(120, 0, 150), v(-120, 0, 150)];
  const riverBed = [v(-140, -58, -34), v(140, -58, -34), v(140, -58, 34), v(-140, -58, 34)];

  ground.push(
    flatTextured(cs, southPlateau, grassCol, ["grass", "patches"], 11, "south-plateau"),
    flatTextured(cs, northPlateau, grassCol, ["grass", "patches"], 12, "north-plateau"),
    flatTextured(cs, southSlope, cliffCol, ["stone", "patches"], 13, "south-slope"),
    flatTextured(cs, northSlope, cliffCol, ["stone", "patches"], 14, "north-slope"),
    flat(cs, riverBed, riverCol, "citanduy-river"),
  );

  // Animated Citanduy river current ripples
  for (let i = 0; i < 6; i++) {
    const shift = ((absFrame * 0.45 + i * 26) % 160) - 80;
    const rz = -18 + (i % 4) * 11;
    ground.push(
      flat(
        cs,
        [v(shift - 12, -57.7, rz), v(shift + 12, -57.7, rz), v(shift + 10, -57.7, rz + 1.8), v(shift - 10, -57.7, rz + 1.8)],
        C.riverFoam,
        `river-ripple-${i}`,
        0,
        darkValley ? 0.25 : 0.48,
      ),
    );
  }

  // Valley foliage clusters on both cliff rims (textured leaf/grass)
  const treeSpots: [number, number, number, number][] = [
    [-16, 0, -104, 4.6],
    [-26, 0, -108, 5.4],
    [14, 0, -105, 4.8],
    [24, 0, -109, 5.6],
    [-18, 0, 105, 5.2],
    [18, 0, 106, 5.0],
    [-12, -24, -76, 4.2],
    [14, -22, -74, 4.4],
    [-15, -26, 75, 4.5],
    [15, -24, 72, 4.3],
  ];
  treeSpots.forEach(([tx, ty, tz, r], idx) => {
    const p = project(cs, v(tx, ty + r * 0.7, tz));
    if (!p) return;
    const d = depthOf(cs, v(tx, ty + r * 0.7, tz));
    const pr = Math.max(8, Math.min(260, (cs.cam.f * r) / Math.max(1, d)));
    const leafCol = idx % 2 === 0 ? grassCol : darkGrassCol;
    nodes.push({
      d,
      el: (
        <g key={`valley-tree-${idx}`}>
          <circle cx={p.x} cy={p.y} r={pr} fill={leafCol} stroke={T.outline} strokeWidth={strokeAt(cs, d, 2.6)} />
          <circle cx={p.x - pr * 0.48} cy={p.y + pr * 0.22} r={pr * 0.72} fill={mixHex(leafCol, C.sunLight, darkValley ? 0.05 : 0.16)} stroke={T.outline} strokeWidth={strokeAt(cs, d, 2.2)} />
          <circle cx={p.x + pr * 0.48} cy={p.y + pr * 0.24} r={pr * 0.68} fill={darkGrassCol} stroke={T.outline} strokeWidth={strokeAt(cs, d, 2.2)} />
        </g>
      ),
    });
  });

  // 4 Main Bridge Piers: 2 outer masonry stone piers (z = ±68) + 2 central iron lattice piers (z = ±24)
  for (const pz of [-68, 68]) {
    const pierCol = flowProgress > 0.35 ? mixHex(C.stonePier, C.forceFlow, 0.35 * flowProgress) : C.stonePier;
    nodes.push(
      box(
        cs,
        { x0: -2.9, x1: 2.9, y0: -38, y1: -0.2, z0: pz - 2.2, z1: pz + 2.2, color: pierCol, tex: true },
        `stone-pier-${pz}`,
        env,
      ),
      box(
        cs,
        { x0: -3.4, x1: 3.4, y0: -1.4, y1: -0.1, z0: pz - 2.6, z1: pz + 2.6, color: C.stonePierDark },
        `stone-cap-${pz}`,
        env,
      ),
    );
  }

  for (const pz of [-24, 24]) {
    // Stone base plinth in river
    nodes.push(
      box(
        cs,
        { x0: -4.4, x1: 4.4, y0: -58.5, y1: -44, z0: pz - 3.6, z1: pz + 3.6, color: C.stonePier, tex: true },
        `iron-pier-base-${pz}`,
        env,
      ),
    );
    // 4 tapered steel tower legs rising from -44 m to -0.2 m
    const legCol = flowProgress > 0.35 ? mixHex(C.trussSteelLight, C.forceFlow, 0.7 * flowProgress) : C.trussSteel;
    const cornersB = [
      [-3.6, pz - 2.6],
      [3.6, pz - 2.6],
      [-3.6, pz + 2.6],
      [3.6, pz + 2.6],
    ];
    const cornersT = [
      [-2.1, pz - 1.5],
      [2.1, pz - 1.5],
      [-2.1, pz + 1.5],
      [2.1, pz + 1.5],
    ];
    cornersB.forEach(([bx, bz], i) => {
      const [tx, tz] = cornersT[i];
      const leg = beam3D(cs, v(bx, -44, bz), v(tx, -0.2, tz), 0.55, legCol, `iron-leg-${pz}-${i}`, flowProgress > 0.35);
      if (leg) nodes.push(leg);
    });
    // Cross-bracing along the iron tower height
    for (let lv = 0; lv < 4; lv++) {
      const t0 = lv / 4;
      const t1 = (lv + 1) / 4;
      const y0 = -44 + 43.8 * t0;
      const y1 = -44 + 43.8 * t1;
      const x0 = 3.6 - 1.5 * t0;
      const x1 = 3.6 - 1.5 * t1;
      const dz0 = 2.6 - 1.1 * t0;
      const dz1 = 2.6 - 1.1 * t1;
      const br1 = beam3D(cs, v(-x0, y0, pz - dz0), v(-x1, y1, pz + dz1), 0.28, legCol, `iron-brL-${pz}-${lv}`, flowProgress > 0.35);
      const br2 = beam3D(cs, v(-x0, y0, pz + dz0), v(-x1, y1, pz - dz1), 0.28, legCol, `iron-brR-${pz}-${lv}`, flowProgress > 0.35);
      const br3 = beam3D(cs, v(-x1, y1, pz - dz1), v(x1, y1, pz - dz1), 0.28, legCol, `iron-hz-${pz}-${lv}`, flowProgress > 0.35);
      [br1, br2, br3].forEach((n) => n && nodes.push(n));
    }
  }

  // 1954 Semi-Circular Under-Deck Steel Arch Reinforcement between piers
  if (showArch && archProgress > 0.01) {
    const spans: [number, number, number][] = [
      [-68, -24, 12.5],
      [-24, 24, 15.0],
      [24, 68, 12.5],
    ];
    const archCol = archProgress < 0.99 ? mixHex(C.trussArch, C.accent, 0.55) : C.trussArch;
    spans.forEach(([zA, zB, drop], sIdx) => {
      const segs = 8;
      const liftY = (1 - archProgress) * -10;
      for (let i = 0; i < segs; i++) {
        const u0 = i / segs;
        const u1 = (i + 1) / segs;
        const za = zA + (zB - zA) * u0;
        const zb = zA + (zB - zA) * u1;
        const ya = -drop * Math.sin(Math.PI * u0) + liftY;
        const yb = -drop * Math.sin(Math.PI * u1) + liftY;
        for (const sx of [-2.0, 2.0]) {
          const rib = beam3D(cs, v(sx, ya, za), v(sx, yb, zb), 0.45, archCol, `arch-${sIdx}-${sx}-${i}`, archProgress < 0.99);
          if (rib) nodes.push(rib);
          if (i > 0 && i < segs && i % 2 === 0) {
            const strut = beam3D(cs, v(sx, ya, za), v(sx, -0.1, za), 0.24, archCol, `arch-st-${sIdx}-${sx}-${i}`, archProgress < 0.99);
            if (strut) nodes.push(strut);
          }
        }
      }
    });
  }

  // Continuous Steel Truss Bays (z = -100..+100, step 8m)
  const bayStep = 8;
  const zMin = Math.max(-100, Math.floor(zRange[0] / bayStep) * bayStep);
  const zMax = Math.min(100, Math.ceil(zRange[1] / bayStep) * bayStep);

  const deflectAt = (z: number) => {
    if (stressAmp <= 0) return 0;
    const mid = Math.max(0, 1 - Math.abs(z) / 28);
    return -stressAmp * mid * (0.75 + 0.25 * Math.sin(absFrame * 0.9));
  };

  for (let z = zMin; z < zMax; z += bayStep) {
    const zNext = z + bayStep;
    const dy0 = deflectAt(z);
    const dy1 = deflectAt(zNext);
    const pulseWave = flowProgress > 0 ? 0.5 + 0.5 * Math.sin(absFrame * 0.25 - Math.abs(z) * 0.14) : 0;
    const trussCol =
      flowProgress > 0.05
        ? mixHex(C.trussSteelLight, C.forceFlow, flowProgress * (0.45 + 0.5 * pulseWave))
        : stressAmp > 0.1 && Math.abs(z) < 24
          ? mixHex(C.trussSteelLight, C.forceStress, 0.38)
          : C.trussSteel;

    // Wooden lower deck plank segment (textured wood pinned to world plane!)
    const deckQuad = [
      v(-1.45, 0.0 + dy0, z),
      v(1.45, 0.0 + dy0, z),
      v(1.45, 0.0 + dy1, zNext),
      v(-1.45, 0.0 + dy1, zNext),
    ];
    const deckNode = texturedPoly(cs, deckQuad, lightFace(C.woodDeck, v(0, 1, 0), env), ["wood"], 100 + z, `wood-deck-${z}`, 1.2);
    if (deckNode) nodes.push(deckNode);

    // Side safety curbs along lower deck
    for (const cx of [-1.55, 1.55]) {
      const curb = beam3D(cs, v(cx, 0.16 + dy0, z), v(cx, 0.16 + dy1, zNext), 0.18, C.woodDark, `deck-curb-${cx}-${z}`);
      if (curb) nodes.push(curb);
    }

    // Left & Right Steel Truss Walls (x = -2.0 and x = +2.0)
    for (const sx of [-2.0, 2.0]) {
      const topChord = beam3D(cs, v(sx, 6.2 + dy0, z), v(sx, 6.2 + dy1, zNext), 0.36, trussCol, `top-c-${sx}-${z}`, flowProgress > 0.2);
      const botChord = beam3D(cs, v(sx, -0.08 + dy0, z), v(sx, -0.08 + dy1, zNext), 0.36, trussCol, `bot-c-${sx}-${z}`, flowProgress > 0.2);
      const vertPost = beam3D(cs, v(sx, -0.08 + dy0, z), v(sx, 6.2 + dy0, z), 0.3, trussCol, `vert-${sx}-${z}`, flowProgress > 0.2);
      // Alternating triangle diagonals
      const diagA =
        Math.floor(z / bayStep) % 2 === 0
          ? beam3D(cs, v(sx, -0.08 + dy0, z), v(sx, 6.2 + dy1, zNext), 0.26, trussCol, `diag-${sx}-${z}`, flowProgress > 0.2)
          : beam3D(cs, v(sx, 6.2 + dy0, z), v(sx, -0.08 + dy1, zNext), 0.26, trussCol, `diag-${sx}-${z}`, flowProgress > 0.2);
      [topChord, botChord, vertPost, diagA].forEach((n) => n && nodes.push(n));
    }

    // Upper cross-girder carrying railway sleepers (y=6.2)
    const crossTop = beam3D(cs, v(-2.0, 6.2 + dy0, z), v(2.0, 6.2 + dy0, z), 0.32, C.trussSteelLight, `xtop-${z}`);
    if (crossTop) nodes.push(crossTop);

    // Railway rails on top deck (y=6.65)
    for (const rx of [-0.65, 0.65]) {
      const rail = beam3D(cs, v(rx, 6.65 + dy0, z), v(rx, 6.65 + dy1, zNext), 0.16, C.railSteel, `rail-${rx}-${z}`);
      if (rail) nodes.push(rail);
    }
  }

  // Stone bridge abutments at south (-101) and north (+101)
  for (const az of [-103, 103]) {
    nodes.push(
      box(
        cs,
        { x0: -3.8, x1: 3.8, y0: -14, y1: 0.0, z0: az - 2.2, z1: az + 2.2, color: C.stonePier, tex: true },
        `abutment-${az}`,
        env,
      ),
    );
  }
}

/** South approach road + guardpost with plaster walls & fabric canopy (z = -114..-101). */
function pushSouthGuardpost(nodes: Node[], ground: React.ReactNode[], cs: CamSpace, env: Env) {
  // Approach road surface placed in ground layer so it never overlaps abutment or near camera
  const roadQuad = [v(-4.2, -0.02, -116), v(6.8, -0.02, -116), v(6.8, -0.02, -101), v(-4.2, -0.02, -101)];
  ground.push(flatTextured(cs, roadQuad, lightFace(C.stonePierDark, v(0, 1, 0), env), ["patches", "sand"], 33, "south-approach-road", 1));

  // Guardpost plaster walls behind the map table (x=4.6..6.4, z=-104.2..-101.6) — open on camera side (-x, -z)
  nodes.push(
    box(
      cs,
      { x0: 4.55, x1: 6.4, y0: 0, y1: 3.1, z0: -102.0, z1: -101.5, color: C.textSecondary, tex: true },
      "guardpost-back-wall",
      env,
    ),
    box(
      cs,
      { x0: 5.9, x1: 6.4, y0: 0, y1: 3.1, z0: -105.0, z1: -102.0, color: C.textSecondary, tex: true },
      "guardpost-side-wall",
      env,
    ),
    // Wooden canopy posts placed behind/outside the map table so camera S02a has a 100% clear view
    box(cs, { x0: 4.45, x1: 4.6, y0: 0, y1: 2.95, z0: -104.9, z1: -104.76, color: C.woodDark }, "canopy-post-1", env),
    box(cs, { x0: 2.1, x1: 2.24, y0: 0, y1: 2.85, z0: -102.1, z1: -101.96, color: C.woodDark }, "canopy-post-2", env),
  );

  // Textured fabric canopy roof over guardpost & map table (required fabric surface!)
  const canopyQuad = [v(1.9, 2.82, -105.1), v(6.5, 3.2, -105.1), v(6.5, 3.2, -101.5), v(1.9, 2.82, -101.5)];
  const canopyNode = texturedPoly(cs, canopyQuad, C.clothAccent, ["fabric"], 55, "guardpost-fabric-canopy", 2.2);
  if (canopyNode) nodes.push(canopyNode);

  // Hanging fabric side valance stripe (clearly visible behind the map table in S02a and S05a)
  const valanceQuad = [v(2.1, 2.82, -101.6), v(6.3, 3.15, -101.6), v(6.3, 2.55, -101.6), v(2.1, 2.35, -101.6)];
  const valanceNode = texturedPoly(cs, valanceQuad, mixHex(C.clothAccent, C.woodDark, 0.2), ["fabric"], 56, "guardpost-fabric-valance", 1.8);
  if (valanceNode) nodes.push(valanceNode);
}

/** Set A renderer: Cirahong bridge, Priangan valley, guardpost map table, train, motorbike & modern citizens. */
export function renderCirahongValley(opts: ValleyOptions): {
  nodes: Node[];
  ground: React.ReactNode[];
  background: string;
  defs?: React.ReactNode;
} {
  const {
    cs,
    absFrame,
    mode,
    showMapTable = false,
    mapPinPop = 0,
    mapBadgePop = 0,
    showPortalSigns = false,
    portalSignPop = 0,
    trainZ = -18,
    motoZ = null,
    pedestrianZ = null,
    pedestrianTurnP = 0,
    pedestrianPrevTurnP = 0,
    showArch = true,
    zRange = [-102, 102],
  } = opts;

  const isGold = mode === "gold";
  const sunDir = isGold ? norm(v(0.75, 0.34, 0.55)) : norm(v(-0.45, 0.72, 0.45));
  const env: Env = {
    mode: "sun",
    light: sunDir,
    warm: isGold ? C.accent : C.sunLight,
    fog: {
      near: 65,
      span: 145,
      max: 0.48,
      color: isGold ? mixHex(C.accentSecondary, C.sunLight, 0.45) : mixHex(C.skyLow, C.skyTop, 0.35),
    },
  };

  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];

  if (isGold) {
    ground.push(<rect key="gold-sky" x={-200} y={-200} width={1480} height={2320} fill="url(#cirahong-gold-sky)" />);
    // Warm sunset glow orb & distant birds
    const sp = project(cs, v(cs.cam.pos.x + 280, cs.cam.pos.y + 85, cs.cam.pos.z + 240));
    if (sp) {
      ground.push(<circle key="gold-sun" cx={sp.x} cy={sp.y} r={340} fill="url(#cirahong-gold-sun)" />);
    }
    for (let b = 0; b < 4; b++) {
      const bx = 240 + b * 175 + ((absFrame * 0.9 + b * 31) % 120);
      const by = 410 + (b % 2) * 58 + Math.sin(absFrame * 0.18 + b) * 8;
      const flap = Math.sin(absFrame * 0.35 + b * 1.4) * 7;
      ground.push(
        <path
          key={`dusk-bird-${b}`}
          d={`M ${bx - 16} ${by + flap} Q ${bx - 8} ${by - 7} ${bx} ${by} Q ${bx + 8} ${by - 7} ${bx + 16} ${by + flap}`}
          fill="none"
          stroke={C.panel}
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.7}
        />,
      );
    }
  } else {
    ground.push(...daySky(cs, absFrame, sunDir, "cirahong-day"));
  }

  buildBridgeAndValley(nodes, ground, cs, env, absFrame, { showArch, zRange });
  pushSouthGuardpost(nodes, ground, cs, env);

  if (showMapTable) {
    pushMapTable(nodes, cs, env, absFrame, mapPinPop, mapBadgePop);
  }
  if (showPortalSigns) {
    pushPortalSigns(nodes, cs, env, portalSignPop);
  }

  // Upper deck railway train
  pushTrain(nodes, cs, env, trainZ, absFrame, false, isGold);

  // Lower deck motorbike + modern rider (Person rig, seated at real bike seat height)
  if (motoZ != null) {
    pushMotorbike(nodes, cs, env, 0.0, motoZ, "rider-moto");
    const riderPos = v(0.0, 0.04, motoZ - 0.12);
    const riderFace = { x: 0, z: 1 };
    const rider = figure(
      cs,
      riderPos,
      riderFace,
      { kind: "kamu", sit: sitFor(0.76), bob: Math.sin(absFrame * 0.16) * 2.5 },
      "modern-rider",
    );
    if (rider) nodes.push(rider);
    ground.push(feetShadow(cs, env, v(0.0, 0.02, motoZ), "rider-shadow", 0.9));
  }

  // Pedestrian walking along portal edge with smooth faceTurn (14+ frames) looking up at the train
  if (pedestrianZ != null) {
    const pedPos = v(-0.78, 0.02, pedestrianZ);
    const pedFace = faceTurn({ x: 0.2, z: 1.0 }, { x: -0.9, z: -0.45 }, pedestrianTurnP);
    const pedWas = faceTurn({ x: 0.2, z: 1.0 }, { x: -0.9, z: -0.45 }, pedestrianPrevTurnP);
    const ped = figure(
      cs,
      pedPos,
      pedFace,
      {
        kind: "crowd",
        walk: Math.sin(absFrame * 0.24) * 0.65,
        tilt: -10 * pedestrianTurnP,
        bob: Math.abs(Math.sin(absFrame * 0.24)) * 3.5,
      },
      "modern-pedestrian",
      undefined,
      1,
      pedWas,
    );
    if (ped) nodes.push(ped);
    ground.push(feetShadow(cs, env, pedPos, "ped-shadow", 0.8));
  }

  const defs = isGold ? (
    <>
      <linearGradient id="cirahong-gold-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mixHex(C.accentSecondary, C.panel, 0.28)} />
        <stop offset="0.52" stopColor={C.accentSecondary} />
        <stop offset="1" stopColor={C.sunLight} />
      </linearGradient>
      <radialGradient id="cirahong-gold-sun">
        <stop offset="0" stopColor={C.text} stopOpacity={0.95} />
        <stop offset="0.32" stopColor={C.accent} stopOpacity={0.55} />
        <stop offset="1" stopColor={C.accent} stopOpacity={0} />
      </radialGradient>
    </>
  ) : undefined;

  return {
    nodes,
    ground,
    background: isGold ? "url(#cirahong-gold-sky)" : "url(#pov-sky)",
    defs,
  };
}
