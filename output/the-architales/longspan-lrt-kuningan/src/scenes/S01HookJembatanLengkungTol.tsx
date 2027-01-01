import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { type Node } from "../pov/engine";
import { project, v } from "../pov/proj";
import { buildSimpangKuninganWorld, longspanPoint, makeKuninganEnv } from "../pov/KuninganWorlds";
import { pushLrtTrain, pushProjectEngineer, pushTollTraffic, SafeInfoCard } from "../pov/KuninganProps";
import { PovScene } from "./PovScene";

const C = T.c;

export const S01HookJembatanLengkungTol: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S01_Hook_JembatanLengkungTol"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) => {
      const env = makeKuninganEnv("day", fx);
      const nodes: Node[] = [];
      const ground: React.ReactNode[] = [];
      const { bg, defs } = buildSimpangKuninganWorld(nodes, ground, cs, env, absFrame, { mode: "day" });

      // LRT train gliding smoothly along the curved level-4 viaduct
      const trainS = interpolate(absFrame, [0, 155], [-0.55, 0.45], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      pushLrtTrain(nodes, cs, env, trainS, "s01-lrt");
      pushTollTraffic(nodes, cs, env, absFrame, false);

      // Modern project engineer standing safely on sidewalk in S01a (1.72 m scale reference)
      if (shotId === "S01a") {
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
        const faceAt = (p: number) => ({ x: 0.42 + p * 0.16, z: 0.90 - p * 0.08 });
        pushProjectEngineer(
          nodes,
          ground,
          cs,
          env,
          v(-3.2, 0.22, -14.5),
          faceAt(turnP),
          shotLocalFrame > 0 ? faceAt(prevTurnP) : undefined,
          "s01-engineer",
          true,
        );
      }

      // S01b: Span arc 148 m & "TANPA TIANG TENGAH" clear callout below viaduct over toll cars
      const spanReveal =
        shotId === "S01b"
          ? interpolate(shotLocalFrame, [0, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })
          : 0;

      const pWest = project(cs, longspanPoint(-0.82));
      const pMid = project(cs, longspanPoint(0));
      const pEast = project(cs, longspanPoint(0.82));

      const overlay =
        shotId === "S01b" ? (
          <g opacity={spanReveal}>
            {pWest && pMid && pEast && (
              <g>
                <path
                  d={`M ${pWest.x.toFixed(1)} ${(pWest.y + 42).toFixed(1)} Q ${pMid.x.toFixed(1)} ${(pMid.y + 68).toFixed(1)} ${pEast.x.toFixed(1)} ${(pEast.y + 42).toFixed(1)}`}
                  fill="none"
                  stroke={C.accent}
                  strokeWidth={7}
                  strokeDasharray="18 12"
                  strokeLinecap="round"
                />
                <circle cx={pWest.x} cy={pWest.y + 42} r={9} fill={C.accent} stroke={T.outline} strokeWidth={3} />
                <circle cx={pEast.x} cy={pEast.y + 42} r={9} fill={C.accent} stroke={T.outline} strokeWidth={3} />
              </g>
            )}
            <SafeInfoCard
              x={270}
              y={1045}
              width={540}
              title="BENTANG 148 METER"
              subtitle="Tanpa Tiang Penyangga di Tengah Tol"
              accent={C.accent}
            />
          </g>
        ) : null;

      return { nodes, ground, background: bg, defs, overlay };
    }}
  />
);
