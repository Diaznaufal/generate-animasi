import React from "react";
import { buildS01World } from "../pov/BayangWorlds";
import { PovScene } from "./PovScene";

export const S01HookAkarMakinTebal: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S01_Hook_AkarMakinTebal" texture={texture} renderWorld={buildS01World} />
);
