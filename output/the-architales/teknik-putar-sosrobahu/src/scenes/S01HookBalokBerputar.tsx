import React from "react";
import { buildS01World } from "../pov/SosrobahuWorlds";
import { PovScene } from "./PovScene";

export const S01HookBalokBerputar: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S01_Hook_BalokBerputar" texture={texture} renderWorld={buildS01World} />
);
