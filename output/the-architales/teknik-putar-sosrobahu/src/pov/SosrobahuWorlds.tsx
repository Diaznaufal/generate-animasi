import React from "react";
import { RIG } from "../art/Kit";
import type { PovRenderContext, PovSceneResult } from "../scenes/PovScene";
import { T, mixHex } from "../theme";
import { box, cylinder, daySky, feetShadow, type Env, type Node } from "./engine";
import { figure } from "./person";
import { faceTurn, norm, v, type Facing } from "./proj";
import {
  buildCorridorGround,
  jakartaMapArt,
  plaqueCard,
  pressureGaugeArt,
  pushCar,
  pushFlatNode,
  pushJakartaSkyline,
  pushSidewalkSiteProps,
  pushSosrobahuPier,
  pushTruck,
  pushWorldArrow,
  rotY,
  smooth,
  texturedQuad,
  worldCard,
  worldGrassTuft,
} from "./SosrobahuProps";

const C = T.c;

/** Crisp yellow construction hard hat positioned right on top of Kit.tsx Person's faceless head. */
const hardHatExtra = (x: number, y: number, s: number) => (
  <g transform={`translate(${x.toFixed(1)} ${(y + RIG.head * s).toFixed(1)}) scale(${s.toFixed(4)})`}>
    <path
      d="M-66 -12 Q-64 -84 0 -86 Q64 -84 66 -12 Z"
      fill={C.safetyYellow}
      stroke={T.outline}
      strokeWidth={T.stroke}
      strokeLinejoin="round"
    />
    <rect x={-78} y={-18} width={156} height={18} rx={9} fill={C.safetyYellow} stroke={T.outline} strokeWidth={T.stroke} />
    <path d="M-14 -82 L14 -82 L10 -22 L-10 -22 Z" fill={C.accentSecondary} opacity={0.45} />
  </g>
);

const DAY_SUN = norm(v(0.55, 0.72, -0.42));
const NIGHT_LIGHT = norm(v(-0.4, 0.85, -0.35));
const GOLD_SUN = norm(v(-0.65, 0.38, 0.65));

