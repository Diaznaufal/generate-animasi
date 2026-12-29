import React from "react";
import { Easing, interpolate } from "remotion";
import {
  renderControlDesk,
  renderFiveSilosCutaway,
  renderTurbinePumpStation,
  renderUndergroundTemple,
} from "../pov/KasukabeWorlds";
import { worldChip } from "../pov/TokyoProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S04_Rahasia_AlurPemberat");

export const S04RahasiaAlurPemberat: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S04_Rahasia_AlurPemberat"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      if (shotId === "S04a") {
        const flowP = interpolate(localFrame, [clock.word("Lima") - 6, clock.word("peredam") + 6], [0.1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const chipP = interpolate(localFrame, [clock.word("Lima") - 6, clock.word("sumur") + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.2)),
        });
        const world = renderFiveSilosCutaway(cs, absFrame, flowP);
        return {
          ...world,
          overlay: (
            <g>
              {world.overlay}
              {worldChip(cs, v(-4, 4.5, 6), "5 SUMUR RAKSASA", "Sedalam ~65 m → Aula", C.forceFlow, "chip-5silo", chipP, 0, -135)}
            </g>
          ),
        };
      }

      if (shotId === "S04b") {
        const blastP = interpolate(localFrame, [clock.word("empat") - 4, clock.word("Edo") + 6], [0.1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const chipP = interpolate(localFrame, [clock.word("pompa") - 4, clock.word("detik") + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.2)),
        });
        const world = renderTurbinePumpStation(cs, absFrame, blastP);
        return {
          ...world,
          overlay: (
            <g>
              {world.overlay}
              {worldChip(cs, v(3.5, 4.8, 1.5), "4 POMPA TURBIN", "200 Ton/Detik → Sungai Edo", C.accent, "chip-4pump", chipP, 20, -130)}
            </g>
          ),
        };
      }

      if (shotId === "S04c") {
        const weightP = interpolate(localFrame, [clock.word("bak") - 2, clock.word("air") + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return renderControlDesk(cs, absFrame, {
          mode: "bucket",
          weightProgress: weightP,
        });
      }

      const ballastP = interpolate(localFrame, [clock.word("deretan") - 4, clock.word("apung") + 8], [0.15, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const chipP = interpolate(localFrame, [clock.word("pemberat") - 4, clock.word("apung") + 4], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });
      const world = renderUndergroundTemple(cs, absFrame, localFrame, {
        mode: "aha",
        ballastProgress: ballastP,
        minRowZ: -10,
        plaque: {
          headline: "59 × 500 TON",
          subLine: "Pemberat Lawan Daya Apung",
          accent: C.accent,
          pos: v(-2.4, 13.0, 8.0),
          widthM: 4.8,
          heightM: 2.0,
        },
      });
      return {
        ...world,
        overlay: (
          <g>
            {world.overlay}
            {worldChip(cs, v(7.2, 5.5, -10.0), "PEMBERAT RAKSASA", "Kunci Gaya Apung Air Tanah", C.accent, "chip-ballast", chipP, -30, 155)}
          </g>
        ),
      };
    }}
  />
);
