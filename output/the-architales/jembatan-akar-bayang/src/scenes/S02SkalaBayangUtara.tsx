import React from "react";
import { buildS02World } from "../pov/BayangWorlds";
import { PovScene } from "./PovScene";

export const S02SkalaBayangUtara: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S02_Skala_BayangUtara" texture={texture} renderWorld={buildS02World} />
);
