import React from "react";
import { Easing, interpolate } from "remotion";
import { renderCirahongCutaway } from "../pov/CirahongCutaway";
import { worldChip } from "../pov/CirahongProps";
import { v } from "../pov/proj";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { PovScene } from "./PovScene";

const C = T.c;
const clock = sceneClock("S04_Rahasia_RangkaBusur");

export const S04RahasiaRangkaBusur: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S04_Rahasia_RangkaBusur"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId }) => {
      const flowProgress = interpolate(localFrame, [clock.word("segitiga") - 6, clock.word("segitiga") + 28], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const archProgress = interpolate(localFrame, [clock.word("Tahun") - 2, clock.word("lengkung") + 24], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.15)),
      });
      const deckChip = interpolate(localFrame, [clock.word("Kolongnya") - 2, clock.word("kayu") + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const archChip = interpolate(localFrame, [clock.word("lengkung") - 4, clock.word("ditambah") + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      const trainZ =
        shotId === "S04d"
          ? interpolate(localFrame, [clock.word("Tahun"), 499], [-36, 42], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : interpolate(localFrame, [0, 499], [-52, 48], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

      const world = renderCirahongCutaway({
        cs,
        absFrame,
        mode: "aha",
        trainZ,
        diesel: shotId === "S04d",
        flowProgress,
        showShelfTable: shotId === "S04b",
        showArch: shotId === "S04d",
        archProgress,
        zRange: shotId === "S04c" ? [-24, 48] : [-96, 96],
      });

      let overlay: React.ReactNode = null;
      if (shotId === "S04a") {
        overlay = worldChip(cs, v(0, -10, -24), "RANGKA SEGITIGA", "Aliran Gaya ke 4 Pilar", C.forceFlow, "chip-truss", flowProgress, 40, -60);
      } else if (shotId === "S04b") {
        overlay = worldChip(cs, v(-12.0, 1.55, -18.0), "RAK BESI BERSILANG", "KAI Heritage · Kemdiktisaintek · Kompas", C.accent, "chip-shelf", flowProgress, 0, -190);
      } else if (shotId === "S04c") {
        overlay = worldChip(cs, v(0, 0.4, 2), "DEK KAYU WARGA", "Tergantung di Kolong Rangka", C.accent, "chip-deck", deckChip, 0, -140);
      } else if (shotId === "S04d") {
        overlay = worldChip(cs, v(0, -7.5, 0), "1954 · LENGKUNG BAJA", "Penguat Lokomotif Diesel", C.accent, "chip-arch", archChip, 0, -60);
      }

      return { ...world, overlay };
    }}
  />
);
