import React from "react";
import { buildMountainRailWorld } from "../pov/AmbarawaWorlds";
import { PovScene } from "./PovScene";

export const S01HookLokomotifMendaki: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S01_Hook_LokomotifMendaki"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) =>
      buildMountainRailWorld(cs, absFrame, shotLocalFrame, shotId === "S01b" ? "rackDetail" : "hook", fx)
    }
  />
);
