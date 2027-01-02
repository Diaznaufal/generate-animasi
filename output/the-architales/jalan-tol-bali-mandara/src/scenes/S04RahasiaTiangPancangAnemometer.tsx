import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { type Env, type Node } from "../pov/engine";
import {
  citationCard,
  plaqueGraphic,
  pushAnemometerMast,
  pushTollBarrier,
  pushTollOfficer,
  pushWindFlag,
  pushWindStreaks,
  worldBoard,
} from "../pov/BenoaProps";
import {
  buildPileCutawayWorld,
  buildStiltAnalogyWorld,
  buildUnderdeckPilesWorld,
  pushCoastalSky,
  pushSeaTollDeck,
  pushTelukBenoaSea,
} from "../pov/BenoaWorlds";
import { v } from "../pov/proj";
import { PovScene } from "./PovScene";

const C = T.c;
const SCENE_ID = "S04_Rahasia_TiangPancangAnemometer";
const clk = sceneClock(SCENE_ID);

export const S04RahasiaTiangPancangAnemometer: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId={SCENE_ID}
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId, shotLocalFrame, fx }) => {
      const sun = v(0.32, 0.65, 0.68);
      if (shotId === "S04a") {
        // S04a: Coastal stilt-house analogy (Rumah Panggung Pesisir)
        const env: Env = { mode: "room", light: v(0.25, 0.88, -0.35), warm: C.coatingCyan, warmAmt: 0.08, fx };
        const { ground, nodes } = buildStiltAnalogyWorld(cs, env, absFrame);
        const plaque = worldBoard(
          cs,
          v(-1.45, 3.68, 0.2),
          v(2.9, 0, 0),
          v(0, -0.95, 0),
          "s04a-stilt-sign",
          plaqueGraphic("RUMAH PANGGUNG", "Arus Bebas di Kolong", C.coatingCyan),
          interpolate(shotLocalFrame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );
        if (plaque) nodes.push(plaque);
        return { nodes, ground, background: C.panelNight };
      }

      if (shotId === "S04b") {
        // S04b: Under-deck forest of 13,991 spun concrete piles planted in 14 months over Teluk Benoa
        const env: Env = {
          mode: "sun",
          light: sun,
          warm: C.coatingCyan,
          fog: { near: 18, span: 75, max: 0.45, color: C.seaDeep },
          fx,
        };
        const { ground, nodes } = buildUnderdeckPilesWorld(cs, env, absFrame);
        const pop = interpolate(shotLocalFrame, [4, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const board = worldBoard(
          cs,
          v(-7.8, 9.5, -2.0),
          v(8.6, 0, 0),
          v(0, -3.1, 0),
          "s04b-piles-sign",
          plaqueGraphic("13.991 TIANG", "Dipancang dalam 14 Bulan", C.accent, "STRUKTUR PILE SLAB"),
          pop,
        );
        if (board) nodes.push(board);
        return { nodes, ground, background: C.seaDeep };
      }

      if (shotId === "S04c") {
        // S04c: Close-up 3D cutaway of glowing anti-corrosion coating on concrete pile repelling salt
        const env: Env = { mode: "room", light: v(0.3, 0.85, -0.4), warm: C.coatingCyan, warmAmt: 0.1, fx };
        const shieldP = interpolate(shotLocalFrame, [2, 26], [0.12, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const { ground, nodes } = buildPileCutawayWorld(cs, env, absFrame, shieldP);
        const board = worldBoard(
          cs,
          v(-1.55, 4.45, -0.2),
          v(3.15, 0, 0),
          v(0, -1.15, 0),
          "s04c-coat-sign",
          plaqueGraphic("ANTIKOROSI", "Tolak Garam & Biota Laut", C.coatingShield, "LAPISAN PELINDUNG"),
          interpolate(shotLocalFrame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );
        if (board) nodes.push(board);
        return { nodes, ground, background: C.seaDeep };
      }

      // S04d: Analytical toll gate — officer, spinning anemometer, live 40/80 km/h gauge, closing barriers & source card
      const env: Env = {
        mode: "sun",
        light: sun,
        warm: C.coatingCyan,
        fog: { near: 26, span: 95, max: 0.42, color: C.nightSkyTop },
        fx,
      };
      const ground: React.ReactNode[] = [];
      const nodes: Node[] = [];
      pushCoastalSky(ground, cs, absFrame, "analytical", sun);
      pushTelukBenoaSea(ground, cs, absFrame, -2.2, "analytical");
      pushSeaTollDeck(nodes, ground, cs, env, {
        deckY: 0,
        seaY: -2.2,
        zMin: -18,
        zMax: 30,
        showPiles: true,
        showTollGate: true,
      });

      // Timings tied to spoken words "puluh" (40 km/h) and "delapan" (80 km/h)
      const f40 = clk.word("puluh");
      const f80 = clk.word("delapan");
      const windSpeed = interpolate(localFrame, [f40 - 20, f40 + 4, f80 - 4, f80 + 18], [24, 48, 66, 86], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const motoClose = interpolate(localFrame, [f40 - 4, f40 + 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.3, 0, 0.2, 1),
      });
      const carClose = interpolate(localFrame, [f80 - 4, f80 + 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.3, 0, 0.2, 1),
      });

      // Officer smoothly turning head/body from anemometer to closing barriers over 16 frames (faceTurn)
      const turnAt = f40 - 8;
      const turnP = interpolate(localFrame, [turnAt, turnAt + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const prevTurnP = interpolate(localFrame - 1, [turnAt, turnAt + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      pushTollOfficer(nodes, ground, cs, env, v(-2.6, 0, -1.2), turnP, prevTurnP, "s04-officer");

      const alertCol = windSpeed >= 80 ? C.stopRed : windSpeed >= 40 ? C.warnAmber : C.coatingCyan;
      pushAnemometerMast(nodes, cs, env, v(-0.4, 0, 0.8), 4.2, absFrame * (0.28 + windSpeed * 0.004), "s04-anemo", alertCol);
      pushWindFlag(nodes, cs, env, v(5.8, 0, -0.6), absFrame, windSpeed / 60, "s04-flag");
      pushTollBarrier(nodes, cs, env, v(-1.6, 0, -1.8), -3.8, motoClose, "s04-moto-bar");
      pushTollBarrier(nodes, cs, env, v(5.0, 0, -1.8), -3.8, carClose, "s04-car-bar");
      pushWindStreaks(nodes, cs, absFrame, 1.4, [-4.0, 2.5], 6, "s04-wind", C.windStreak);

      // Live Anemometer threshold gauge panel mapped via affineTo in pixel units
      const gauge = worldBoard(
        cs,
        v(0.2, 4.15, -0.8),
        v(4.8, 0, 0),
        v(0, -2.65, 0),
        "s04-anemo-gauge",
        (w, h) => (
          <g>
            <rect x={4} y={4} width={w - 8} height={h - 8} rx={16} fill={C.panel} stroke={alertCol} strokeWidth={8} />
            <text x={w / 2} y={44} textAnchor="middle" fill={C.coatingCyan} fontFamily={T.font} fontWeight={900} fontSize={26}>
              SENSOR ANEMOMETER
            </text>
            <text x={w / 2} y={118} textAnchor="middle" fill={alertCol} fontFamily={T.font} fontWeight={900} fontSize={62}>
              {`${Math.round(windSpeed)} km/j`}
            </text>
            <rect x={32} y={140} width={w - 64} height={26} rx={12} fill={C.asphaltDark} />
            <rect x={32} y={140} width={(w - 64) * Math.min(1, windSpeed / 100)} height={26} rx={12} fill={alertCol} />
            <rect x={32} y={182} width={200} height={58} rx={12} fill={windSpeed >= 40 ? C.warnAmber : C.asphaltDark} />
            <text x={132} y={220} textAnchor="middle" fill={windSpeed >= 40 ? C.panel : C.textSecondary} fontFamily={T.font} fontWeight={900} fontSize={25}>
              40+: MOTOR
            </text>
            <rect x={w - 232} y={182} width={200} height={58} rx={12} fill={windSpeed >= 80 ? C.stopRed : C.asphaltDark} />
            <text x={w - 132} y={220} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={900} fontSize={25}>
              80+: MOBIL
            </text>
          </g>
        ),
        interpolate(shotLocalFrame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      );
      if (gauge) nodes.push(gauge);

      // Compact citation card placed cleanly below the gauge without overlapping barriers
      const cite = worldBoard(
        cs,
        v(0.2, 1.38, -0.8),
        v(4.8, 0, 0),
        v(0, -1.25, 0),
        "s04-citation",
        citationCard(["Jasamarga Bali Tol · Setneg", "Jurnal TS ITP (2023) · Antara"]),
        interpolate(shotLocalFrame, [16, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      );
      if (cite) nodes.push(cite);

      return { nodes, ground, background: C.nightSkyTop };
    }}
  />
);
