import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { type Node } from "../pov/engine";
import { project, v } from "../pov/proj";
import {
  buildBoxGirderCutawayWorld,
  buildPikulanDemoWorld,
  buildSimpangKuninganWorld,
  longspanPoint,
  makeKuninganEnv,
} from "../pov/KuninganWorlds";
import {
  MiniSourceCard,
  pushPikulanDemonstrator,
  pushTollTraffic,
  pushTorsionArrows,
  pushWorldPlaque,
  SafeInfoCard,
} from "../pov/KuninganProps";
import { PovScene } from "./PovScene";

const C = T.c;

export const S04RahasiaBalancedCantileverPrategang: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S04_Rahasia_BalancedCantileverPrategang"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) => {
      const env = makeKuninganEnv("aha", fx);
      const nodes: Node[] = [];
      const ground: React.ReactNode[] = [];

      if (shotId === "S04a") {
        const { bg, defs } = buildPikulanDemoWorld(nodes, ground, cs, env, absFrame);
        pushPikulanDemonstrator(nodes, ground, cs, env, absFrame, "s04-pikulan");
        pushWorldPlaque(
          nodes,
          cs,
          v(-1.45, 2.75, 2.72),
          v(2.9, 0, 0),
          v(0, -0.82, 0),
          "s04-pikulan-plaque",
          "PIKULAN 2 EMBER",
          "Kiri & Kanan Seimbang",
          { accent: C.balanceGreen },
        );
        return {
          nodes,
          ground,
          background: bg,
          defs,
          overlay: (
            <SafeInfoCard
              x={220}
              y={1135}
              width={640}
              title="ANALOGI PIKULAN"
              subtitle="Dua Ember Sama Berat Menjaga Titik Tumpu"
              accent={C.balanceGreen}
            />
          ),
        };
      }

      if (shotId === "S04b") {
        const growP = interpolate(shotLocalFrame, [0, 88], [0.05, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        });
        const { bg, defs } = buildSimpangKuninganWorld(nodes, ground, cs, env, absFrame, {
          mode: "aha",
          cantileverProgress: growP,
        });
        pushTollTraffic(nodes, cs, env, absFrame, false);

        // Symmetry arrows over both piers (16 m & 20 m)
        const pW = project(cs, v(longspanPoint(-0.84).x, 20.5, longspanPoint(-0.84).z));
        const pE = project(cs, v(longspanPoint(0.84).x, 20.5, longspanPoint(0.84).z));

        const overlay = (
          <g>
            {pW && (
              <g transform={`translate(${Math.max(95, Math.min(785, pW.x - 62)).toFixed(1)} ${(pW.y - 26).toFixed(1)})`}>
                <rect x={0} y={0} width={124} height={46} rx={12} fill={C.panel} stroke={C.balanceGreen} strokeWidth={3} />
                <text x={62} y={31} textAnchor="middle" fill={C.balanceGreen} fontFamily={T.font} fontSize={24} fontWeight={900}>
                  Pilar 16 m
                </text>
              </g>
            )}
            {pE && (
              <g transform={`translate(${Math.max(95, Math.min(785, pE.x - 62)).toFixed(1)} ${(pE.y - 26).toFixed(1)})`}>
                <rect x={0} y={0} width={124} height={46} rx={12} fill={C.panel} stroke={C.balanceGreen} strokeWidth={3} />
                <text x={62} y={31} textAnchor="middle" fill={C.balanceGreen} fontFamily={T.font} fontSize={24} fontWeight={900}>
                  Pilar 20 m
                </text>
              </g>
            )}
            <SafeInfoCard
              x={210}
              y={1045}
              width={660}
              title="BALANCED CANTILEVER"
              subtitle="Dicor Berimbang Kiri-Kanan di Atas Tol Aktif"
              accent={C.balanceGreen}
            />
          </g>
        );
        return { nodes, ground, background: bg, defs, overlay };
      }

      if (shotId === "S04c") {
        const cableGlow = interpolate(shotLocalFrame, [0, 24], [0.25, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const { bg, defs } = buildBoxGirderCutawayWorld(nodes, ground, cs, env, absFrame, cableGlow);
        return {
          nodes,
          ground,
          background: bg,
          defs,
          overlay: (
            <SafeInfoCard
              x={200}
              y={1130}
              width={680}
              title="KABEL BAJA PRATEGANG"
              subtitle="Tarikan Tendon Menguatkan Rongga Boks Beton"
              accent={C.tendonGold}
            />
          ),
        };
      }

      // S04d: Pier vertical tendons locking torsion + mini source citation card
      const lockP = interpolate(shotLocalFrame, [0, 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      });
      const { bg, defs } = buildSimpangKuninganWorld(nodes, ground, cs, env, absFrame, {
        mode: "aha",
        pierTendonGlow: lockP,
      });
      pushTollTraffic(nodes, cs, env, absFrame, false);
      // Red torsion arrows fade out as vertical pier tendons lock the span
      pushTorsionArrows(nodes, cs, longspanPoint(0.1), 3.0, absFrame, Math.max(0, 1 - lockP * 1.15), "s04-torsion-fade");

      return {
        nodes,
        ground,
        background: bg,
        defs,
        overlay: (
          <g>
            <SafeInfoCard
              x={110}
              y={990}
              width={460}
              title="TORSI TERKUNCI"
              subtitle="Tendon Vertikal di Pilar & Boks"
              accent={C.tendonCyan}
            />
            <MiniSourceCard opacity={0.95} />
          </g>
        ),
      };
    }}
  />
);
