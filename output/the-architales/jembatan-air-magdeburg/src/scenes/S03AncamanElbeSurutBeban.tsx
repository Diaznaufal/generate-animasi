import React from "react";
import { buildS03World } from "../pov/MagdeburgWorlds";
import { PovScene } from "./PovScene";

export const S03AncamanElbeSurutBeban: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S03_Ancaman_ElbeSurutBeban" texture={texture} renderWorld={buildS03World} />
);
