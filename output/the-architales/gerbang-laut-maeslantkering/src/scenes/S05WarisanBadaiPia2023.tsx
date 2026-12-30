import React from "react";
import { buildS05World } from "../pov/MaeslantWorlds";
import { PovScene } from "./PovScene";

export const S05WarisanBadaiPia2023: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S05_Warisan_BadaiPia2023" texture={texture} renderWorld={buildS05World} />
);
