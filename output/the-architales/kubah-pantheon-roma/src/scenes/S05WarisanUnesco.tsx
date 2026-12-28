import React from "react";
import { PovSceneShell } from "./PovSceneShell";

export const S05WarisanUnesco: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovSceneShell sceneId="S05_Warisan_Unesco" set="rotunda" mode="gold-legacy" texture={texture} />
);
