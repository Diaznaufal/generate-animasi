import React from "react";
import { buildS03World } from "../pov/CakarAyamWorlds";
import { PovScene } from "./PovScene";

export const S03AncamanRawaAmbles: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S03_Ancaman_RawaAmbles"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => buildS03World(cs, absFrame, shotId, shotLocalFrame)}
  />
);
