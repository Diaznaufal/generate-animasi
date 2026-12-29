import React from "react";
import { buildS04World } from "../pov/CakarAyamWorlds";
import { PovScene } from "./PovScene";

export const S04RahasiaAkarKelapaPipa: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S04_Rahasia_AkarKelapaPipa"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => buildS04World(cs, absFrame, shotId, shotLocalFrame)}
  />
);
