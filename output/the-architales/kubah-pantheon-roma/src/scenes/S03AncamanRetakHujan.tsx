import React from "react";
import { PovSceneShell } from "./PovSceneShell";

export const S03AncamanRetakHujan: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovSceneShell sceneId="S03_Ancaman_RetakHujan" set="cutaway" mode="threat" texture={texture} />
);
