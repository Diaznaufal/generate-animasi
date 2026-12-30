import React from "react";
import { buildS05World } from "../pov/MagdeburgWorlds";
import { PovScene } from "./PovScene";

export const S05WarisanDuaKanalJerman: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S05_Warisan_DuaKanalJerman" texture={texture} renderWorld={buildS05World} />
);
