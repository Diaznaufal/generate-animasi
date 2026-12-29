import React from "react";
import { Easing, interpolate } from "remotion";
import { renderControlDesk, renderUndergroundTemple } from "../pov/KasukabeWorlds";
import { worldChip, worldRuler } from "../pov/TokyoProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S02_Lokasi_SkalaKasukabe");

export const S02LokasiSkalaKasukabe: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S02_Lokasi_SkalaKasukabe"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isMap = shotId === "S02a";
      if (isMap) {
        const pinP = interpolate(localFrame, [clock.word("Kasukabe") - 4, clock.word("Saitama") + 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.2)),
        });
        const badgeP = interpolate(localFrame, [clock.word("rampung") - 2, clock.word("enam") + 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        return renderControlDesk(cs, absFrame, {
          mode: "map",
          pinProgress: pinP,
          badgeProgress: badgeP,
        });
      }

      const world = renderUndergroundTemple(cs, absFrame, localFrame, {
        mode: "day",
        showTunnelPortal: true,
        minRowZ: -10,
      });

      const spanP = interpolate(localFrame, [clock.word("seratus") - 4, clock.word("meter") + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const tunnelP = interpolate(localFrame, [clock.word("terowongan") - 4, clock.word("kilometer") + 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });

      const overlay = (
        <g>
          {worldRuler(cs, v(-12, 1.8, -12), v(-12, 1.8, 52), "Panjang 177 m", C.accent, "ruler-177m", spanP, -40, -90)}
          {worldChip(cs, v(4.0, 5.6, 52), "TEROWONGAN 6,3 KM", "Kedalaman 50 Meter", C.forceFlow, "chip-tunnel", tunnelP, 70, -135)}
        </g>
      );

      return { ...world, overlay };
    }}
  />
);
