import React from "react";
import { buildS04World } from "../pov/MagdeburgWorlds";
import { PovScene } from "./PovScene";

export const S04RahasiaBaskomDanArchimedes: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S04_Rahasia_BaskomDanArchimedes" texture={texture} renderWorld={buildS04World} />
);
