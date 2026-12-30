import React from "react";
import { buildS04World } from "../pov/SosrobahuWorlds";
import { PovScene } from "./PovScene";

export const S04RahasiaPiringanOli80cm: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S04_Rahasia_PiringanOli80cm" texture={texture} renderWorld={buildS04World} />
);
