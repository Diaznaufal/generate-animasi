import React from "react";
import { buildS02World } from "../pov/MaeslantWorlds";
import { PovScene } from "./PovScene";

export const S02LokasiHoekVanHolland1997: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S02_Lokasi_HoekVanHolland1997" texture={texture} renderWorld={buildS02World} />
);
