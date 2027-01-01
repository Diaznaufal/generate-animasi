import React from "react";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import {
  addBicycleGearAnalogy,
  addCentralJavaMap,
  addMountainScenery,
  addSignalCrateAndFlag,
  addSteamLocomotive,
  addTouristCoach,
  addUnderbodyPinionCutaway,
  buildRackTrack,
  SLOPE_GRADE,
  trackY,
  worldBoard,
} from "./AmbarawaProps";
import { box, daySky, feetShadow, flatNode, texTf, type Env, type Node } from "./engine";
import { boxOf, type Box2, type Fx } from "./fx";
import { figure } from "./person";
import { depthOf, faceTurn, polyPts, v, type CamSpace, type Facing } from "./proj";

const C = T.c;

export type MountainMode =
  | "hook"
  | "rackDetail"
  | "elevationSlope"
  | "slipUp"
  | "slideBack"
  | "rackTrack"
  | "brakeDescent"
  | "heritagePlatform"
  | "goldenClimb";

export interface WorldOut {
  nodes: Node[];
  ground: React.ReactNode[];
  background: string;
  groundBlur?: number;
  bloom?: { box: Box2 | null; shapes: React.ReactNode };
}

/** Set A: Ambarawa-Bedono 6.5% mountain rack railway, station platform, and foggy slip-test grade. */
export const buildMountainRailWorld = (
  cs: CamSpace,
  absFrame: number,
  shotLocalFrame: number,
  mode: MountainMode,
  fx: Fx,
): WorldOut => {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const bloomShapes: React.ReactNode[] = [];

  const isDark = mode === "slipUp" || mode === "slideBack";
  const isAha = mode === "rackTrack" || mode === "brakeDescent";
  const isGold = mode === "heritagePlatform" || mode === "goldenClimb";

  const sunDir = isGold ? v(0.55, 0.42, 0.72) : v(0.45, 0.78, 0.42);
  const env: Env = {
    mode: "sun",
    light: sunDir,
    warm: isGold ? C.accent : C.sunLight,
    fog: {
      near: isDark ? 12 : 24,
      span: isDark ? 42 : 68,
      max: isDark ? 0.52 : 0.34,
      color: isDark ? C.nightSkyLow : isGold ? C.goldSkyLow : isAha ? C.nightSkyLow : C.skyLow,
    },
    fx: { noise: fx.noise, shadow: fx.shadow, fog: fx.fog },
  };

  // Sky
  const background = isDark || isAha ? C.nightSkyTop : isGold ? C.goldSkyTop : "url(#pov-sky)";
  if (!isDark && !isAha && !isGold) {
    ground.push(...daySky(cs, absFrame, sunDir, `sky-${mode}`, 0));
  } else {
    const topCol = isGold ? C.goldSkyTop : C.nightSkyTop;
    const lowCol = isGold ? C.goldSkyLow : C.nightSkyLow;
    ground.push(
      <g key={`grad-${mode}`}>
        <defs>
          <linearGradient id={`bg-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={topCol} />
            <stop offset="1" stopColor={lowCol} />
          </linearGradient>
        </defs>
        <rect x={-120} y={-120} width={1320} height={2160} fill={`url(#bg-${mode})`} />
      </g>,
    );
  }

  addMountainScenery(cs, env, ground, nodes, {
    frame: absFrame,
    keyPrefix: `scn-${mode}`,
    isDark: isDark || isAha,
    isGold,
    hasRightPlatform: mode === "heritagePlatform",
  });

  // Track & optional central Riggenbach ladder rack
  const withRack = mode !== "slipUp" && mode !== "slideBack";
  const locoZ =
    mode === "hook"
      ? 4.2 + shotLocalFrame * 0.032
      : mode === "slipUp"
        ? 3.2 + Math.sin(absFrame * 0.45) * 0.04
        : mode === "slideBack"
          ? 4.8 - shotLocalFrame * 0.048
          : mode === "brakeDescent"
            ? 6.2 - shotLocalFrame * 0.022
            : mode === "heritagePlatform"
              ? 1.5 + shotLocalFrame * 0.022
              : mode === "goldenClimb"
                ? 5.5 + shotLocalFrame * 0.025
                : 8.5;

  buildRackTrack(cs, env, ground, nodes, {
    zStart: -18,
    zEnd: 36,
    grade: SLOPE_GRADE,
    withRack,
    rackHighlightZ: mode === "rackDetail" ? 2.0 : mode === "rackTrack" ? 3.5 : locoZ,
    rackGlowPulse: 0.5 + 0.5 * Math.sin(absFrame * 0.24),
    keyPrefix: `trk-${mode}`,
  });

  // Mode-specific subjects, props, figures & affineTo world boards
  if (mode === "hook") {
    addSignalCrateAndFlag(cs, env, nodes, absFrame, "s01-fg", v(-3.2, trackY(-9.5), -9.5));
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: locoZ,
      frame: absFrame,
      key: "s01-b25",
      isB25: true,
      plaqueText: "31 TON",
      bloomNodes: bloomShapes,
    });

    // Modern rail inspector standing at trackside (mass scale reference 1.72m), smooth card turn
    const inspPos = v(-2.45, trackY(-8.6), -8.6);
    const fStart: Facing = { x: 0.55, z: 0.84 };
    const fEnd: Facing = { x: 0.32, z: 0.95 };
    const tNow = Math.min(1, shotLocalFrame / 18);
    const tPrev = Math.min(1, Math.max(0, shotLocalFrame - 1) / 18);
    const faceNow = faceTurn(fStart, fEnd, tNow);
    const faceWas = shotLocalFrame > 0 ? faceTurn(fStart, fEnd, tPrev) : undefined;
    const fsh = feetShadow(cs, env, inspPos, "s01-insp-sh", 1.3);
    if (fsh) ground.push(fsh);
    const insp = figure(
      cs,
      inspPos,
      faceNow,
      { kind: "kamu", look: -0.35, tilt: -6, handR: { x: 105, y: -420 } },
      "s01-inspector",
      undefined,
      1,
      faceWas,
    );
    if (insp) nodes.push(insp);

    const b1 = worldBoard(
      cs,
      v(1.2, trackY(8.0) + 6.4, 8.0),
      v(4.8, 0, 0),
      v(0, -1.75, 0),
      "s01-board-31t",
      "31 TON",
      "Lokomotif Uap B25",
      { bg: C.panel, accent: C.accent },
    );
    if (b1) nodes.push(b1);
  }

  if (mode === "rackDetail") {
    const b2 = worldBoard(
      cs,
      v(-1.4, trackY(2.2) + 1.85, 2.2),
      v(2.6, 0, 0.35),
      v(0, -0.95, 0),
      "s01b-board-rack",
      "REL KETIGA BERGIGI",
      "Sistem Riggenbach · Tengah Jalur",
      { bg: C.panel, accent: C.accent },
    );
    if (b2) nodes.push(b2);
  }

  if (mode === "elevationSlope") {
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: 10.5 + shotLocalFrame * 0.02,
      frame: absFrame,
      key: "s02b-b25",
      isB25: true,
      bloomNodes: bloomShapes,
    });
    // Low station marker (+474 mdpl), 6.5% grade mid-right, and high ridge marker (+711 mdpl) clear of steam
    const lowM = worldBoard(
      cs,
      v(-6.8, trackY(0.5) + 3.1, 0.5),
      v(5.4, 0, 0),
      v(0, -1.95, 0),
      "s02b-low",
      "+474 mdpl",
      "Stasiun Ambarawa",
      { bg: C.panel, accent: C.forceClimb },
    );
    const highM = worldBoard(
      cs,
      v(1.6, trackY(18.0) + 9.2, 18.0),
      v(6.6, 0, 0),
      v(0, -2.35, 0),
      "s02b-high",
      "+711 mdpl",
      "Bedono · Naik >200 m",
      { bg: C.panel, accent: C.accent },
    );
    const gradeB = worldBoard(
      cs,
      v(1.2, trackY(8.0) + 5.6, 8.0),
      v(5.8, 0, 0),
      v(0, -2.05, 0),
      "s02b-grade",
      "6,5% (65‰)",
      "Kemiringan Ekstrem",
      { bg: C.panel, accent: C.accentSecondary },
    );
    if (lowM) nodes.push(lowM);
    if (highM) nodes.push(highM);
    if (gradeB) nodes.push(gradeB);
  }

  if (mode === "slipUp") {
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: locoZ,
      frame: absFrame,
      key: "s03a-plain",
      isB25: false,
      wheelSpinSpeed: 0.72,
      showSparks: true,
      steamIntensity: 0.7,
      bloomNodes: bloomShapes,
    });
    const slipB = worldBoard(
      cs,
      v(-2.2, trackY(3.0) + 5.7, 3.0),
      v(4.4, 0, 0.4),
      v(0, -1.65, 0),
      "s03a-board",
      "SELIP!",
      "Roda Besi + Rel Licin",
      { bg: C.panelNight, accent: C.slipDanger, border: C.slipDanger },
    );
    if (slipB) nodes.push(slipB);
  }

  if (mode === "slideBack") {
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: locoZ,
      frame: absFrame,
      key: "s03b-plain",
      isB25: false,
      wheelSpinSpeed: -0.45,
      showSparks: true,
      steamIntensity: 0.45,
      bloomNodes: bloomShapes,
    });
    // Prominent red gravity pull arrow pointing downslope on the camera-facing side (+x)
    const arrowPulse = 0.72 + 0.28 * Math.sin(absFrame * 0.26);
    const arrPts = [
      v(2.1, trackY(6.2) + 2.5, 6.2),
      v(2.1, trackY(6.2) + 1.85, 6.2),
      v(2.1, trackY(0.8) + 1.85, 0.8),
      v(2.1, trackY(0.8) + 1.35, 0.8),
      v(2.1, trackY(-1.0) + 2.15, -1.0),
      v(2.1, trackY(0.8) + 2.95, 0.8),
      v(2.1, trackY(0.8) + 2.5, 0.8),
    ];
    const an = flatNode(cs, arrPts, C.slipDanger, "s03b-grav-arrow", 2.6, arrowPulse);
    if (an) nodes.push(an);
    const gravB = worldBoard(
      cs,
      v(-4.8, trackY(4.5) + 6.1, 4.5),
      v(5.4, 0, -0.4),
      v(0, -1.9, 0),
      "s03b-board",
      "MEROSOT",
      "Gravitasi · Turunan Curam",
      { bg: C.panelNight, accent: C.slipDanger, border: C.slipDanger },
    );
    if (gravB) nodes.push(gravB);
  }

  if (mode === "rackTrack") {
    addSignalCrateAndFlag(cs, env, nodes, absFrame, "s04b-fg", v(-2.9, trackY(-5.8), -5.8));
    const rackB = worldBoard(
      cs,
      v(-1.9, trackY(4.0) + 3.25, 4.0),
      v(4.4, 0, 0),
      v(0, -1.55, 0),
      "s04b-board",
      "REL TANGGA BAJA",
      "Sistem Riggenbach · Tengah Jalur",
      { bg: C.panelNight, accent: C.accent },
    );
    if (rackB) nodes.push(rackB);
  }

  if (mode === "brakeDescent") {
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: locoZ,
      frame: absFrame,
      key: "s04d-b25",
      isB25: true,
      wheelSpinSpeed: -0.09,
      steamIntensity: 0.85,
      bloomNodes: bloomShapes,
    });
    const brakeB = worldBoard(
      cs,
      v(-4.2, trackY(5.0) + 6.0, 5.0),
      v(5.6, 0, 0),
      v(0, -2.0, 0),
      "s04d-board",
      "TAHAN LAJU",
      "Rem Mekanis · ~10 km/jam",
      { bg: C.panelNight, accent: C.forceBrake },
    );
    const citeB = worldBoard(
      cs,
      v(1.6, trackY(2.0) + 3.3, 2.0),
      v(5.2, 0, 0),
      v(0, -1.55, 0),
      "s04d-cite",
      "SUMBER FAKTA",
      "KAI Heritage; Kemenhub; PWI; Kompas",
      { bg: C.panelNight, accent: C.forceClimb },
    );
    if (brakeB) nodes.push(brakeB);
    if (citeB) nodes.push(citeB);
  }

  if (mode === "heritagePlatform") {
    // Colonial wooden & plaster mountain station platform on right side (+x)
    const platY = trackY(0);
    nodes.push(
      box(
        cs,
        {
          x0: 1.55,
          x1: 5.8,
          y0: platY - 0.1,
          y1: platY + 0.42,
          z0: -11.5,
          z1: 7.5,
          color: C.ballastLight,
          tex: true,
        },
        "s05a-platform",
        env,
      ),
    );
    // Station back wall (plaster) & green colonial trim + wooden canopy
    nodes.push(
      box(
        cs,
        {
          x0: 4.9,
          x1: 5.7,
          y0: platY + 0.42,
          y1: platY + 3.9,
          z0: -7.5,
          z1: 6.5,
          color: C.stationWall,
          win: { rows: 1, cols: 3, color: C.locoSteamWarm },
          tex: true,
        },
        "s05a-wall",
        env,
      ),
    );
    nodes.push(
      box(
        cs,
        {
          x0: 3.25,
          x1: 5.85,
          y0: platY + 3.7,
          y1: platY + 4.05,
          z0: -7.8,
          z1: 6.8,
          color: C.stationGreen,
        },
        "s05a-canopy",
        env,
      ),
    );
    // Signal crate & red flag moved to the left of the track so tourist on platform is 100% unobstructed
    addSignalCrateAndFlag(cs, env, nodes, absFrame, "s05a-fg", v(-3.2, trackY(-7.6), -7.6));

    // B25 locomotive + teak tourist coach gliding past the platform
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: locoZ + 2.8,
      frame: absFrame,
      key: "s05a-b25",
      isB25: true,
      plaqueText: "B25 02",
      bloomNodes: bloomShapes,
    });
    addTouristCoach(cs, env, ground, nodes, locoZ - 4.7, SLOPE_GRADE, "s05a-coach");

    // Modern tourist waving clearly on platform (card turn via faceTurn)
    const tourPos = v(2.75, platY + 0.42, -5.6);
    const tStart: Facing = { x: -0.9, z: 0.42 };
    const tEnd: Facing = { x: -0.72, z: 0.68 };
    const pNow = Math.min(1, shotLocalFrame / 16);
    const pPrev = Math.min(1, Math.max(0, shotLocalFrame - 1) / 16);
    const fsh = feetShadow(cs, env, tourPos, "s05a-tour-sh", 1.2);
    if (fsh) ground.push(fsh);
    const tour = figure(
      cs,
      tourPos,
      faceTurn(tStart, tEnd, pNow),
      { kind: "istri", look: -0.1, handR: { x: 112 + Math.sin(absFrame * 0.25) * 18, y: -555 } },
      "s05a-tourist",
      undefined,
      1,
      shotLocalFrame > 0 ? faceTurn(tStart, tEnd, pPrev) : undefined,
    );
    if (tour) nodes.push(tour);

    const h1 = worldBoard(
      cs,
      v(-5.6, trackY(3.5) + 6.2, 3.5),
      v(5.0, 0, 0),
      v(0, -1.8, 0),
      "s05a-years",
      ">120 TAHUN",
      "B25 02 & B25 03 · Museum KA Ambarawa",
      { bg: C.panelGold, accent: C.accent },
    );
    if (h1) nodes.push(h1);
  }

  if (mode === "goldenClimb") {
    addSignalCrateAndFlag(cs, env, nodes, absFrame, "s05b-fg", v(-4.6, trackY(-8.5), -8.5));
    addSteamLocomotive(cs, env, ground, nodes, {
      zCenter: locoZ + 3.2,
      frame: absFrame,
      key: "s05b-b25",
      isB25: true,
      steamIntensity: 1.15,
      bloomNodes: bloomShapes,
    });
    addTouristCoach(cs, env, ground, nodes, locoZ - 4.3, SLOPE_GRADE, "s05b-coach");
    const payB = worldBoard(
      cs,
      v(-2.2, trackY(11.0) + 9.2, 11.0),
      v(8.2, 0, 0),
      v(0, -2.8, 0),
      "s05b-payoff",
      "AMBARAWA - BEDONO",
      "Rel Bergigi Bersejarah · Aktif Hingga Kini",
      { bg: C.panelGold, accent: C.accent },
    );
    if (payB) nodes.push(payB);
  }

  const bloomBox = bloomShapes.length > 0 ? boxOf(cs, [v(-2, 0, -2), v(2, 5, 14)], 140) : null;
  return {
    nodes,
    ground,
    background,
    bloom: bloomShapes.length > 0 ? { box: bloomBox, shapes: <>{bloomShapes}</> } : undefined,
  };
};

