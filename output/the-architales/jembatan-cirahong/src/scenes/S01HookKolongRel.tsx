import React from "react";
import { Easing, interpolate } from "remotion";
import { renderCirahongValley } from "../pov/CirahongValley";
import { worldChip, worldRuler } from "../pov/CirahongProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S01_Hook_KolongRel");

export const S01HookKolongRel: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S01_Hook_KolongRel"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isInside = shotId === "S01a";
      const trainZ = interpolate(localFrame, [0, 166], [-32, 34], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const motoZ = interpolate(localFrame, [0, 166], [-31, -18], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const world = renderCirahongValley({
        cs,
        absFrame,
        localFrame,
        mode: "day",
        trainZ,
        motoZ,
        showArch: true,
        zRange: isInside ? [-48, 20] : [-100, 100],
      });

      const heightProg = interpolate(localFrame, [clock.word("jurang") - 2, clock.word("meter") + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const chipProg = interpolate(localFrame, [clock.word("motor") - 4, clock.word("kolong") + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });

      const overlay = !isInside ? (
        <>
          {worldRuler(cs, v(-2.4, 6.8, -24), v(-2.4, -58, -24), "66 m", C.accent, "ruler-66m", heightProg, -110, -240)}
          {worldChip(cs, v(0, 1.4, motoZ), "KOLONG REL", "Jalur Motor Warga", C.accent, "chip-kolong", chipProg, 120, -40)}
        </>
      ) : null;

      return { ...world, overlay };
    }}
  />
);
