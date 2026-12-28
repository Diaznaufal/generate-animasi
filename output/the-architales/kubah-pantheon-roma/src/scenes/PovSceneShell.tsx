import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import type { GlowLight, LightBeat, MoodKey, RayLight } from "../components/Cinema";
import { PovFrame } from "../pov/engine";
import { buildPantheonCutaway } from "../pov/PantheonCutaway";
import { buildPantheonRotunda } from "../pov/PantheonRotunda";
import { camSpace } from "../pov/proj";
import { buildSceneCamera, type SpecShot } from "../pov/specCam";

export interface PovSceneProps {
  sceneId: string;
  set: "rotunda" | "cutaway";
  mode: "hook" | "map-scale" | "gold-legacy" | "threat" | "secret";
  texture?: boolean;
}

type SpecScene = (typeof spec.scenes)[number];

export const PovSceneShell: React.FC<PovSceneProps> = ({ sceneId, set, mode, texture = true }) => {
  const localFrame = useCurrentFrame();
  const scene = useMemo(() => {
    const hit = spec.scenes.find((s) => s.id === sceneId);
    if (!hit) throw new Error(`Unknown scene ${sceneId}`);
    return hit as SpecScene;
  }, [sceneId]);

  const { cam } = useMemo(
    () =>
      buildSceneCamera(
        scene.shots as unknown as SpecShot[],
        (scene.impacts ?? []).map((at) => ({ at: scene.startFrame + at, amp: 0.9 })),
      ),
    [scene],
  );

  const absFrame = scene.startFrame + localFrame;
  const { cam: frameCam, i, shot } = cam.cameraAt(absFrame);
  const mb = cam.motionBlur(absFrame, frameCam, i);
  const cs = camSpace(frameCam);

  const built =
    set === "rotunda"
      ? buildPantheonRotunda({
          cs,
          absFrame,
          localFrame,
          mode: mode as "hook" | "map-scale" | "gold-legacy",
          shotId: shot.id,
        })
      : buildPantheonCutaway({
          cs,
          absFrame,
          localFrame,
          mode: mode as "threat" | "secret",
          shotId: shot.id,
        });

  const mood = scene.lighting.mood as unknown as MoodKey[];
  const lights = scene.lighting.lights as unknown as GlowLight[];
  const rays = scene.lighting.rays as unknown as RayLight[];
  const beats = scene.lighting.beats as unknown as LightBeat[];

  return (
    <PovFrame
      nodes={built.nodes}
      ground={built.ground}
      background={built.background}
      groundBlur={0}
      shot={{ dof: shot.dof, focus: shot.focus }}
      fz={0}
      mb={mb}
      mood={mood}
      lights={lights}
      rays={rays}
      beats={beats}
      overlay={built.overlay}
      defs={"defs" in built ? (built.defs as React.ReactNode) : undefined}
      texture={texture}
    />
  );
};
