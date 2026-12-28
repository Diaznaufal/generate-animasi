import React from "react";
import { PovSceneShell } from "./PovSceneShell";

export const S02LokasiSkala43m: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovSceneShell sceneId="S02_Lokasi_Skala43m" set="rotunda" mode="map-scale" texture={texture} />
);
