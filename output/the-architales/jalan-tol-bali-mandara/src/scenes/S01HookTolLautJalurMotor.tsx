import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { type Env, type Node } from "../pov/engine";
import {
  plaqueGraphic,
  pushAnemometerMast,
  pushMotorcycleWithRider,
  pushTollBarrier,
  pushTollCar,
  pushWindFlag,
  pushWindStreaks,
  worldBoard,
} from "../pov/BenoaProps";
import { pushCoastalSky, pushSeaTollDeck, pushTelukBenoaSea } from "../pov/BenoaWorlds";
import { v } from "../pov/proj";
import { PovScene } from "./PovScene";

const C = T.c;
const SCENE_ID = "S01_Hook_TolLautJalurMotor";
const clk = sceneClock(SCENE_ID);

export const S01HookTolLautJalurMotor: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId={SCENE_ID}
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId, shotLocalFrame, fx }) => {
      const sun = v(0.42, 0.62, 0.66);
      const env: Env = {
        mode: "sun",
        light: sun,
        warm: C.sunLight,
        fog: { near: 28, span: 110, max: 0.42, color: C.skyLow },
        fx,
      };
      const ground: React.ReactNode[] = [];
      const nodes: Node[] = [];

      pushCoastalSky(ground, cs, absFrame, "day", sun);
      pushTelukBenoaSea(ground, cs, absFrame, -2.2, "day");

      if (shotId === "S01a") {
        // S01a: Low OTS 3/4 on separated motorcycle lane beside open Teluk Benoa ocean
        pushSeaTollDeck(nodes, ground, cs, env, {
          deckY: 0,
          seaY: -2.2,
          zMin: -16,
          zMax: 52,
          showPiles: true,
          showMangroveEdge: true,
        });

        // Hero motorcycle + seated faceless rider cruising steadily forward in motorcycle lane
        const riderZ = -2.2 + localFrame * 0.055;
        const bob = Math.sin(absFrame * 0.35) * 0.02;
        pushMotorcycleWithRider(nodes, ground, cs, env, v(-3.6, 0, riderZ), "hero-moto", {
          bodyColor: C.motoRed,
          helmetColor: C.helmetWhite,
          bob,
        });
        // Second rider further ahead in motorcycle lane
        pushMotorcycleWithRider(nodes, ground, cs, env, v(-4.3, 0, 9.5 + localFrame * 0.05), "ahead-moto", {
          bodyColor: C.motoTeal,
          helmetColor: C.helmetCoral,
          bob: -bob,
        });

        // Cars flowing in adjacent car lanes
        pushTollCar(nodes, ground, cs, env, v(1.8, 0, 4.0 + ((localFrame * 0.14) % 28)), C.carSilver, "car-1");
        pushTollCar(nodes, ground, cs, env, v(6.2, 0, 14.0 + ((localFrame * 0.12) % 26)), C.carBlue, "car-2");

        // World-pinned overhead sign "JALUR KHUSUS MOTOR" over the motorcycle lane
        const signPop = interpolate(localFrame, [12, 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const sign = worldBoard(
          cs,
          v(-5.8, 3.85, 8.8),
          v(4.4, 0, 0),
          v(0, -1.65, 0),
          "sign-jalur-motor",
          plaqueGraphic("JALUR MOTOR", "Tol Atas Laut Bali", C.accent, "KHUSUS RODA DUA"),
          signPop,
        );
        if (sign) nodes.push(sign);
      } else {
        // S01b: Toll gate with spinning Anemometer mast, fluttering wind flag, and closing motorcycle barrier
        pushSeaTollDeck(nodes, ground, cs, env, {
          deckY: 0,
          seaY: -2.2,
          zMin: -20,
          zMax: 32,
          showPiles: true,
          showTollGate: true,
        });

        const spinAngle = absFrame * 0.42;
        pushAnemometerMast(nodes, cs, env, v(2.2, 0, -1.6), 4.4, spinAngle, "s01-anemometer", C.warnAmber);
        pushWindFlag(nodes, cs, env, v(4.8, 0, -2.5), absFrame, 0.9, "s01-flag");

        const closeStart = Math.max(0, clk.word("ditutup") - (localFrame - shotLocalFrame) - 8);
        const closedP = interpolate(shotLocalFrame, [closeStart, closeStart + 24], [0.05, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.3, 0, 0.2, 1),
        });
        pushTollBarrier(nodes, cs, env, v(-1.6, 0, -1.8), -3.8, closedP, "s01-moto-barrier");
        pushWindStreaks(nodes, cs, absFrame, 1.3, [-5.0, 2.5], 6, "s01-wind");

        // World-pinned Anemometer warning plaque beside gate
        const badge = worldBoard(
          cs,
          v(-1.4, 3.95, -2.0),
          v(4.6, 0, 0),
          v(0, -1.75, 0),
          "s01-anemo-sign",
          plaqueGraphic("BADAI LAUT", "Jalur Motor Ditutup", C.stopRed, "SENSOR ANGIN"),
          interpolate(shotLocalFrame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );
        if (badge) nodes.push(badge);
      }

      return {
        nodes,
        ground,
        background: C.skyTop,
      };
    }}
  />
);
