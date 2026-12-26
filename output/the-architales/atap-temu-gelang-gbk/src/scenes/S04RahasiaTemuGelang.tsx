import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage } from "../kit/cinema/DepthStage";
import { CutawayColonnadeBackPlane, GbkSkyPlane, SenayanSkylinePlane, StadiumForegroundPlane } from "../art/GbkStage";
import { TemuGelangCutaway } from "../art/TemuGelangCutaway";
import { getTheme } from "../theme";
import { depthKeys, pop, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S04_Rahasia_TemuGelang";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S04RahasiaTemuGelang: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("night");

  const ringSwitch = clock.word("Semua") - 6;
  const seesawOut = interpolate(frame, [ringSwitch - 10, ringSwitch + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringIn = interpolate(frame, [ringSwitch - 2, ringSwitch + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const balanceProg = interpolate(frame, [clock.word("Sembilan") - 8, clock.word("delapan") + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const ringLockProg = interpolate(frame, [clock.word("disambung") - 6, clock.word("cincin") + 18], [0.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const sourcePop = pop(frame, clock.word("mengunci") - 4);

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <GbkSkyPlane t={t} mode="aha" sunX={420} sunY={310} />
        </DepthPlane>
        <DepthPlane k={4.0}>
          <SenayanSkylinePlane t={t} yBase={1060} nightLights />
        </DepthPlane>
        <DepthPlane k={1.35}>
          <CutawayColonnadeBackPlane t={t} yFloor={1340} />
        </DepthPlane>
        <DepthPlane k={1.0}>
          {seesawOut > 0.01 && (
            <g opacity={seesawOut}>
              <TemuGelangCutaway
                t={t}
                mode="seesaw"
                balanceProgress={balanceProg}
                ringLockProgress={0}
                sourceProgress={0}
              />
            </g>
          )}
          {ringIn > 0.01 && (
            <g opacity={ringIn}>
              <TemuGelangCutaway
                t={t}
                mode="ring"
                balanceProgress={1}
                ringLockProgress={ringLockProg}
                sourceProgress={sourcePop}
              />
            </g>
          )}
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <StadiumForegroundPlane t={t} variant="cutaway" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
