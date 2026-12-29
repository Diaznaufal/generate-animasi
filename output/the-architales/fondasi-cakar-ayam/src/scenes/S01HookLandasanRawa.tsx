import React from "react";
import { buildS01World } from "../pov/CakarAyamWorlds";
import { PovScene } from "./PovScene";

export const S01HookLandasanRawa: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S01_Hook_LandasanRawa"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => buildS01World(cs, absFrame, shotId, shotLocalFrame)}
  />
);
