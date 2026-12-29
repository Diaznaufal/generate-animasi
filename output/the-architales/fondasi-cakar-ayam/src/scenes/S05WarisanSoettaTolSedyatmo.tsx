import React from "react";
import { buildS05World } from "../pov/CakarAyamWorlds";
import { PovScene } from "./PovScene";

export const S05WarisanSoettaTolSedyatmo: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S05_Warisan_SoettaTolSedyatmo"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => buildS05World(cs, absFrame, shotId, shotLocalFrame)}
  />
);
