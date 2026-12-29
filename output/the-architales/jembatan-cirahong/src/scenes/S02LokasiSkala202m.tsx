import React from "react";
import { Easing, interpolate } from "remotion";
import { renderCirahongValley } from "../pov/CirahongValley";
import { worldRuler } from "../pov/CirahongProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S02_Lokasi_Skala202m");

export const S02LokasiSkala202m: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S02_Lokasi_Skala202m"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isMap = shotId === "S02a";
      const pinPop = interpolate(localFrame, [clock.word("Tasikmalaya") - 10, clock.word("Tasikmalaya") + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
      });
      const badgePop = interpolate(localFrame, [clock.word("Dibangun") - 6, clock.word("delapan") + 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const spanProg = interpolate(localFrame, [clock.word("panjangnya") - 4, clock.word("meter") + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const trainZ = interpolate(localFrame, [0, 367], [-75, 65], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      const world = renderCirahongValley({
        cs,
        absFrame,
        localFrame,
        mode: "day",
        showMapTable: isMap,
        mapPinPop: pinPop,
        mapBadgePop: badgePop,
        trainZ,
        showArch: true,
        zRange: isMap ? [-102, -40] : [-100, 100],
      });

      const overlay = !isMap
        ? worldRuler(cs, v(0, 11.2, -32), v(0, 11.2, 84), "202 m · Sungai Citanduy", C.accent, "ruler-202m", spanProg, 0, -70)
        : null;

      return { ...world, overlay };
    }}
  />
);
