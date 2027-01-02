import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { type Env, type Node } from "../pov/engine";
import { plaqueGraphic, pushMotorcycleWithRider, pushTollCar, worldBoard } from "../pov/BenoaProps";
import { buildControlRoomWorld, pushCoastalSky, pushSeaTollDeck, pushTelukBenoaSea } from "../pov/BenoaWorlds";
import { v } from "../pov/proj";
import { PovScene } from "./PovScene";

const C = T.c;
const SCENE_ID = "S02_Lokasi_TelukBenoa2013";
const clk = sceneClock(SCENE_ID);

export const S02LokasiTelukBenoa2013: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId={SCENE_ID}
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId, shotLocalFrame, fx }) => {
      const sun = v(0.42, 0.62, 0.66);
      if (shotId === "S02a") {
        const env: Env = {
          mode: "room",
          light: v(0.25, 0.9, -0.3),
          warm: C.sunLight,
          warmAmt: 0.08,
          fx,
        };
        const pinPop = interpolate(localFrame, [Math.max(4, clk.word("Teluk") - 6), clk.word("Teluk") + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const datePop = interpolate(localFrame, [Math.max(12, clk.word("Diresmikan") - 6), clk.word("Diresmikan") + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const { ground, nodes } = buildControlRoomWorld(cs, env, absFrame, pinPop, datePop);
        return {
          nodes,
          ground,
          background: C.officeWall,
        };
      }

      // S02b: High 3/4 wide panorama of the 12.7 km Bali Mandara sea highway across Teluk Benoa
      const env: Env = {
        mode: "sun",
        light: sun,
        warm: C.sunLight,
        fog: { near: 42, span: 150, max: 0.38, color: C.skyLow },
        fx,
      };
      const ground: React.ReactNode[] = [];
      const nodes: Node[] = [];
      pushCoastalSky(ground, cs, absFrame, "day", sun);
      pushTelukBenoaSea(ground, cs, absFrame, 0.0, "day");
      pushSeaTollDeck(nodes, ground, cs, env, {
        deckY: 3.2,
        seaY: 0.0,
        zMin: -24,
        zMax: 84,
        showPiles: true,
      });

      // Tiny stream of motorcycles and cars gliding across the 12.7 km span
      for (let i = 0; i < 3; i++) {
        const zM = -10 + ((shotLocalFrame * 0.24 + i * 24) % 72);
        pushMotorcycleWithRider(nodes, ground, cs, env, v(-3.8, 3.2, zM), `pano-m-${i}`, {
          bodyColor: i % 2 === 0 ? C.motoRed : C.motoTeal,
        });
        const zC = -6 + ((shotLocalFrame * 0.34 + i * 26) % 74);
        pushTollCar(nodes, ground, cs, env, v(i % 2 === 0 ? 1.8 : 6.0, 3.2, zC), i % 2 === 0 ? C.carSilver : C.carGold, `pano-c-${i}`);
      }

      // Bold world-pinned 12,7 KM scale ruler hovering cleanly over the bay
      const rulerPop = interpolate(shotLocalFrame, [8, 22], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      });
      const ruler = worldBoard(
        cs,
        v(-10.5, 16.2, 12.0),
        v(20.0, 0, 0),
        v(0, -7.2, 0),
        "s02-span-ruler",
        plaqueGraphic("12,7 KM", "Melintasi Laut Teluk Benoa", C.accent, "TOL BALI MANDARA · 2013"),
        rulerPop,
      );
      if (ruler) nodes.push(ruler);

      return {
        nodes,
        ground,
        background: C.skyTop,
      };
    }}
  />
);
