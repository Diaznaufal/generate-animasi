import React from "react";
import { buildS05World } from "../pov/BayangWorlds";
import { PovScene } from "./PovScene";

export const S05WarisanTitianAka: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S05_Warisan_TitianAka" texture={texture} renderWorld={buildS05World} />
);
