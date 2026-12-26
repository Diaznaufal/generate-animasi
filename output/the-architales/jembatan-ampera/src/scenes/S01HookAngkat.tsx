import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage } from "../kit/cinema/DepthStage";
import { AmperaBridge } from "../art/AmperaBridge";
import { MusiForegroundDockPlane, MusiSkyPlane, MusiWaterPlane, PalembangHorizonPlane } from "../art/MusiStage";
import { getTheme } from "../theme";
import { depthKeys, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S01_Hook_Angkat";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S01HookAngkat: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("warm");
  const liftStart = Math.max(8, clock.word("dulu") - 6);
  const liftEnd = Math.min(spec.durationInFrames - 18, clock.word("udara", 1, "end") + 6);
  const liftProgress = interpolate(frame, [liftStart, liftEnd], [0.06, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <MusiSkyPlane t={t} sunX={890} sunY={280} rayAngle={128} rayIntensity={0.34} />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <PalembangHorizonPlane t={t} yBase={995} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          <MusiWaterPlane t={t} waterTop={1000} showBoat />
        </DepthPlane>
        <DepthPlane k={1.3}>
          <AmperaBridge t={t} liftProgress={liftProgress} roadY={945} layer="back" />
        </DepthPlane>
        <DepthPlane k={1.0}>
          <AmperaBridge t={t} liftProgress={liftProgress} roadY={945} layer="front" showLiftArrows />
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <MusiForegroundDockPlane t={t} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
