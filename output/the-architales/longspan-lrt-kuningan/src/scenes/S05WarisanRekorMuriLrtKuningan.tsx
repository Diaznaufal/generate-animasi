import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { type Node } from "../pov/engine";
import { v } from "../pov/proj";
import { buildSimpangKuninganWorld, makeKuninganEnv } from "../pov/KuninganWorlds";
import { pushLrtTrain, pushProjectEngineer, pushTollTraffic, SafeInfoCard } from "../pov/KuninganProps";
import { PovScene } from "./PovScene";

const C = T.c;

export const S05WarisanRekorMuriLrtKuningan: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S05_Warisan_RekorMuriLrtKuningan"
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId, shotLocalFrame, fx }) => {
      const env = makeKuninganEnv("gold", fx);
      const nodes: Node[] = [];
      const ground: React.ReactNode[] = [];
      const { bg, defs } = buildSimpangKuninganWorld(nodes, ground, cs, env, absFrame, { mode: "gold" });

      const trainS = interpolate(localFrame, [0, 269], [-0.62, 0.58], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      pushLrtTrain(nodes, cs, env, trainS, "s05-lrt");
      pushTollTraffic(nodes, cs, env, absFrame, false);

      if (shotId === "S05a") {
        // Modern engineer at overpass terrace looking toward the LRT & MURI record
        const turnP = interpolate(shotLocalFrame, [10, 32], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.33, 0, 0.67, 1),
        });
        const prevTurnP = interpolate(Math.max(0, shotLocalFrame - 1), [10, 32], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.33, 0, 0.67, 1),
        });
        const faceAt = (p: number) => ({ x: -0.45 - p * 0.15, z: 0.89 - p * 0.08 });
        pushProjectEngineer(
          nodes,
          ground,
          cs,
          env,
          v(1.8, 6.55, -3.5),
          faceAt(turnP),
          shotLocalFrame > 0 ? faceAt(prevTurnP) : undefined,
          "s05-engineer",
          true,
        );

        const badgePop = interpolate(shotLocalFrame, [4, 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        const foundationPop = interpolate(shotLocalFrame, [42, 60], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });

        return {
          nodes,
          ground,
          background: bg,
          defs,
          overlay: (
            <g>
              <SafeInfoCard
                x={95}
                y={1040}
                width={395}
                title="2 REKOR MURI"
                subtitle="Bentang 148 m · Radius 115 m"
                accent={C.muriGold}
                opacity={badgePop}
              />
              <SafeInfoCard
                x={515}
                y={1040}
                width={395}
                title="4.400 TON"
                subtitle="Uji Beban Pondasi Terbesar"
                accent={C.accent}
                opacity={foundationPop}
              />
            </g>
          ),
        };
      }

      // S05b: Golden-hour pullback over Simpang Kuningan (clean payoff hold)
      const payoffPop = interpolate(shotLocalFrame, [0, 22], [0, 1], {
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
            y={1045}
            width={660}
            title="LRT JABODEBEK · KUNINGAN"
            subtitle="Karya Insinyur Indonesia · Aktif Setiap Hari"
            accent={C.muriGold}
            opacity={payoffPop}
          />
        ),
      };
    }}
  />
);