// ========================================================================= S01: Hook — Balok Berputar 90° & Celah Oli
export function buildS01World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];

  if (shotId === "S01a") {
    const env: Env = {
      mode: "sun",
      light: DAY_SUN,
      warm: C.sunLight,
      fog: { near: 42, span: 48, max: 0.42, color: C.skyLow },
    };
    ground.push(...daySky(cs, absFrame, DAY_SUN, "s01-sky"));
    buildCorridorGround(ground, cs, env, { zMin: -34, zMax: 68, keyPrefix: "s01" });
    pushJakartaSkyline(nodes, cs, env, "s01");

    // Foreground lower-third props (wood crate + fabric pennant + grass tufts)
    pushSidewalkSiteProps(nodes, cs, env, -4.6, -13.2, absFrame, "s01-site");
    for (const [gx, gz, i] of [
      [-1.1, -13.0, 0],
      [0.8, -10.5, 1],
      [-0.7, -5.5, 2],
      [0.9, -2.0, 3],
    ] as const) {
      const g = worldGrassTuft(cs, v(gx, 0.24, gz), 0.7, `s01-gr${i}`);
      if (g) nodes.push(g);
    }

    // Modern road technician looking up at the rotating pier head (smooth 18-frame faceTurn)
    const techPos = v(-2.8, 0.25, -12.0);
    const faceFrom: Facing = { x: 0.45, z: 0.89 };
    const faceTo: Facing = { x: 0.78, z: 0.62 };
    const turnP = smooth(shotLocalFrame, 18, 42);
    const prevP = smooth(Math.max(0, shotLocalFrame - 1), 18, 42);
    const face = faceTurn(faceFrom, faceTo, turnP);
    const prevFace = shotLocalFrame > 0 ? faceTurn(faceFrom, faceTo, prevP) : undefined;
    ground.push(feetShadow(cs, env, techPos, "s01-sh"));
    const tech = figure(
      cs,
      techPos,
      face,
      { kind: "kamu", tilt: -14, bob: Math.sin(absFrame * 0.1) * 4 },
      "s01-tech",
      hardHatExtra,
      1,
      prevFace,
    );
    if (tech) nodes.push(tech);

    // Moving traffic flowing smoothly without modulo wrap jumps
    const tShift = shotLocalFrame * 0.24;
    pushCar(nodes, cs, env, -8.2, -12 + tShift, C.carRed, "s01-c1", 1);
    pushCar(nodes, cs, env, -4.4, 2 + tShift * 0.85, C.carBlue, "s01-c2", 1);
    pushCar(nodes, cs, env, 4.6, 34 - tShift, C.carCream, "s01-c3", -1);
    pushCar(nodes, cs, env, 8.2, 20 - tShift * 0.9, C.carRed, "s01-c4", -1);

    // Hero Sosrobahu median pier rotating 22° -> 86° overhead!
    const angle = 22 + smooth(shotLocalFrame, 6, 98) * 64;
    pushSosrobahuPier(nodes, cs, env, 0, 10.0, angle, "s01-pier", { oilGlowAmt: 1, showArc: true });
    // Second completed pier further down corridor for architectural scale
    pushSosrobahuPier(nodes, cs, env, 0, 34.0, 90, "s01-pier2", { oilGlowAmt: 0 });

    // World plaque showing 90° · Ratusan Ton cleanly above the rotating pier head
    const sign = worldCard(
      cs,
      v(-4.2, 12.8, 9.8),
      v(9.2, 0, 0),
      v(0, -3.1, 0),
      "s01-sign",
      plaqueCard("90° DIPUTAR", "Ratusan Ton · Tanpa Tutup Jalan", { accent: C.accent, titleSize: 22, subSize: 13 }),
      -3,
    );
    if (sign) nodes.push(sign);

    return { nodes, ground, background: C.skyTop };
  }

  // S01b: Close-up at the pier top highlighting the glowing hydraulic oil seam between the 80cm steel discs!
  const env: Env = { mode: "room", light: NIGHT_LIGHT, warm: C.oilGlow, warmAmt: 0.12 };
  const bg = mixHex(C.panelNight, C.nightSkyTop, 0.45);
  // Textured backdrop wall far behind pier
  ground.push(
    texturedQuad(cs, [v(-16, 0, 10), v(16, 0, 10), v(16, 16, 10), v(-16, 16, 10)], mixHex(C.panelNight, C.nightSkyLow, 0.3), ["plaster"], "s01b-bg", 21),
  );

  // Pier top column
  nodes.push(box(cs, { x0: -1.15, x1: 1.15, y0: 2.0, y1: 6.32, z0: -1.15, z1: 1.15, color: C.concreteMid, tex: true }, "s01b-col", env));
  // Lower 80cm cast-iron disc
  const botDisc = cylinder(cs, env, v(0, 0, 0), 0.96, 6.32, 6.62, C.ironDiscMid, "s01b-db", { top: C.ironDiscLight, seg: 20 });
  if (botDisc) nodes.push(botDisc);
  // Glowing golden hydraulic oil layer filling the 20mm cavity!
  const pulse = 0.85 + 0.15 * Math.sin(absFrame * 0.25);
  const oilLayer = cylinder(cs, env, v(0, 0, 0), 0.99, 6.60, 6.76, mixHex(C.hydraulicOil, C.oilGlow, pulse * 0.6), "s01b-oil", {
    top: C.oilGlow,
    seg: 20,
    glow: true,
    line: 0.5,
  });
  if (oilLayer) nodes.push(oilLayer);
  // Upper 80cm cast-iron disc + rotating concrete pier head above
  const topDisc = cylinder(cs, env, v(0, 0, 0), 0.96, 6.76, 7.06, C.ironDiscLight, "s01b-dt", { top: C.ironDiscLight, seg: 20 });
  if (topDisc) nodes.push(topDisc);

  const rotClose = 12 + smooth(shotLocalFrame, 4, 96) * 76;
  const xf = rotY(0, 0, (rotClose * Math.PI) / 180);
  // Concrete pier-head hub above upper disc (radius 2.25m stays well clear of camera at dist ~4.7m, zero near-plane clip!)
  nodes.push(box(cs, { x0: -1.35, x1: 1.35, y0: 7.06, y1: 8.55, z0: -2.25, z1: 2.25, color: C.concreteLight, tex: true, xf }, "s01b-beam", env));
  // Hydraulic feed pipe entering the oil seam
  nodes.push(box(cs, { x0: 0.9, x1: 2.3, y0: 6.55, y1: 6.72, z0: -0.14, z1: 0.14, color: C.hydraulicOil, glow: true, line: 0.6 }, "s01b-pipe", env));

  // Rotation arrow + untextured world plaque via affineTo
  pushWorldArrow(nodes, cs, v(-1.6, 7.5, -1.6), v(0.2, 7.5, -2.3), C.forceRotation, "s01b-arr", 10);
  const oilCard = worldCard(
    cs,
    v(-2.2, 6.22, -1.65),
    v(2.6, 0, 0.95),
    v(0, -0.92, 0),
    "s01b-card",
    plaqueCard("LAPISAN OLI", "Piringan Besi · Gesekan Nyaris Nol", { accent: C.oilGlow, titleSize: 23, subSize: 12 }),
    -1.2,
  );
  if (oilCard) nodes.push(oilCard);

  return { nodes, ground, background: bg };
}

