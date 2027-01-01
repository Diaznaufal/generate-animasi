import React from "react";
import { buildMountainRailWorld } from "../pov/AmbarawaWorlds";
import { PovScene } from "./PovScene";

export const S05WarisanKeretaWisataAmbarawa: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S05_Warisan_KeretaWisataAmbarawa"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) =>
      buildMountainRailWorld(
        cs,
        absFrame,
        shotLocalFrame,
        shotId === "S05b" ? "goldenClimb" : "heritagePlatform",
        fx,
      )
    }
  />
);
