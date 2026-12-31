import React from "react";
import { buildS04World } from "../pov/BayangWorlds";
import { PovScene } from "./PovScene";

export const S04RahasiaPakiahSokanInosculation: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S04_Rahasia_PakiahSokanInosculation" texture={texture} renderWorld={buildS04World} />
);
