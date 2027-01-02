import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { sceneClock } from "../timing";
import { box, cylinder, type Env, type Node } from "../pov/engine";
import {
  plaqueGraphic,
  pushFlowArrow,
  pushMotorcycleWithRider,
  pushWindFlag,
  pushWindStreaks,
  worldBoard,
} from "../pov/BenoaProps";
import { pushCoastalSky, pushSeaTollDeck, pushTelukBenoaSea } from "../pov/BenoaWorlds";
import { project, v } from "../pov/proj";
import { PovScene } from "./PovScene";

const C = T.c;
const SCENE_ID = "S03_Ancaman_TimbunanKorosiAngin";
const clk = sceneClock(SCENE_ID);

export const S03AncamanTimbunanKorosiAngin: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId={SCENE_ID}
    texture={texture}
    renderWorld={({ cs, absFrame, localFrame, shotId, shotLocalFrame, fx }) => {
      const sun = v(0.25, 0.55, 0.78);
      const env: Env = {
        mode: "sun",
        light: sun,
        warm: C.nightSkyLow,
        fog: { near: 20, span: 85, max: 0.5, color: C.nightSkyTop },
        fx,
      };
      const ground: React.ReactNode[] = [];
      const nodes: Node[] = [];

      pushCoastalSky(ground, cs, absFrame, "storm", sun);

      if (shotId === "S03a") {
        // S03a: Stormy waterline — crossed-out sea reclamation wall blocking tidal flow + salt corrosion eating concrete piles
        pushTelukBenoaSea(ground, cs, absFrame, 0.0, "storm");

        // Ghostly reclamation wall blocking tidal flow (x = -6.0..-0.2, z = 0.6..3.6)
        nodes.push(
          box(cs, { x0: -6.0, x1: -0.2, y0: -0.2, y1: 3.3, z0: 0.6, z1: 3.6, color: C.concreteDark, tex: true, opacity: 0.88 }, "reclaim-wall", env),
        );
        // Blocked tidal current arrows hitting the reclamation wall
        for (let i = 0; i < 3; i++) {
          const z = 1.2 + i * 0.9;
          pushFlowArrow(nodes, cs, v(-10.2, 0.55, z), v(-6.2, 0.55, z), C.coatingCyan, `blk-tide-${i}`, 8, 0.9);
        }

        // Bold red X stamped over the reclamation wall
        const crossPop = interpolate(localFrame, [8, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });
        const crossCard = worldBoard(
          cs,
          v(-6.1, 4.1, 0.45),
          v(5.9, 0, 0),
          v(0, -3.5, 0),
          "reclaim-cross",
          (w, h) => (
            <g>
              <line x1={w * 0.16} y1={h * 0.10} x2={w * 0.84} y2={h * 0.66} stroke={C.stopRed} strokeWidth={24} strokeLinecap="round" />
              <line x1={w * 0.84} y1={h * 0.10} x2={w * 0.16} y2={h * 0.66} stroke={C.stopRed} strokeWidth={24} strokeLinecap="round" />
              <rect x={22} y={h * 0.70} width={w - 44} height={h * 0.25} rx={12} fill={C.panel} stroke={C.stopRed} strokeWidth={7} />
              <text x={w / 2} y={h * 0.865} textAnchor="middle" fill={C.text} fontFamily={T.font} fontWeight={900} fontSize={34}>
                TIMBUNAN LAUT
              </text>
            </g>
          ),
          crossPop,
        );
        if (crossCard) nodes.push(crossCard);

        // Exposed concrete bridge piers beside it being corroded by saltwater droplets
        nodes.push(
          box(cs, { x0: 1.4, x1: 6.0, y0: 3.85, y1: 4.45, z0: 0.4, z1: 3.2, color: C.concreteDark, tex: true }, "corr-deck-cap", env),
        );
        for (const [idx, px] of [2.4, 4.8].entries()) {
          const pile = cylinder(cs, env, v(px, 0, 1.8), 0.76, -0.2, 3.9, C.concreteMid, `corr-pile-${idx}`, { seg: 14 });
          if (pile) nodes.push(pile);
          const rustBand = cylinder(cs, env, v(px, 0, 1.8), 0.80, 0.0, 1.65 + Math.sin(absFrame * 0.18 + idx) * 0.12, C.corrosionRust, `rust-band-${idx}`, { seg: 14 });
          if (rustBand) nodes.push({ d: rustBand.d - 0.06, el: rustBand.el });
        }
        for (let i = 0; i < 10; i++) {
          const phase = (absFrame * 0.05 + i * 0.19) % 1;
          const x = 1.6 + ((i * 7) % 10) * 0.42;
          const y = 0.3 + phase * 1.85;
          const z = 0.65 + (i % 3) * 0.45;
          const p = project(cs, v(x, y, z));
          if (p) {
            nodes.push({
              d: p.z,
              el: <circle key={`corr-dot-${i}`} cx={p.x} cy={p.y} r={Math.max(5, 84 / p.z)} fill={C.corrosionRust} stroke={T.outline} strokeWidth={1.4} opacity={Math.sin(phase * Math.PI)} />,
            });
          }
        }
        const corrPop = interpolate(localFrame, [Math.max(18, clk.word("garam") - 16), clk.word("garam") - 2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const corrSign = worldBoard(
          cs,
          v(1.2, 6.4, 0.6),
          v(5.0, 0, 0),
          v(0, -1.85, 0),
          "corr-sign",
          plaqueGraphic("AIR GARAM", "Mengikis Beton Tiang", C.corrosionRust, "KOROSI LAUT"),
          corrPop,
        );
        if (corrSign) nodes.push(corrSign);
      } else {
        // S03b: Close side 3/4 on motorcycle lane during fierce sea crosswind
        pushTelukBenoaSea(ground, cs, absFrame, -2.2, "storm");
        pushSeaTollDeck(nodes, ground, cs, env, {
          deckY: 0,
          seaY: -2.2,
          zMin: -12,
          zMax: 30,
          showPiles: true,
        });

        // Rider on motorcycle swaying noticeably from side-to-side under strong sea crosswind
        const swayDeg = Math.sin(absFrame * 0.28) * 11 + 6;
        pushMotorcycleWithRider(nodes, ground, cs, env, v(-2.4, 0, 1.4), "storm-moto", {
          bodyColor: C.motoRed,
          helmetColor: C.helmetWhite,
          leanDeg: swayDeg,
          bob: Math.sin(absFrame * 0.45) * 0.03,
        });
        pushWindFlag(nodes, cs, env, v(1.8, 0, 3.2), absFrame, 1.5, "storm-flag");
        pushWindStreaks(nodes, cs, absFrame, 0.7, [-1.5, 4.5], 9, "storm-streaks", C.windStreak);

        const windSign = worldBoard(
          cs,
          v(-2.2, 4.35, 3.6),
          v(4.5, 0, 0),
          v(0, -1.7, 0),
          "s03-wind-sign",
          plaqueGraphic("ANGIN LAUT", "Rawan Gulingkan Motor", C.stopRed, "TERPAAN KENCANG"),
          interpolate(shotLocalFrame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        );
        if (windSign) nodes.push(windSign);
      }

      return {
        nodes,
        ground,
        background: C.nightSkyTop,
      };
    }}
  />
);