// ========================================================================= S02: Lokasi Jalan Ahmad Yani & Uji Malam 27 Juli 1988
export function buildS02World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];

  if (shotId === "S02a") {
    const env: Env = { mode: "room", light: norm(v(-0.3, 0.9, -0.4)), warm: C.sunLight, warmAmt: 0.08 };
    ground.push(...daySky(cs, absFrame, DAY_SUN, "s02-sky"));

    // Room floor & plaster wall with real window opening showing daySky
    ground.push(texturedQuad(cs, [v(-2, 0, -4), v(8, 0, -4), v(8, 0, 4), v(-2, 0, 4)], C.concreteMid, ["patches"], "s02-flr", 5));
    // Back wall sections around window (z = 2.4)
    nodes.push(box(cs, { x0: -2, x1: 8, y0: 0, y1: 1.05, z0: 2.3, z1: 2.6, color: C.mapPaper, tex: true }, "s02-wb", env));
    nodes.push(box(cs, { x0: -2, x1: 1.6, y0: 1.05, y1: 3.4, z0: 2.3, z1: 2.6, color: C.mapPaper, tex: true }, "s02-wl", env));
    nodes.push(box(cs, { x0: 4.8, x1: 8, y0: 1.05, y1: 3.4, z0: 2.3, z1: 2.6, color: C.mapPaper, tex: true }, "s02-wr", env));
    nodes.push(box(cs, { x0: -2, x1: 8, y0: 2.9, y1: 3.8, z0: 2.3, z1: 2.6, color: C.mapPaper, tex: true }, "s02-wt", env));

    // Wooden drafting desk (y = 0.78m) with wood texture + fabric runner cloth
    const deskTop = [v(1.65, 0.78, -1.55), v(4.45, 0.78, -1.55), v(4.45, 0.78, 0.85), v(1.65, 0.78, 0.85)];
    nodes.push({
      d: 3.2,
      el: <g key="s02-desk-top">{texturedQuad(cs, deskTop, C.woodDesk, ["wood"], "s02-dtop", 41, 3)}</g>,
    });
    nodes.push(box(cs, { x0: 1.65, x1: 4.45, y0: 0.66, y1: 0.78, z0: -1.55, z1: 0.85, color: C.woodDark }, "s02-dside", env));
    for (const [lx, lz, i] of [
      [1.82, -1.38, 0],
      [4.28, -1.38, 1],
      [1.82, 0.68, 2],
      [4.28, 0.68, 3],
    ] as const) {
      nodes.push(box(cs, { x0: lx - 0.06, x1: lx + 0.06, y0: 0, y1: 0.66, z0: lz - 0.06, z1: lz + 0.06, color: C.woodDark }, `s02-leg${i}`, env));
    }
    // Crimson fabric drape strip on left desk edge (satisfies fabric texture!)
    const clothPts = [v(1.68, 0.79, -1.50), v(2.12, 0.79, -1.50), v(2.12, 0.79, 0.80), v(1.68, 0.79, 0.80)];
    nodes.push({
      d: 3.05,
      el: <g key="s02-cloth">{texturedQuad(cs, clothPts, C.clothAccent, ["fabric"], "s02-clt", 53, 2)}</g>,
    });

    // Rolled blueprint tube at far desk corner
    const roll = cylinder(cs, env, v(4.18, 0, 0.55), 0.08, 0.79, 1.32, C.mapPaper, "s02-roll", { top: C.accent, seg: 12 });
    if (roll) nodes.push(roll);

    // Jakarta Timur – Tanjung Priok map laid flat on desk via affineTo (upper-middle of desk, clear of caption band)
    const pinPulse = (absFrame % 36) / 36;
    const mapNode = worldCard(
      cs,
      v(2.16, 0.8, 0.72),
      v(1.88, 0, 0),
      v(0, 0, -1.18),
      "s02-map",
      jakartaMapArt(pinPulse),
      -0.4,
    );
    if (mapNode) nodes.push(mapNode);

    // Inventor name card standing cleanly at the far edge of the desk (100% inside frame & above map!)
    const cardPop = smooth(shotLocalFrame, 8, 28);
    const invCard = worldCard(
      cs,
      v(2.38, 1.74, 0.86),
      v(1.86 * (0.9 + 0.1 * cardPop), 0, 0),
      v(0, -0.64 * (0.9 + 0.1 * cardPop), 0),
      "s02-inventor",
      plaqueCard("Ir. Tjokorda Raka Sukawati", "Penemu Teknik Sosrobahu · 1988", { accent: C.accent, titleSize: 16.5, subSize: 11.5 }),
      -0.6,
    );
    if (invCard) nodes.push(invCard);

    return { nodes, ground, background: C.skyTop };
  }

  // S02b: Historic floodlit night test (27 Juli 1988) — 22m beam up to 480 tons rotating to 90°!
  const env: Env = {
    mode: "sun",
    light: NIGHT_LIGHT,
    warm: C.floodlightBeam,
    fog: { near: 40, span: 50, max: 0.48, color: C.nightSkyTop },
  };
  const nightBg = C.nightSkyTop;
  ground.push(
    <rect key="s02b-sky" x={-200} y={-200} width={1480} height={2320} fill="url(#s02b-ng)" />,
  );
  const defs = (
    <linearGradient id="s02b-ng" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.panelNight} />
      <stop offset="0.55" stopColor={C.nightSkyTop} />
      <stop offset="1" stopColor={C.nightSkyLow} />
    </linearGradient>
  );

  buildCorridorGround(ground, cs, env, { zMin: -42, zMax: 68, night: true, keyPrefix: "s02b" });
  pushJakartaSkyline(nodes, cs, env, "s02b", true);

  // Two site floodlight towers casting warm cones onto the hero pier at z = 14 (clear of plaques)
  for (const [fx, fz, fi] of [
    [-11.8, 4.0, 0],
    [12.4, 4.0, 1],
  ] as const) {
    nodes.push(box(cs, { x0: fx - 0.25, x1: fx + 0.25, y0: 0.25, y1: 12.2, z0: fz - 0.25, z1: fz + 0.25, color: C.scaffoldSteel }, `s02b-flp${fi}`, env));
    nodes.push(box(cs, { x0: fx - 0.9, x1: fx + 0.9, y0: 12.0, y1: 12.9, z0: fz - 0.5, z1: fz + 0.5, color: C.floodlightBeam, glow: true }, `s02b-flh${fi}`, env));
    // Soft translucent floodlight cone toward pier top
    pushFlatNode(
      nodes,
      cs,
      [v(fx, 12.4, fz), v(fx > 0 ? 9.5 : -9.5, 7.0, 14.0), v(fx > 0 ? -4.0 : 4.0, 6.2, 14.0)],
      C.floodlightBeam,
      `s02b-cone${fi}`,
      0,
      0.16,
    );
  }

  // Night traffic moving smoothly underneath without modulo wrap jumps
  const nShift = shotLocalFrame * 0.16;
  pushCar(nodes, cs, env, -7.8, -10 + nShift, C.carBlue, "s02b-c1", 1, false, true);
  pushCar(nodes, cs, env, -4.4, 4 + nShift * 0.85, C.carCream, "s02b-c2", 1, false, true);
  pushCar(nodes, cs, env, 5.2, 38 - nShift, C.carRed, "s02b-c3", -1, false, true);

  // Hero 22m / 480 ton pier head completing its historic 90° rotation under floodlights
  const nightAngle = 10 + smooth(shotLocalFrame, 8, 175) * 80;
  pushSosrobahuPier(nodes, cs, env, 0, 14.0, nightAngle, "s02b-pier", { oilGlowAmt: 1, showArc: true });

  // World plaques: 27 Juli 1988 + 22 Meter · Hingga 480 Ton (cleanly separated & above floodlights)
  const dateBoard = worldCard(
    cs,
    v(-12.2, 16.4, 13.5),
    v(10.6, 0, 0),
    v(0, -3.5, 0),
    "s02b-date",
    plaqueCard("27 JULI 1988", "Uji Putar Pertama · Jakarta", { accent: C.accent, bg: C.panelNight, titleSize: 22, subSize: 13 }),
    -3,
  );
  if (dateBoard) nodes.push(dateBoard);

  const scaleBoard = worldCard(
    cs,
    v(0.2, 16.4, 13.5),
    v(11.6, 0, 0),
    v(0, -3.5, 0),
    "s02b-scale",
    plaqueCard("22 METER · 480 TON", "Balok Kepala Tiang Beton", { accent: C.oilGlow, bg: C.panelNight, titleSize: 20, subSize: 13 }),
    -3,
  );
  if (scaleBoard) nodes.push(scaleBoard);

  return { nodes, ground, background: nightBg, defs };
}

