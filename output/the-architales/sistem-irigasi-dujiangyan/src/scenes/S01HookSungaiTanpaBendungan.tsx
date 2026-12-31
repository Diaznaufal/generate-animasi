import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import { DAY_ENV, WorldCallout, buildMinjiangValley, popIn } from "../pov/DujiangyanWorlds";
import { figure } from "../pov/person";
import { faceTurn, v } from "../pov/proj";
import { PovScene } from "./PovScene";

export const S01HookSungaiTanpaBendungan: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S01_Hook_SungaiTanpaBendungan"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => {
      const world = buildMinjiangValley(cs, absFrame, DAY_ENV, {
        mode: "day",
        waterLevel: 0.15,
      });

      const fromFace = { x: 0.18, z: 0.98 };
      const toFace = { x: 0.82, z: 0.57 };
      const turnP = (f: number) =>
        interpolate(f, [18, 42], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.35, 0, 0.25, 1),
        });
      const face = faceTurn(fromFace, toFace, turnP(shotLocalFrame));
      const prevFace = shotLocalFrame > 0 ? faceTurn(fromFace, toFace, turnP(shotLocalFrame - 1)) : undefined;

      const visitor = figure(
        cs,
        v(-0.2, 3.2, -9.2),
        face,
        {
          kind: "kamu",
          bob: Math.sin(absFrame * 0.12) * 3,
          handR: { x: 112, y: -335 },
          fingerR: 0.7,
        },
        "s01-visitor",
        undefined,
        1,
        prevFace,
      );
      if (visitor) world.nodes.push(visitor);

      const overlay =
        shotId === "S01a" ? (
          <WorldCallout
            cs={cs}
            anchor={v(0.5, 2.2, 0.0)}
            title="Sungai Min · Sichuan"
            subtitle="Arus Terbelah Tanpa Dinding"
            accent={T.c.accent}
            appear={popIn(shotLocalFrame, 52, 16)}
            dy={220}
            width={400}
          />
        ) : (
          <WorldCallout
            cs={cs}
            anchor={v(0.0, 2.5, 8.0)}
            title="Tanpa Tembok Bendungan"
            subtitle="Mengairi Ratusan Ribu Hektar"
            accent={T.c.accent}
            appear={popIn(shotLocalFrame, 10, 16)}
            dy={-240}
            width={450}
          />
        );

      return { ...world, overlay };
    }}
  />
);
