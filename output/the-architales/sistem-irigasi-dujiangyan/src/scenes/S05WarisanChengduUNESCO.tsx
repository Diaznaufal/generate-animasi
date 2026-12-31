import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { GOLD_ENV, WorldCallout, buildMinjiangValley, popIn } from "../pov/DujiangyanWorlds";
import { figure } from "../pov/person";
import { faceTurn, v } from "../pov/proj";
import { PovScene } from "./PovScene";

export const S05WarisanChengduUNESCO: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S05_Warisan_ChengduUNESCO"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => {
      const world = buildMinjiangValley(cs, absFrame, GOLD_ENV, {
        mode: "gold",
        waterLevel: 0.2,
        showPaddies: true,
        showCanalBridge: true,
      });

      const fromFace = { x: 0.25, z: 0.97 };
      const toFace = { x: -0.78, z: -0.62 };
      const turnP = (f: number) =>
        interpolate(f, [28, 56], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.35, 0, 0.25, 1),
        });
      const face = shotId === "S05a" ? faceTurn(fromFace, toFace, turnP(shotLocalFrame)) : toFace;
      const prevFace =
        shotId === "S05a" && shotLocalFrame > 0 ? faceTurn(fromFace, toFace, turnP(shotLocalFrame - 1)) : undefined;

      const visitor = figure(
        cs,
        v(10.8, 3.2, 38.6),
        face,
        {
          kind: "kamu",
          bob: Math.sin(absFrame * 0.1) * 2.5,
          handR: { x: 102, y: -322 },
        },
        "s05-visitor",
        undefined,
        1,
        prevFace,
      );
      if (visitor) world.nodes.push(visitor);

      const overlay =
        shotId === "S05a" ? (
          <WorldCallout
            cs={cs}
            anchor={v(11.5, 4.8, 41.0)}
            title=">2.250 Tahun · 668.700 ha"
            subtitle="Dirawat Berkala · UNESCO 2000"
            accent={T.c.accent}
            appear={popIn(shotLocalFrame, 14, 16)}
            dy={-240}
            width={520}
          />
        ) : (
          <WorldCallout
            cs={cs}
            anchor={v(6.0, 5.2, 44.0)}
            title="Warisan Dunia UNESCO (2000)"
            subtitle="Dataran Chengdu · Sejak 256 SM"
            accent={T.c.accent}
            appear={popIn(shotLocalFrame, 12, 16)}
            dy={-260}
            width={500}
          />
        );

      return { ...world, overlay };
    }}
  />
);