// ========================================================================= S03: Ancaman — Macet Tanjung Priok & Perancah Menutup Jalan
export function buildS03World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const env: Env = {
    mode: "sun",
    light: norm(v(0.25, 0.8, -0.5)),
    warm: C.nightSkyLow,
    fog: { near: 36, span: 44, max: 0.5, color: C.nightSkyLow },
  };
  const defs = (
    <linearGradient id="s03-ov" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.panelNight} />
      <stop offset="0.55" stopColor={C.nightSkyLow} />
      <stop offset="1" stopColor={C.concreteMid} />
    </linearGradient>
  );
  ground.push(<rect key="s03-sky" x={-200} y={-200} width={1480} height={2320} fill="url(#s03-ov)" />);
  buildCorridorGround(ground, cs, env, { zMin: -36, zMax: 66, night: true, keyPrefix: "s03" });
  pushJakartaSkyline(nodes, cs, env, "s03", true);

  if (shotId === "S03a") {
    // Bumper-to-bumper trucks & cars creeping continuously (zero wrap jump) toward Pelabuhan Tanjung Priok
    const creep = shotLocalFrame * 0.03;
    pushTruck(nodes, cs, env, -7.6, -4 + creep, C.truckGreen, "s03a-t1", true);
    pushTruck(nodes, cs, env, -7.6, 10 + creep, C.carBlue, "s03a-t2", true);
    pushCar(nodes, cs, env, -4.0, -7 + creep, C.carRed, "s03a-c1", 1, true);
    pushCar(nodes, cs, env, -4.0, 1 + creep, C.carCream, "s03a-c2", 1, true);
    pushCar(nodes, cs, env, -4.0, 9 + creep, C.carBlue, "s03a-c3", 1, true);
    pushTruck(nodes, cs, env, 5.4, 4 - creep * 0.6, C.carRed, "s03a-t3", true);
    pushCar(nodes, cs, env, 8.8, -4 - creep * 0.6, C.carCream, "s03a-c4", -1, true);
    pushCar(nodes, cs, env, 8.8, 12 - creep * 0.6, C.carBlue, "s03a-c5", -1, true);

    // Overhead highway gantry with green sign: Pelabuhan Tanjung Priok
    nodes.push(box(cs, { x0: -12.0, x1: -11.3, y0: 0.25, y1: 8.4, z0: 14.5, z1: 15.2, color: C.scaffoldSteel }, "s03a-gp1", env));
    nodes.push(box(cs, { x0: 11.3, x1: 12.0, y0: 0.25, y1: 8.4, z0: 14.5, z1: 15.2, color: C.scaffoldSteel }, "s03a-gp2", env));
    nodes.push(box(cs, { x0: -12.0, x1: 12.0, y0: 7.7, y1: 8.4, z0: 14.5, z1: 15.2, color: C.scaffoldSteel }, "s03a-gb", env));

    const gantrySign = worldCard(
      cs,
      v(-7.6, 9.6, 14.3),
      v(15.2, 0, 0),
      v(0, -4.6, 0),
      "s03a-sign",
      plaqueCard("PELABUHAN TANJUNG PRIOK ↑", "Jalur Arteri Logistik Padat", { accent: C.text, bg: C.tollGreen, titleSize: 16, subSize: 13 }),
      -1,
    );
    if (gantrySign) nodes.push(gantrySign);

    return { nodes, ground, background: C.nightSkyLow, defs };
  }

  // S03b: Conventional transverse scaffolding dropping down to close all lanes!
  const drop = smooth(shotLocalFrame, 4, 34);
  const scafY = (1 - drop) * 8.5;

  // Massive scaffolding grid spanning x = -11..+11 at z = 6..9
  for (const sx of [-10.0, -6.0, -2.0, 2.0, 6.0, 10.0]) {
    nodes.push(
      box(cs, { x0: sx - 0.18, x1: sx + 0.18, y0: scafY, y1: scafY + 7.6, z0: 5.8, z1: 6.16, color: C.scaffoldSteel }, `s03b-sp${sx}`, env),
    );
  }
  for (const sy of [2.4, 4.8, 7.2]) {
    nodes.push(
      box(cs, { x0: -10.4, x1: 10.4, y0: scafY + sy, y1: scafY + sy + 0.28, z0: 5.75, z1: 6.25, color: C.scaffoldSteel }, `s03b-sh${sy}`, env),
    );
  }
  // Formwork concrete beam cast transversely on top of scaffolding
  nodes.push(
    box(cs, { x0: -10.8, x1: 10.8, y0: scafY + 7.4, y1: scafY + 9.2, z0: 5.0, z1: 7.4, color: C.concreteMid, tex: true }, "s03b-form", env),
  );

  // Red-white road closure barricades across both carriageways
  for (const [bx, bi] of [
    [-8.2, 0],
    [-4.2, 1],
    [4.2, 2],
    [8.2, 3],
  ] as const) {
    nodes.push(
      box(cs, { x0: bx - 1.5, x1: bx + 1.5, y0: 0.25, y1: 1.25, z0: 1.8, z1: 2.3, color: bi % 2 === 0 ? C.barrierRed : C.barrierWhite }, `s03b-bar${bi}`, env),
    );
  }

  // Flashing red beacon lights on barricade
  const blink = Math.sin(absFrame * 0.45) > 0;
  if (blink) {
    nodes.push(box(cs, { x0: -0.6, x1: 0.6, y0: 1.35, y1: 2.1, z0: 1.75, z1: 2.35, color: C.taillightRed, glow: true }, "s03b-bcn", env));
  }

  // Stopped traffic queue behind barricades
  pushCar(nodes, cs, env, -4.6, -5.2, C.carRed, "s03b-c1", 1, true);
  pushTruck(nodes, cs, env, -8.2, -7.8, C.truckGreen, "s03b-t1", true);
  pushCar(nodes, cs, env, 4.4, -4.8, C.carBlue, "s03b-c2", 1, true);
  pushCar(nodes, cs, env, 8.0, -9.2, C.carCream, "s03b-c3", 1, true);

  // Big bold warning sign: JALAN TERTUTUP (cleanly in front of scaffolding, 0 clipping)
  const stopCard = worldCard(
    cs,
    v(-6.6, 6.6, 4.8),
    v(13.2, 0, 0),
    v(0, -4.1, 0),
    "s03b-stop",
    plaqueCard("✕ JALAN TERTUTUP", "Perancah Melintang Memperparah Macet", { accent: C.barrierWhite, bg: C.barrierRed, titleSize: 20, subSize: 10.5 }),
    -2.5,
  );
  if (stopCard) nodes.push(stopCard);

  return { nodes, ground, background: C.nightSkyLow, defs };
}

