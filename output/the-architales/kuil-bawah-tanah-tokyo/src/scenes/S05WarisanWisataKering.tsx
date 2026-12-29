import React from "react";
import { Easing, interpolate } from "remotion";
import { renderUndergroundTemple } from "../pov/KasukabeWorlds";
import { worldChip } from "../pov/TokyoProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S05_Warisan_WisataKering");

export const S05WarisanWisataKering: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S05_Warisan_WisataKering"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const isMedium = shotId === "S05a";
      const world = renderUndergroundTemple(cs, absFrame, localFrame, {
        mode: "gold",
        showVisitors: true,
        minRowZ: isMedium ? -28 : -10,
        plaque: {
          headline: "AKTIF SEJAK 2006",
          subLine: "Siaga Setiap Musim Topan",
          accent: C.accent,
          pos: v(-2.4, 11.4, 6.0),
          widthM: 4.8,
          heightM: 2.0,
        },
      });

      const badgeP = interpolate(localFrame, [clock.word("aktif") - 4, clock.word("topan") + 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
      });
      const wideP = interpolate(localFrame, [clock.word("kunjungan") - 4, clock.word("kering") + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });

      const overlay = isMedium
        ? worldChip(cs, v(-1.2, 2.8, -12.0), "SIAGA MUSIM TOPAN", "Menjaga Pinggiran Tokyo", C.accent, "chip-2006", badgeP, -160, -140)
        : worldChip(cs, v(2.0, 9.0, 16.0), "KUNJUNGAN EDUKASI", "Terbuka Saat Musim Kering", C.accent, "chip-wisata", wideP, 0, -120);

      return { ...world, overlay };
    }}
  />
);
