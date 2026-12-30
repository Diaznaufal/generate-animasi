import React from "react";
import { buildS02World } from "../pov/SosrobahuWorlds";
import { PovScene } from "./PovScene";

export const S02LokasiAhmadYani1988: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S02_Lokasi_AhmadYani1988" texture={texture} renderWorld={buildS02World} />
);
