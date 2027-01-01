import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { PovFrame, type Node } from "../pov/engine";
import { fxFrom, type Box2, type Fx } from "../pov/fx";
import { camSpace, type CamSpace } from "../pov/proj";
import { buildSceneCamera, sceneLightingProps, type SpecScene } from "../pov/specCam";
import { RENDER_FX } from "../theme";

export interface PovRenderContext {
  cs: CamSpace;
  absFrame: number;
  localFrame: number;
  shotId: string;
  shotIndex: number;
  shotLocalFrame: number;
  fx: Fx;
}

export interface PovSceneResult {
  nodes: Node[];
  ground: React.ReactNode[];
  background: string;
  groundBlur?: number;
  overlay?: React.ReactNode;
  defs?: React.ReactNode;
  bloom?: { box: Box2 | null; shapes: React.ReactNode };
}

export interface PovSceneProps {
  sceneId: string;
  texture?: boolean;
  renderWorld: (ctx: PovRenderContext) => PovSceneResult;
}

export const PovScene: React.FC<PovSceneProps> = ({ sceneId, texture = true, renderWorld }) => {
  const localFrame = useCurrentFrame();
  const scene = useMemo(
    () => (spec.scenes as SpecScene[]).find((s) => s.id === sceneId)!,
    [sceneId],
  );
  const { cam, starts, shotIds } = useMemo(() => buildSceneCamera(scene), [scene]);
  const lighting = useMemo(() => sceneLightingProps(scene), [scene]);
  const fx = useMemo(() => fxFrom(RENDER_FX), []);

  const absFrame = scene.startFrame + localFrame;
  const { cam: sampled, i, shot } = cam.cameraAt(absFrame);
  const mb = cam.motionBlur(absFrame, sampled, i);
  const cs = camSpace(sampled);
  const shotId = shotIds[i] ?? sceneId;
  const shotLocalFrame = Math.max(0, absFrame - (starts[i] ?? scene.startFrame));

  const world = renderWorld({
    cs,
    absFrame,
    localFrame,
    shotId,
    shotIndex: i,
    shotLocalFrame,
    fx,
  });

  const sorted = [...world.nodes].sort((a, b) => b.d - a.d);

  return (
    <PovFrame
      nodes={sorted}
      ground={world.ground}
      background={world.background}
      groundBlur={world.groundBlur ?? 0}
      shot={{ dof: shot.dof, focus: shot.focus }}
      fz={0}
      mb={mb}
      mood={lighting.mood}
      lights={lighting.lights}
      rays={lighting.rays}
      beats={lighting.beats}
      overlay={world.overlay}
      defs={world.defs}
      bloom={world.bloom && fx.bloom > 0 ? { k: fx.bloom, box: world.bloom.box, shapes: world.bloom.shapes } : undefined}
      tone={fx.tone > 0 ? { k: fx.tone, exposure: RENDER_FX.params.tone.exposure } : undefined}
      texture={texture}
    />
  );
};
