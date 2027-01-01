import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { box, type Node } from "../pov/engine";
import { project, v } from "../pov/proj";
import { buildSimpangKuninganWorld, longspanPoint, makeKuninganEnv } from "../pov/KuninganWorlds";
import { pushTollTraffic, pushTorsionArrows, SafeInfoCard } from "../pov/KuninganProps";
import { PovScene } from "./PovScene";

const C = T.c;

export const S03AncamanEmpatLapisTorsi: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S03_Ancaman_EmpatLapisTorsi"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) => {
      const env = makeKuninganEnv("tension", fx);
      const nodes: Node[] = [];
      const ground: React.ReactNode[] = [];

      const twistOsc =
        shotId === "S03b"
          ? Math.sin(shotLocalFrame * 0.24) *
            interpolate(shotLocalFrame, [0, 24], [1.5, 5.5], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;

      const { bg, defs } = buildSimpangKuninganWorld(nodes, ground, cs, env, absFrame, {
        mode: "tension",
        showUnderpassCut: shotId === "S03a",
        twistPulse: twistOsc,
      });

      pushTollTraffic(nodes, cs, env, absFrame, true);

      if (shotId === "S03a") {
        // Ghosted forbidden center pier struck through by glowing red X
        const crossReveal = interpolate(shotLocalFrame, [10, 26], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        nodes.push(
          box(
            cs,
            {
              x0: -1.5,
              x1: 1.5,
              y0: 0,
              y1: 14.5,
              z0: 8.5,
              z1: 11.5,
              color: C.torsionRed,
              opacity: 0.48 * crossReveal,
            },
            "forbidden-center-pier",
            env,
          ),
        );

        const pPierMid = project(cs, v(0, 8.2, 10));
        const overlay = (
          <g>
            {pPierMid && crossReveal > 0.05 && (
              <g opacity={crossReveal} transform={`translate(${pPierMid.x.toFixed(1)} ${pPierMid.y.toFixed(1)})`}>
                <circle cx={0} cy={0} r={78} fill={C.panelNight} fillOpacity={0.78} stroke={C.torsionRed} strokeWidth={8} />
                <line x1={-46} y1={-46} x2={46} y2={46} stroke={C.torsionRed} strokeWidth={13} strokeLinecap="round" />
                <line x1={46} y1={-46} x2={-46} y2={46} stroke={C.torsionRed} strokeWidth={13} strokeLinecap="round" />
              </g>
            )}
            <SafeInfoCard
              x={220}
              y={1045}
              width={640}
              title="4 LAPIS JALAN PADAT"
              subtitle="Underpass · Arteri · Flyover Tol · LRT"
              accent={C.torsionRed}
            />
          </g>
        );
        return { nodes, ground, background: bg, defs, overlay };
      }

      // S03b: Red circular torsion arrows wrapping around the sharply curved concrete box girder
      const torsReveal = interpolate(shotLocalFrame, [0, 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      pushTorsionArrows(nodes, cs, longspanPoint(0.05), 3.4, absFrame, torsReveal, "s03-torsion-mid");
      pushTorsionArrows(nodes, cs, longspanPoint(-0.22), 2.8, absFrame + 18, torsReveal * 0.8, "s03-torsion-side");

      const overlay = (
        <SafeInfoCard
          x={230}
          y={1045}
          width={620}
          title="GAYA PUNTIR (TORSI)"
          subtitle="Tikungan Tajam Memelintir Balok Beton"
          accent={C.torsionRed}
          opacity={torsReveal}
        />
      );

      return { nodes, ground, background: bg, defs, overlay };
    }}
  />
);
