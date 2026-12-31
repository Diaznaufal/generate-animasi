import React from "react";
import { buildS03World } from "../pov/BayangWorlds";
import { PovScene } from "./PovScene";

export const S03AncamanBanjir1890: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S03_Ancaman_Banjir1890" texture={texture} renderWorld={buildS03World} />
);