// ========================================================================= S04: Rahasia — Piring Berminyak, Cor Sejajar, LPBH 80 cm & Putar 90°
export function buildS04World(ctx: PovRenderContext): PovSceneResult {
  const { cs, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];

  if (shotId === "S04a") {
    // Analogy bench: heavy ceramic plate gliding effortlessly on golden oil film!
    const env: Env = { mode: "room", light: norm(v(-0.3, 0.9, -0.4)), warm: C.oilGlow, warmAmt: 0.1 };
    const bg = C.panelNight;
    ground.push(texturedQuad(cs, [v(-2, 0, -4), v(8, 0, -4), v(8, 0, 4), v(-2, 0, 4)], C.panelNight, ["patches"], "s04a-flr", 7));
    nodes.push(box(cs, { x0: -2, x1: 8, y0: 0, y1: 3.6, z0: 2.2, z1: 2.6, color: C.nightSkyTop, tex: true }, "s04a-wall", env));

    // Wood bench + fabric strip
    const benchTop = [v(1.65, 0.78, -1.55), v(4.45, 0.78, -1.55), v(4.45, 0.78, 0.85), v(1.65, 0.78, 0.85)];
    nodes.push({
      d: 3.2,
      el: <g key="s04a-top">{texturedQuad(cs, benchTop, C.woodDesk, ["wood"], "s04a-bt", 61, 3)}</g>,
    });
    nodes.push(box(cs, { x0: 1.65, x1: 4.45, y0: 0.66, y1: 0.78, z0: -1.55, z1: 0.85, color: C.woodDark }, "s04a-bs", env));
    nodes.push({
      d: 3.05,
      el: (
        <g key="s04a-clt">
          {texturedQuad(cs, [v(1.68, 0.79, -1.5), v(2.1, 0.79, -1.5), v(2.1, 0.79, 0.8), v(1.68, 0.79, 0.8)], C.clothAccent, ["fabric"], "s04a-fb", 63, 2)}
        </g>
      ),
    });

    // Golden oil puddle on wood table
    const puddle = cylinder(cs, env, v(3.05, 0, -0.32), 0.68, 0.785, 0.805, C.hydraulicOil, "s04a-oil", { top: C.oilGlow, seg: 20, glow: true, line: 0.4 });
    if (puddle) nodes.push(puddle);

    // Ceramic plate gliding smoothly in an easy arc on top of the oil!
    const glideP = smooth(shotLocalFrame, 10, 95);
    const px = 2.86 + Math.sin(glideP * Math.PI * 1.4) * 0.34;
    const pz = -0.34 + Math.cos(glideP * Math.PI * 1.2) * 0.14;
    const plateBase = cylinder(cs, env, v(px, 0, pz), 0.42, 0.81, 0.90, C.plateShadow, "s04a-pb", { top: C.plateCeramic, seg: 20 });
    if (plateBase) nodes.push(plateBase);
    const plateRim = cylinder(cs, env, v(px, 0, pz), 0.31, 0.90, 0.93, C.plateCeramic, "s04a-pr", { top: C.plateCeramic, seg: 20, line: 0.5 });
    if (plateRim) nodes.push(plateRim);

    // Motion arrow showing effortless glide
    pushWorldArrow(nodes, cs, v(px - 0.55, 0.96, pz), v(px + 0.55, 0.96, pz + 0.12), C.forceRotation, "s04a-arr", 8);

    // Standing tabletop sign behind plate (100% inside safe area & clear of caption band!)
    const card = worldCard(
      cs,
      v(2.44, 1.72, 0.74),
      v(1.80, 0, 0),
      v(0, -0.62, 0),
      "s04a-card",
      plaqueCard("PIRING + MINYAK", "Meluncur Ringan · Gesekan Nyaris Nol", { accent: C.oilGlow, bg: C.panelNight, titleSize: 20, subSize: 11.5 }),
      -0.6,
    );
    if (card) nodes.push(card);

    return { nodes, ground, background: bg };
  }

  if (shotId === "S04b") {
    // Pier head cast PARALLEL (0°) to the road over the narrow median while traffic flows freely!
    const env: Env = { mode: "sun", light: NIGHT_LIGHT, warm: C.forcePressure, fog: { near: 40, span: 48, max: 0.42, color: C.nightSkyTop } };
    const defs = (
      <linearGradient id="s04b-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={C.panelNight} />
        <stop offset="1" stopColor={C.nightSkyTop} />
      </linearGradient>
    );
    ground.push(<rect key="s04b-sky" x={-200} y={-200} width={1480} height={2320} fill="url(#s04b-bg)" />);
    buildCorridorGround(ground, cs, env, { zMin: -36, zMax: 66, night: true, keyPrefix: "s04b" });
    pushJakartaSkyline(nodes, cs, env, "s04b", true);

    const tShift = shotLocalFrame * 0.22;
    pushCar(nodes, cs, env, -7.8, -12 + tShift, C.carRed, "s04b-c1", 1, false, true);
    pushCar(nodes, cs, env, -4.4, 6 + tShift * 0.85, C.carBlue, "s04b-c2", 1, false, true);
    pushCar(nodes, cs, env, 4.6, 34 - tShift, C.carCream, "s04b-c3", -1, false, true);
    pushCar(nodes, cs, env, 8.2, 18 - tShift * 0.85, C.carRed, "s04b-c4", -1, false, true);

    // Parallel-cast beam (0°) aligned directly over the median!
    pushSosrobahuPier(nodes, cs, env, 0, 8.0, 0, "s04b-pier", { oilGlowAmt: 0.65, highlightDisc: true });

    const label = worldCard(
      cs,
      v(-9.6, 13.8, 8.0),
      v(12.6, 0, 0),
      v(0, -4.1, 0),
      "s04b-card",
      plaqueCard("DICOR SEJAJAR JALAN", "Di Atas 2 Piringan Besi 80 cm", { accent: C.forcePressure, bg: C.panelNight, titleSize: 19, subSize: 13 }),
      -3,
    );
    if (label) nodes.push(label);

    return { nodes, ground, background: C.nightSkyTop, defs };
  }

  if (shotId === "S04c") {
    // 3D Cutaway of the 80cm LPBH cast-iron discs + hydraulic oil lift + pressure gauge hitting 78 kg/cm²!
    const env: Env = { mode: "room", light: norm(v(0.4, 0.85, -0.4)), warm: C.oilGlow, warmAmt: 0.12 };
    const bg = C.panelNight;
    ground.push(
      texturedQuad(cs, [v(-14, 0, 8), v(14, 0, 8), v(14, 15, 8), v(-14, 15, 8)], mixHex(C.panelNight, C.nightSkyTop, 0.5), ["plaster"], "s04c-bg", 71),
    );

    const pressP = smooth(shotLocalFrame, 4, 42);
    const pressure = 14 + pressP * 64; // rises smoothly and locks at 78 kg/cm²!
    const lift = pressP * 0.22; // exaggerated clear visual lift of upper disc & concrete beam

    // Pier column below
    nodes.push(box(cs, { x0: -1.15, x1: 1.15, y0: 2.0, y1: 5.95, z0: -1.15, z1: 1.15, color: C.concreteMid, tex: true }, "s04c-col", env));
    // Lower cast-iron disc (80cm FCD-50)
    const bot = cylinder(cs, env, v(0, 0, 0), 1.05, 5.95, 6.26, C.ironDiscDark, "s04c-db", { top: C.ironDiscMid, seg: 22 });
    if (bot) nodes.push(bot);
    // Rubber perimeter seal
    const seal = cylinder(cs, env, v(0, 0, 0), 1.08, 6.24, 6.32 + lift * 0.3, C.rubberSeal, "s04c-seal", { top: C.rubberSeal, seg: 22, line: 0.5 });
    if (seal) nodes.push(seal);
    // Pressurized hydraulic oil chamber glowing gold!
    const oil = cylinder(cs, env, v(0, 0, 0), 1.02, 6.26, 6.38 + lift, mixHex(C.hydraulicOil, C.oilGlow, pressP * 0.65), "s04c-oil", {
      top: C.oilGlow,
      seg: 22,
      glow: true,
      line: 0.5,
    });
    if (oil) nodes.push(oil);
    // Upper cast-iron disc lifted on oil film
    const top = cylinder(cs, env, v(0, 0, 0), 1.05, 6.38 + lift, 6.68 + lift, C.ironDiscLight, "s04c-dt", { top: C.ironDiscLight, seg: 22 });
    if (top) nodes.push(top);
    // Concrete pier head resting on upper disc, starting to turn smoothly
    const turnC = smooth(shotLocalFrame, 44, 80) * 32;
    const xf = rotY(0, 0, (turnC * Math.PI) / 180);
    nodes.push(box(cs, { x0: -1.4, x1: 1.4, y0: 6.68 + lift, y1: 8.1 + lift, z0: -4.2, z1: 4.2, color: C.concreteLight, tex: true, xf }, "s04c-beam", env));

    // Upward Pascal hydraulic pressure arrows
    if (pressP > 0.2) {
      pushWorldArrow(nodes, cs, v(-0.7, 5.7, -1.1), v(-0.7, 6.55 + lift, -1.1), C.forcePressure, "s04c-a1", 8);
      pushWorldArrow(nodes, cs, v(0.7, 5.7, -1.1), v(0.7, 6.55 + lift, -1.1), C.forcePressure, "s04c-a2", 8);
    }

    // Hydraulic feed pipe + Pressure Gauge Panel (`78 kg/cm²`) via affineTo!
    nodes.push(box(cs, { x0: -2.4, x1: -1.0, y0: 6.24, y1: 6.38, z0: -0.1, z1: 0.1, color: C.hydraulicOil, glow: true, line: 0.5 }, "s04c-pipe", env));
    const gaugeNode = worldCard(
      cs,
      v(-2.7, 7.25, -0.35),
      v(1.25, 0, -0.95),
      v(0, -1.55, 0),
      "s04c-gauge",
      pressureGaugeArt(pressure),
      -1.2,
    );
    if (gaugeNode) nodes.push(gaugeNode);

    const specTag = worldCard(
      cs,
      v(-1.12, 5.95, -1.72),
      v(1.62, 0, -0.82),
      v(0, -0.68, 0),
      "s04c-tag",
      plaqueCard("LPBH · 80 cm", "Hukum Pascal · Oli Bertekanan", { accent: C.forcePressure, bg: C.panel, titleSize: 20, subSize: 11 }),
      -1.5,
    );
    if (specTag) nodes.push(specTag);

    return { nodes, ground, background: bg };
  }

  // S04d: Smooth 90° rotation over live moving traffic + mini academic citation card!
  const env: Env = { mode: "sun", light: NIGHT_LIGHT, warm: C.forcePressure, fog: { near: 42, span: 48, max: 0.42, color: C.nightSkyTop } };
  const defs = (
    <linearGradient id="s04d-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.panelNight} />
      <stop offset="1" stopColor={C.nightSkyTop} />
    </linearGradient>
  );
  ground.push(<rect key="s04d-sky" x={-200} y={-200} width={1480} height={2320} fill="url(#s04d-bg)" />);
  buildCorridorGround(ground, cs, env, { zMin: -36, zMax: 66, night: true, keyPrefix: "s04d" });
  pushJakartaSkyline(nodes, cs, env, "s04d", true);

  const tShift = shotLocalFrame * 0.24;
  pushCar(nodes, cs, env, -7.8, -12 + tShift, C.carRed, "s04d-c1", 1, false, true);
  pushCar(nodes, cs, env, -4.4, 6 + tShift * 0.85, C.carBlue, "s04d-c2", 1, false, true);
  pushCar(nodes, cs, env, 4.6, 32 - tShift, C.carCream, "s04d-c3", -1, false, true);
  pushCar(nodes, cs, env, 8.2, 16 - tShift * 0.85, C.carRed, "s04d-c4", -1, false, true);

  // Full smooth 0° -> 90° rotation!
  const turnAngle = smooth(shotLocalFrame, 4, 84) * 90;
  pushSosrobahuPier(nodes, cs, env, 0, 6.0, turnAngle, "s04d-pier", { oilGlowAmt: 1, showArc: true });

  const doneCard = worldCard(
    cs,
    v(-9.6, 15.6, 6.0),
    v(12.2, 0, 0),
    v(0, -3.9, 0),
    "s04d-card",
    plaqueCard("PUTAR 90° MULUS", "Jalan Bawah Tetap Mengalir", { accent: C.oilGlow, bg: C.panelNight, titleSize: 21, subSize: 13 }),
    -3,
  );
  if (doneCard) nodes.push(doneCard);

  // Small academic citation card via affineTo (neatly between main plaque and beam, clear of caption band)
  const citeCard = worldCard(
    cs,
    v(-9.6, 11.3, 6.0),
    v(10.6, 0, 0),
    v(0, -1.9, 0),
    "s04d-cite",
    plaqueCard("Sumber: ITB · UGM · UB · Kompas", "", { accent: C.textSecondary, bg: C.panel, titleSize: 15, w: 280, h: 52 }),
    -3,
  );
  if (citeCard) nodes.push(citeCard);

  return { nodes, ground, background: C.nightSkyTop, defs };
}

