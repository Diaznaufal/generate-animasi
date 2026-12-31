import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import {
  STORM_ENV,
  WorldCallout,
  buildCloggedDamWorld,
  buildMinjiangValley,
  popIn,
} from "../pov/DujiangyanWorlds";
import { v } from "../pov/proj";
import { PovScene } from "./PovScene";

export const S03AncamanBanjirLumpur: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S03_Ancaman_BanjirLumpur"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => {
      if (shotId === "S03a") {
        const world = buildMinjiangValley(cs, absFrame, STORM_ENV, {
          mode: "storm",
          flood: true,
          showHeadworks: false,
          waterLevel: 2.35,
          showDroughtSplit: true,
          rain: true,
        });
        const overlay = (
          <WorldCallout
            cs={cs}
            anchor={v(0.0, 3.8, 28.0)}
            title="Dataran Chengdu"
            subtitle="Banjir Musim Hujan & Sawah Kering"
            accent={T.c.flowAmber}
            appear={popIn(shotLocalFrame, 12, 16)}
            dy={-260}
            width={490}
          />
        );
        return { ...world, overlay };
      }

      const siltProgress = interpolate(shotLocalFrame, [8, 86], [0.15, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.25, 0.85, 0.3, 1),
      });
      const world = buildCloggedDamWorld(cs, absFrame, STORM_ENV, siltProgress);

      const overlay = (
        <WorldCallout
          cs={cs}
          anchor={v(0.0, 4.8, 0.0)}
          title="Lumpur & Kerikil Menumpuk"
          subtitle="Tembok Bendungan Cepat Tersumbat"
          accent={T.c.warningRed}
          appear={popIn(shotLocalFrame, 12, 16)}
          dy={-260}
          width={500}
        />
      );

      return { ...world, overlay };
    }}
  />
);
