import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import {
  DAY_ENV,
  ROOM_ENV,
  WorldCallout,
  buildMinjiangValley,
  buildStudyDeskWorld,
  popIn,
} from "../pov/DujiangyanWorlds";
import { figure } from "../pov/person";
import { v } from "../pov/proj";
import { PovScene } from "./PovScene";

export const S02SkalaDujiangyan256SM: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S02_Skala_Dujiangyan256SM"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => {
      if (shotId === "S02a") {
        const world = buildStudyDeskWorld(cs, absFrame, ROOM_ENV, "map");
        const overlay = (
          <WorldCallout
            cs={cs}
            anchor={v(3.0, 1.3, -0.4)}
            title="Dujiangyan, Sichuan"
            subtitle="Dibangun 256 SM · Sungai Min"
            accent={T.c.accent}
            appear={popIn(shotLocalFrame, 12, 16)}
            dy={-230}
            width={430}
          />
        );
        return { ...world, overlay };
      }

      const rulerProgress = interpolate(shotLocalFrame, [16, 56], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.2, 0.9, 0.25, 1),
      });
      const world = buildMinjiangValley(cs, absFrame, DAY_ENV, {
        mode: "day",
        waterLevel: 0.1,
        showBaopingkouRuler: true,
        rulerProgress,
      });

      const worker = figure(
        cs,
        v(2.4, 3.2, 25.5),
        { x: -0.7, z: -0.7 },
        {
          kind: "kamu",
          costume: "qin-pekerja-256sm",
          bob: Math.sin(absFrame * 0.1) * 2.5,
          handR: { x: 108, y: -330 },
        },
        "s02-qin-worker",
      );
      if (worker) world.nodes.push(worker);

      const overlay = (
        <WorldCallout
          cs={cs}
          anchor={v(11.5, 8.2, 30.0)}
          title="Celah Tebing Baopingkou"
          subtitle="Lebar 20 m · Skala Manusia 1,7 m"
          accent={T.c.accent}
          appear={popIn(shotLocalFrame, 14, 16)}
          dy={-260}
          width={470}
        />
      );

      return { ...world, overlay };
    }}
  />
);
