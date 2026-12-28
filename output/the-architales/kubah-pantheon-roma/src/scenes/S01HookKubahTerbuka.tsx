import React from "react";
import { PovSceneShell } from "./PovSceneShell";

export const S01HookKubahTerbuka: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovSceneShell sceneId="S01_Hook_KubahTerbuka" set="rotunda" mode="hook" texture={texture} />
);
