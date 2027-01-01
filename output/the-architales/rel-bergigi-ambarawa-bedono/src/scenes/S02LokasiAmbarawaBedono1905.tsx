import React from "react";
import { buildMountainRailWorld, buildStationTableRoom } from "../pov/AmbarawaWorlds";
import { PovScene } from "./PovScene";

export const S02LokasiAmbarawaBedono1905: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S02_Lokasi_AmbarawaBedono1905"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) =>
      shotId === "S02a"
        ? buildStationTableRoom(cs, absFrame, "map", fx)
        : buildMountainRailWorld(cs, absFrame, shotLocalFrame, "elevationSlope", fx)
    }
  />
);
