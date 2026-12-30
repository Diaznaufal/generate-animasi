import React from "react";
import { buildS04World } from "../pov/MaeslantWorlds";
import { PovScene } from "./PovScene";

export const S04RahasiaBotolBOSBallJoint: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene sceneId="S04_Rahasia_BotolBOSBallJoint" texture={texture} renderWorld={buildS04World} />
);
