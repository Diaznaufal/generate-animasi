import React from "react";
import { Easing, interpolate } from "remotion";
import { renderTyphoonLevee, renderUpliftCutaway } from "../pov/KasukabeWorlds";
import { worldChip } from "../pov/TokyoProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S03_Ancaman_TopanUplift");

export const S03AncamanTopanUplift: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S03_Ancaman_TopanUplift"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isLevee = shotId === "S03a";
      if (isLevee) {
        const surgeP = interpolate(localFrame, [0, clock.word("sekitar") + 8], [0.15, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const chipP = interpolate(localFrame, [clock.word("luapan") - 4, clock.word("permukiman") + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.2)),
        });
        const world = renderTyphoonLevee(cs, absFrame, surgeP);
        return {
          ...world,
          overlay: (
            <g>
              {world.overlay}
              {worldChip(cs, v(6.0, 2.8, 6.0), "TOPAN · SUNGAI MELUAP", "Mengancam Permukiman", C.forceUplift, "chip-topan", chipP, 20, -140)}
            </g>
          ),
        };
      }

      const upliftP = interpolate(localFrame, [clock.word("tekanan") - 6, clock.word("terangkat") + 8], [0.15, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const chipP = interpolate(localFrame, [clock.word("tekanan") - 2, clock.word("mendorong") + 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });
      const world = renderUpliftCutaway(cs, absFrame, upliftP);
      return {
        ...world,
        overlay: (
          <g>
            {world.overlay}
            {worldChip(cs, v(0, -4.8, 3.5), "TEKANAN AIR TANAH", "Mendorong Aula Naik", C.forceUplift, "chip-uplift", chipP, 0, 110)}
          </g>
        ),
      };
    }}
  />
);
