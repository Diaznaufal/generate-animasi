import React from "react";
import { buildS02World } from "../pov/MagdeburgWorlds";
import { PovScene } from "./PovScene";

export const S02SkalaMagdeburg2003: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S02_Skala_Magdeburg2003" texture={texture} renderWorld={buildS02World} />
);
