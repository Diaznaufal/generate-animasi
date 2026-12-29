import React from "react";
import { buildS02World } from "../pov/CakarAyamWorlds";
import { PovScene } from "./PovScene";

export const S02LokasiAncol1961: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S02_Lokasi_Ancol1961"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => buildS02World(cs, absFrame, shotId, shotLocalFrame)}
  />
);
