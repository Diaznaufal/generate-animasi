import React from "react";
import { Easing, interpolate } from "remotion";
import { renderCirahongCutaway } from "../pov/CirahongCutaway";
import { worldChip } from "../pov/CirahongProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S03_Ancaman_JurangGetaran");

export const S03AncamanJurangGetaran: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S03_Ancaman_JurangGetaran"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isGorge = shotId === "S03a";
      const crossPop = interpolate(localFrame, [clock.word("dua") - 4, clock.word("terpisah") + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
      });
      const stressAmp = isGorge
        ? 0
        : interpolate(localFrame, [clock.word("Beban") - 4, clock.word("menekuk") + 10], [0.25, 1.35], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.inOut(Easing.cubic),
          });
      const stressChip = interpolate(localFrame, [clock.word("getaran") - 4, clock.word("menekuk") + 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const trainZ = interpolate(localFrame, [0, 246], [-48, 38], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const world = renderCirahongCutaway({
        cs,
        absFrame,
        mode: "tension",
        trainZ,
        showGhostSecondBridge: isGorge,
        ghostCrossPop: crossPop,
        stressAmp,
        showArch: false,
      });

      const overlay = isGorge
        ? worldChip(cs, v(-12.5, 2.5, -18), "2 JEMBATAN TERPISAH", "Lembah Terlalu Curam", C.forceStress, "chip-2bridge", crossPop, 10, -70)
        : worldChip(cs, v(0, 6.2, 4), "BEBAN & GETARAN", "Risiko Menekuk Rangka", C.forceStress, "chip-stress", stressChip, 0, -90);

      return { ...world, overlay };
    }}
  />
);
