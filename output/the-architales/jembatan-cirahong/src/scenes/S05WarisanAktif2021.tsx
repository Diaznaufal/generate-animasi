import React from "react";
import { Easing, interpolate } from "remotion";
import { renderCirahongValley } from "../pov/CirahongValley";
import { v } from "../pov/proj";
import { worldChip } from "../pov/CirahongProps";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S05_Warisan_Aktif2021");

export const S05WarisanAktif2021: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S05_Warisan_Aktif2021"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isPortal = shotId === "S05a";
      const signPop = interpolate(localFrame, [4, 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });
      const trainZ = interpolate(localFrame, [0, 340], [-74, 48], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const motoZ = interpolate(localFrame, [0, 340], [-99, -52], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const pedZ = interpolate(localFrame, [0, 180], [-100.2, -94.2], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      // Smooth 16-frame card-turn (faceTurn) for the pedestrian glancing toward the upper train
      const turnStart = Math.max(20, clock.word("aktif") - 4);
      const turnP = interpolate(localFrame, [turnStart, turnStart + 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });
      const prevTurnP = interpolate(localFrame - 1, [turnStart, turnStart + 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.cubic),
      });
      const finalChip = interpolate(localFrame, [clock.word("motor") + 8, clock.word("Berani") + 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });

      const world = renderCirahongValley({
        cs,
        absFrame,
        localFrame,
        mode: "gold",
        showPortalSigns: isPortal,
        portalSignPop: signPop,
        trainZ,
        motoZ,
        pedestrianZ: isPortal ? pedZ : null,
        pedestrianTurnP: turnP,
        pedestrianPrevTurnP: prevTurnP,
        showArch: true,
        zRange: isPortal ? [-102, -44] : [-100, 100],
      });

      const overlay = !isPortal
        ? worldChip(cs, v(0, 8.5, -16), ">130 TAHUN AKTIF", "Jembatan Cirahong · 1893", C.accent, "chip-heritage", finalChip, 0, -90)
        : null;

      return { ...world, overlay };
    }}
  />
);
