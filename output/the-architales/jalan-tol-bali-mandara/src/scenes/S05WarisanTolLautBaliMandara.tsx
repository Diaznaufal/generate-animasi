import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { type Env, type Node } from "../pov/engine";
import {
  plaqueGraphic,
  pushMotorcycleWithRider,
  pushTollCar,
  pushWindFlag,
  worldBoard,
} from "../pov/BenoaProps";
import { pushCoastalSky, pushSeaTollDeck, pushTelukBenoaSea } from "../pov/BenoaWorlds";
import { v } from "../pov/proj";
import { PovScene } from "./PovScene";

const C = T.c;
const SCENE_ID = "S05_Warisan_TolLautBaliMandara";

export const S05WarisanTolLautBaliMandara: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId={SCENE_ID}
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) => {
      const sun = v(-0.28, 0.24, 0.92);
      const env: Env = {
        mode: "sun",
        light: sun,
        warm: C.sunLight,
        fog: { near: 36, span: 135, max: 0.44, color: C.goldSkyLow },
        fx,
      };
      const ground: React.ReactNode[] = [];
      const nodes: Node[] = [];

      pushCoastalSky(ground, cs, absFrame, "gold", sun);

      if (shotId === "S05a") {
        // S05a: Golden-hour Bali sunset cruising beside motorcycle lane & car lane with >10 Tahun badge
        pushTelukBenoaSea(ground, cs, absFrame, -2.2, "gold");
        pushSeaTollDeck(nodes, ground, cs, env, {
          deckY: 0,
          seaY: -2.2,
          zMin: -18,
          zMax: 52,
          showPiles: true,
          showMangroveEdge: true,
        });

        // Two calm riders cruising in sunset light beside modern cars
        const z1 = -0.5 + shotLocalFrame * 0.065;
        pushMotorcycleWithRider(nodes, ground, cs, env, v(-3.6, 0, z1), "gold-m1", {
          bodyColor: C.motoRed,
          helmetColor: C.helmetWhite,
          bob: Math.sin(absFrame * 0.3) * 0.015,
        });
        pushMotorcycleWithRider(nodes, ground, cs, env, v(-4.3, 0, 8.5 + shotLocalFrame * 0.055), "gold-m2", {
          bodyColor: C.motoTeal,
          helmetColor: C.helmetCoral,
          bob: -Math.sin(absFrame * 0.3) * 0.015,
        });
        pushTollCar(nodes, ground, cs, env, v(1.5, 0, 1.5 + shotLocalFrame * 0.12), C.carGold, "gold-c1");
        pushTollCar(nodes, ground, cs, env, v(5.8, 0, 13.0 + shotLocalFrame * 0.1), C.carSilver, "gold-c2");
        pushWindFlag(nodes, cs, env, v(-6.0, 0, 4.0), absFrame, 0.25, "gold-calm-flag");

        const badgePop = interpolate(shotLocalFrame, [8, 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const badge = worldBoard(
          cs,
          v(-4.2, 4.95, 5.2),
          v(6.6, 0, 0),
          v(0, -2.35, 0),
          "s05-legacy-badge",
          plaqueGraphic(">10 TAHUN", "Karya Insinyur Indonesia", C.accent, "TOL BALI MANDARA"),
          badgePop,
        );
        if (badge) nodes.push(badge);
      } else {
        // S05b: Wide golden-hour sunset pull-back revealing the entire Bali Mandara sea highway over Teluk Benoa
        pushTelukBenoaSea(ground, cs, absFrame, 0.0, "gold");
        pushSeaTollDeck(nodes, ground, cs, env, {
          deckY: 3.2,
          seaY: 0.0,
          zMin: -26,
          zMax: 84,
          showPiles: true,
        });

        for (let i = 0; i < 4; i++) {
          const zM = -14 + ((shotLocalFrame * 0.22 + i * 20) % 76);
          pushMotorcycleWithRider(nodes, ground, cs, env, v(-3.7, 3.2, zM), `sun-m-${i}`, {
            bodyColor: i % 2 === 0 ? C.motoRed : C.motoTeal,
          });
          const zC = -10 + ((shotLocalFrame * 0.3 + i * 22) % 78);
          pushTollCar(nodes, ground, cs, env, v(i % 2 === 0 ? 1.8 : 6.0, 3.2, zC), i % 2 === 0 ? C.carGold : C.carSilver, `sun-c-${i}`);
        }
      }

      return {
        nodes,
        ground,
        background: C.goldSkyTop,
      };
    }}
  />
);
