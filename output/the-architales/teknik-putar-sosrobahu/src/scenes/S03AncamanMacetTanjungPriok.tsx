import React from "react";
import { buildS03World } from "../pov/SosrobahuWorlds";
import { PovScene } from "./PovScene";

export const S03AncamanMacetTanjungPriok: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S03_Ancaman_MacetTanjungPriok" texture={texture} renderWorld={buildS03World} />
);
