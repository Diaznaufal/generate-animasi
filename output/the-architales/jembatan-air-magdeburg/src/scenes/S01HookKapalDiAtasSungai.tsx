import React from "react";
import { buildS01World } from "../pov/MagdeburgWorlds";
import { PovScene } from "./PovScene";

export const S01HookKapalDiAtasSungai: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S01_Hook_KapalDiAtasSungai" texture={texture} renderWorld={buildS01World} />
);