/** Set B (S02a & S04a): Colonial station wooden room with desk, cloth, and either Central Java map or bicycle gear analogy. */
export const buildStationTableRoom = (
  cs: CamSpace,
  absFrame: number,
  tableMode: "map" | "gear",
  fx: Fx,
): WorldOut => {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const isAha = tableMode === "gear";
  const env: Env = {
    mode: "room",
    light: v(-0.3, 0.9, -0.35),
    warm: isAha ? C.forceClimb : C.sunLight,
    warmAmt: isAha ? 0.05 : 0.12,
    fx: { noise: fx.noise, shadow: fx.shadow, fog: 0 },
  };

  const background = isAha ? C.panelNight : C.stationWall;

  // Floor (textured patches)
  const flPts = [v(-1.0, 0, -4.5), v(6.5, 0, -4.5), v(6.5, 0, 3.2), v(-1.0, 0, 3.2)];
  const flpp = polyPts(cs, flPts);
  if (flpp) {
    ground.push(
      <TexOver
        key={`rm-fl-${tableMode}`}
        seed={17}
        shape={<polygon points={flpp} fill={isAha ? C.panelNight : C.ballastDark} stroke={T.outline} strokeWidth={1.2} />}
        layers={["patches"]}
        tf={texTf(cs, flPts)}
        opacity={fx.noise}
      />,
    );
  }

  // Back wall (plaster) with window looking onto mountain sky
  const wallPts = [v(0.5, 0, 1.8), v(6.2, 0, 1.8), v(6.2, 3.8, 1.8), v(0.5, 3.8, 1.8)];
  const wpp = polyPts(cs, wallPts);
  if (wpp) {
    ground.push(
      <TexOver
        key={`rm-wall-${tableMode}`}
        seed={23}
        shape={<polygon points={wpp} fill={isAha ? C.nightSkyLow : C.stationWall} stroke={T.outline} strokeWidth={1.5} />}
        layers={["plaster"]}
        tf={texTf(cs, wallPts)}
        opacity={fx.noise}
      />,
    );
  }

  // Right side wall
  const sideWallPts = [v(5.0, 0, -3.5), v(5.0, 0, 1.8), v(5.0, 3.8, 1.8), v(5.0, 3.8, -3.5)];
  const swpp = polyPts(cs, sideWallPts);
  if (swpp) {
    ground.push(
      <TexOver
        key={`rm-side-${tableMode}`}
        seed={29}
        shape={<polygon points={swpp} fill={isAha ? C.panelNight : mixHex(C.stationWall, C.stationGreen, 0.16)} stroke={T.outline} strokeWidth={1.4} />}
        layers={["plaster"]}
        tf={texTf(cs, sideWallPts)}
        opacity={fx.noise}
      />,
    );
  }

  // Wooden desk (wood texture)
  nodes.push(
    box(
      cs,
      {
        x0: 1.85,
        x1: 4.15,
        y0: 0.70,
        y1: 0.79,
        z0: -1.18,
        z1: 0.38,
        color: C.woodDesk,
        tex: true,
      },
      `rm-desk-top-${tableMode}`,
      env,
    ),
  );
  // Desk legs
  for (const [lx, lz] of [[1.96, -1.06], [4.04, -1.06], [1.96, 0.26], [4.04, 0.26]]) {
    nodes.push(
      box(
        cs,
        { x0: lx - 0.06, x1: lx + 0.06, y0: 0, y1: 0.70, z0: lz - 0.06, z1: lz + 0.06, color: C.woodDark },
        `rm-leg-${lx}-${lz}`,
        env,
      ),
    );
  }

  // Cloth runner on desk (fabric texture pinned with texTf; always sorted cleanly beneath the map/gear board)
  const clothPts = [v(1.94, 0.80, -1.08), v(4.06, 0.80, -1.08), v(4.06, 0.80, 0.28), v(1.94, 0.80, 0.28)];
  const cpp = polyPts(cs, clothPts);
  if (cpp) {
    nodes.push({
      d: depthOf(cs, v(3.0, 0.745, -0.4)) - 0.04,
      el: (
        <TexOver
          key={`rm-cloth-${tableMode}`}
          seed={41}
          shape={<polygon points={cpp} fill={isAha ? C.uniformNavy : C.clothSignal} stroke={T.outline} strokeWidth={1.6} />}
          layers={["fabric"]}
          tf={texTf(cs, clothPts)}
          opacity={fx.noise}
        />
      ),
    });
  }

  if (tableMode === "map") {
    addCentralJavaMap(cs, nodes, absFrame, "s02a-cj-map");
  } else {
    addBicycleGearAnalogy(cs, nodes, absFrame, "s04a-bike-gear");
  }

  return { nodes, ground, background };
};

