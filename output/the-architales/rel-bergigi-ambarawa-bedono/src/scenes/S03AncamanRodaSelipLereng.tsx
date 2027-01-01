import React from "react";
import { buildMountainRailWorld } from "../pov/AmbarawaWorlds";
import { PovScene } from "./PovScene";

export const S03AncamanRodaSelipLereng: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S03_Ancaman_RodaSelipLereng"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) =>
      buildMountainRailWorld(cs, absFrame, shotLocalFrame, shotId === "S03b" ? "slideBack" : "slipUp", fx)
    }
  />
);
