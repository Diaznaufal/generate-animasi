import React from "react";
import { Easing, interpolate } from "remotion";
import { renderSoccerPitch, renderUndergroundTemple } from "../pov/KasukabeWorlds";
import { worldChip, worldRuler } from "../pov/TokyoProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S01_Hook_AulaLapangan");

export const S01HookAulaLapangan: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S01_Hook_AulaLapangan"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isSurface = shotId === "S01a";
      if (isSurface) {
        const world = renderSoccerPitch(cs, absFrame);
        const chipP = interpolate(localFrame, [clock.word("lapangan") - 2, clock.word("Tokyo") + 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.2)),
        });
        return {
          ...world,
          overlay: worldChip(cs, v(0, 23.2, 13.5), "LAPANGAN BOLA", "Pinggiran Tokyo", C.accent, "chip-pitch", chipP, 0, -90),
        };
      }

      const world = renderUndergroundTemple(cs, absFrame, localFrame, {
        mode: "cold",
        showTechnician: true,
        plaque: {
          headline: "59 PILAR",
          subLine: "500 Ton per Pilar",
          accent: C.accent,
          pos: v(-2.1, 13.2, 8.0),
          widthM: 4.6,
          heightM: 2.0,
        },
      });

      const depthP = interpolate(localFrame, [clock.word("tersembunyi") - 2, clock.word("beton") + 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const pillarP = interpolate(localFrame, [clock.word("pilar") - 4, clock.word("ton") + 4], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });

      const overlay = (
        <g>
          {worldRuler(cs, v(-7.2, 18.0, -10.0), v(-7.2, 0.0, -10.0), "Tinggi 18 m", C.forceFlow, "ruler-18m", depthP, -110, 0)}
          {worldChip(cs, v(7.2, 7.5, -10.0), "59 PILAR · 500 TON", "22 m di Bawah Lapangan", C.accent, "chip-59-pilar", pillarP, -30, -110)}
        </g>
      );

      return { ...world, overlay };
    }}
  />
);
