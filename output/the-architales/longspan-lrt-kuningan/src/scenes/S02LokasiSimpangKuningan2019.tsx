import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { type Node } from "../pov/engine";
import { project, v } from "../pov/proj";
import {
  buildDraftingOfficeWorld,
  buildSimpangKuninganWorld,
  longspanPoint,
  makeKuninganEnv,
} from "../pov/KuninganWorlds";
import {
  pushDraftingTableMapProps,
  pushLrtTrain,
  pushTollTraffic,
  SafeInfoCard,
} from "../pov/KuninganProps";
import { PovScene } from "./PovScene";

const C = T.c;

export const S02LokasiSimpangKuningan2019: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S02_Lokasi_SimpangKuningan2019"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) => {
      const nodes: Node[] = [];
      const ground: React.ReactNode[] = [];

      if (shotId === "S02a") {
        const env = makeKuninganEnv("aha", fx);
        const { bg, defs } = buildDraftingOfficeWorld(nodes, ground, cs, env, absFrame);
        const pinPop = interpolate(shotLocalFrame, [0, 18], [0.2, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        pushDraftingTableMapProps(nodes, cs, absFrame, pinPop);
        const cardOpacity = interpolate(shotLocalFrame, [16, 36], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return {
          nodes,
          ground,
          background: bg,
          defs,
          overlay: (
            <SafeInfoCard
              x={210}
              y={1175}
              width={660}
              title="SIMPANG KUNINGAN · 2019"
              accent={C.accent}
              opacity={cardOpacity}
            />
          ),
        };
      }

      // S02b: High 3/4 panoramic curve of the longspan with Radius 115 m & 9.688,8 Ton
      const env = makeKuninganEnv("day", fx);
      const { bg, defs } = buildSimpangKuninganWorld(nodes, ground, cs, env, absFrame, { mode: "day" });
      const trainS = interpolate(shotLocalFrame, [0, 140], [-0.45, 0.52], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      pushLrtTrain(nodes, cs, env, trainS, "s02-lrt");
      pushTollTraffic(nodes, cs, env, absFrame, false);

      const scaleReveal = interpolate(shotLocalFrame, [0, 18], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      });

      // Radius arc visual anchored from curve center toward mid-span
      const pCenter = project(cs, v(0, 16.5, -18));
      const pMid = project(cs, longspanPoint(0));
      const pRight = project(cs, longspanPoint(0.75));

      const overlay = (
        <g opacity={scaleReveal}>
          {pCenter && pMid && pRight && (
            <g>
              <line
                x1={pCenter.x}
                y1={pCenter.y}
                x2={pMid.x}
                y2={pMid.y}
                stroke={C.accent}
                strokeWidth={5}
                strokeDasharray="14 10"
              />
              <line
                x1={pCenter.x}
                y1={pCenter.y}
                x2={pRight.x}
                y2={pRight.y}
                stroke={C.accent}
                strokeWidth={5}
                strokeDasharray="14 10"
              />
            </g>
          )}
          <SafeInfoCard
            x={95}
            y={1045}
            width={395}
            title="9.688,8 TON"
            subtitle="Bobot Beton Box Girder"
            accent={C.accent}
          />
          <SafeInfoCard
            x={515}
            y={1045}
            width={395}
            title="RADIUS 115 m"
            subtitle="Tikungan Tajam Level 4"
            accent={C.accentSecondary}
          />
        </g>
      );

      return { nodes, ground, background: bg, defs, overlay };
    }}
  />
);
