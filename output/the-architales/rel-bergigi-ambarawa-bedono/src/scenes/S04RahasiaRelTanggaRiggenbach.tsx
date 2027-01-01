import React from "react";
import { buildMountainRailWorld, buildPinionCutawayBay, buildStationTableRoom } from "../pov/AmbarawaWorlds";
import { PovScene } from "./PovScene";

export const S04RahasiaRelTanggaRiggenbach: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S04_Rahasia_RelTanggaRiggenbach"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame, fx }) => {
      if (shotId === "S04a") return buildStationTableRoom(cs, absFrame, "gear", fx);
      if (shotId === "S04b") return buildMountainRailWorld(cs, absFrame, shotLocalFrame, "rackTrack", fx);
      if (shotId === "S04c") return buildPinionCutawayBay(cs, absFrame, fx);
      return buildMountainRailWorld(cs, absFrame, shotLocalFrame, "brakeDescent", fx);
    }}
  />
);
