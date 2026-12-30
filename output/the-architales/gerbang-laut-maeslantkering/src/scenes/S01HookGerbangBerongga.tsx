import React from "react";
import { buildS01World } from "../pov/MaeslantWorlds";
import { PovScene } from "./PovScene";

export const S01HookGerbangBerongga: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S01_Hook_GerbangBerongga" texture={texture} renderWorld={buildS01World} />
);
