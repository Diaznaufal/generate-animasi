import React from "react";
import { buildS05World } from "../pov/SosrobahuWorlds";
import { PovScene } from "./PovScene";

export const S05WarisanPatenSosrobahu: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S05_Warisan_PatenSosrobahu" texture={texture} renderWorld={buildS05World} />
);