// ========================================================================= S05: Warisan — Paten Internasional, Manila–Kuala Lumpur & Tol Wiyoto Wiyono
export function buildS05World(ctx: PovRenderContext): PovSceneResult {
  const { cs, absFrame, shotId, shotLocalFrame } = ctx;
  const nodes: Node[] = [];
  const ground: React.ReactNode[] = [];
  const env: Env = {
    mode: "sun",
    light: GOLD_SUN,
    warm: C.sunLight,
    fog: { near: 46, span: 54, max: 0.44, color: C.goldSkyLow },
  };
  const defs = (
    <linearGradient id="s05-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.goldSkyTop} />
      <stop offset="0.58" stopColor={C.goldSkyLow} />
      <stop offset="1" stopColor={C.sunLight} />
    </linearGradient>
  );
  ground.push(<rect key="s05-sky" x={-200} y={-200} width={1480} height={2320} fill="url(#s05-gold)" />);
  // Warm golden twilight sun disc
  ground.push(<circle key="s05-sun" cx={240} cy={430} r={160} fill={C.sunLight} opacity={0.45} />);

  buildCorridorGround(ground, cs, env, { zMin: -46, zMax: 72, keyPrefix: "s05" });
  pushJakartaSkyline(nodes, cs, env, "s05");

  // Completed row of Sosrobahu piers supporting the continuous elevated highway deck!
  for (const [pz, pi] of [
    [2.0, 0],
    [22.0, 1],
    [42.0, 2],
  ] as const) {
    pushSosrobahuPier(nodes, cs, env, 0, pz, 90, `s05-p${pi}`, { oilGlowAmt: 0 });
  }
  // Elevated toll highway deck slab spanning all piers (y = 8.95..9.85)
  nodes.push(
    box(cs, { x0: -9.8, x1: 9.8, y0: 8.95, y1: 9.85, z0: -12.0, z1: 54.0, color: C.concreteLight, tex: true, line: 0.9 }, "s05-deck", env),
  );
  // Highway safety parapets on top deck
  nodes.push(box(cs, { x0: -9.8, x1: -9.2, y0: 9.85, y1: 10.65, z0: -12.0, z1: 54.0, color: C.concreteMid }, "s05-parl", env));
  nodes.push(box(cs, { x0: 9.2, x1: 9.8, y0: 9.85, y1: 10.65, z0: -12.0, z1: 54.0, color: C.concreteMid }, "s05-parr", env));

  // Smooth continuous traffic flowing on BOTH lower arterial road and upper elevated deck (zero wrap jump)
  const fShift = ctx.localFrame * 0.14;
  pushCar(nodes, cs, env, -7.4, -14 + fShift, C.carBlue, "s05-bc1", 1);
  pushCar(nodes, cs, env, 5.2, 38 - fShift, C.carRed, "s05-bc2", -1);
  for (const [ux, uz, col, idx] of [
    [-4.8, -6 + fShift, C.carRed, 0],
    [4.6, 40 - fShift, C.carCream, 1],
  ] as const) {
    nodes.push(
      box(cs, { x0: ux - 0.9, x1: ux + 0.9, y0: 10.0, y1: 11.2, z0: uz - 1.9, z1: uz + 1.9, color: col, line: 0.6 }, `s05-tc${idx}`, env),
    );
  }

  if (shotId === "S05a") {
    // Sidewalk technician + wood crate + fabric pennant + patent & international badges!
    pushSidewalkSiteProps(nodes, cs, env, -5.0, -14.8, absFrame, "s05-site");
    for (const [gx, gz, i] of [
      [-1.0, -14.0, 0],
      [0.9, -11.0, 1],
      [-0.8, -6.0, 2],
    ] as const) {
      const g = worldGrassTuft(cs, v(gx, 0.24, gz), 0.7, `s05-gr${i}`);
      if (g) nodes.push(g);
    }

    const techPos = v(-3.2, 0.25, -14.0);
    const fFrom: Facing = { x: 0.65, z: 0.76 };
    const fTo: Facing = { x: -0.35, z: -0.94 };
    const tP = smooth(shotLocalFrame, 28, 52);
    const prevTP = smooth(Math.max(0, shotLocalFrame - 1), 28, 52);
    const face = faceTurn(fFrom, fTo, tP);
    const prevFace = shotLocalFrame > 0 ? faceTurn(fFrom, fTo, prevTP) : undefined;
    ground.push(feetShadow(cs, env, techPos, "s05-sh"));
    const tech = figure(
      cs,
      techPos,
      face,
      { kind: "kamu", tilt: -6, bob: Math.sin(absFrame * 0.08) * 3 },
      "s05-tech",
      hardHatExtra,
      1,
      prevFace,
    );
    if (tech) nodes.push(tech);

    const patCard = worldCard(
      cs,
      v(-2.8, 8.2, -3.5),
      v(9.2, 0, 0),
      v(0, -2.9, 0),
      "s05-pat",
      plaqueCard("PATEN INTERNASIONAL", "Jepang 1992 · Malaysia · Filipina · RI 1995", { accent: C.accent, bg: C.panelGold, titleSize: 19, subSize: 11 }),
      -3,
    );
    if (patCard) nodes.push(patCard);

    const cityCard = worldCard(
      cs,
      v(-2.8, 5.0, -3.5),
      v(9.2, 0, 0),
      v(0, -2.5, 0),
      "s05-cities",
      plaqueCard("MANILA & KUALA LUMPUR", "Dipakai di Jalan Layang Dunia", { accent: C.sunLight, bg: C.panel, titleSize: 18, subSize: 12 }),
      -3,
    );
    if (cityCard) nodes.push(cityCard);
  } else {
    // Extra side buildings along right horizon so wide golden pull-back feels grounded & full
    nodes.push(
      box(cs, { x0: 24, x1: 36, y0: 0.25, y1: 11, z0: 20, z1: 36, color: C.concreteMid, win: { rows: 3, cols: 3, color: C.sunLight }, line: 0.6 }, "s05b-side1", env),
    );
    nodes.push(
      box(cs, { x0: 24, x1: 38, y0: 0.25, y1: 14, z0: 38, z1: 54, color: C.concreteLight, win: { rows: 4, cols: 3, color: C.sunLight }, line: 0.6 }, "s05b-side2", env),
    );
    // S05b: Golden twilight pull-back revealing Tol Wiyoto Wiyono legacy banner!
    const banner = worldCard(
      cs,
      v(-11.5, 16.6, 12.0),
      v(18.5, 0, 0),
      v(0, -5.2, 0),
      "s05-banner",
      plaqueCard("TOL WIYOTO WIYONO", "Warisan Teknik Putar Sosrobahu · 1988", { accent: C.sunLight, bg: C.tollGreen, titleSize: 20, subSize: 12 }),
      -3,
    );
    if (banner) nodes.push(banner);
  }

  return { nodes, ground, background: C.goldSkyTop, defs };
}
