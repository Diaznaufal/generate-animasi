import React from "react";
import { PovSceneShell } from "./PovSceneShell";

export const S04RahasiaSusunanBeton: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovSceneShell sceneId="S04_Rahasia_SusunanBeton" set="cutaway" mode="secret" texture={texture} />
);