/** Set B (S04c): Underbody cutaway bay showing 2 dedicated steam cylinders turning the B25 pinion on the Riggenbach rack. */
export const buildPinionCutawayBay = (cs: CamSpace, absFrame: number, fx: Fx): WorldOut => {
  const ground: React.ReactNode[] = [];
  const nodes: Node[] = [];
  const bloomShapes: React.ReactNode[] = [];
  const env: Env = {
    mode: "room",
    light: v(0.4, 0.85, -0.45),
    warm: C.forceClimb,
    warmAmt: 0.08,
    fx: { noise: fx.noise, shadow: fx.shadow, fog: 0 },
  };

  // Analytical chamber plaster wall & stone floor
  const backPts = [v(-4.5, -0.4, 3.6), v(4.5, -0.4, 3.6), v(4.5, 4.8, 3.6), v(-4.5, 4.8, 3.6)];
  const bpp = polyPts(cs, backPts);
  if (bpp) {
    ground.push(
      <TexOver
        key="s04c-wall"
        seed={61}
        shape={<polygon points={bpp} fill={C.nightSkyTop} stroke={T.outline} strokeWidth={1.5} />}
        layers={["plaster", "stone"]}
        tf={texTf(cs, backPts)}
        opacity={fx.noise}
      />,
    );
  }

  // Flat rack track right below the cutaway pinion
  buildRackTrack(cs, env, ground, nodes, {
    zStart: -4.2,
    zEnd: 3.4,
    grade: 0,
    withRack: true,
    rackHighlightZ: 0,
    rackGlowPulse: 0.55 + 0.45 * Math.sin(absFrame * 0.34),
    keyPrefix: "s04c-trk",
  });

  addUnderbodyPinionCutaway(cs, env, nodes, absFrame, "s04c-pinion", bloomShapes);

  const specBoard = worldBoard(
    cs,
    v(-2.2, 4.42, 1.35),
    v(3.6, 0, -0.7),
    v(0, -1.25, 0),
    "s04c-spec",
    "4 SILINDER · 2 RODA GIGI",
    "Lokomotif B25 · Esslingen 1902",
    { bg: C.panelNight, accent: C.accent },
  );
  if (specBoard) nodes.push(specBoard);

  const bloomBox = bloomShapes.length > 0 ? boxOf(cs, [v(-1, 0, -1), v(1, 2, 1)], 120) : null;
  return {
    nodes,
    ground,
    background: C.panelNight,
    bloom: bloomShapes.length > 0 ? { box: bloomBox, shapes: <>{bloomShapes}</> } : undefined,
  };
};
