import React from "react";
import { buildS03World } from "../pov/MaeslantWorlds";
import { PovScene } from "./PovScene";

export const S03AncamanBadai1953Blokade: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S03_Ancaman_Badai1953Blokade" texture={texture} renderWorld={buildS03World} />
);
