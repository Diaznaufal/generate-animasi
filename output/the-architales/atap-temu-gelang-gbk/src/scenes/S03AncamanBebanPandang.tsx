import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage } from "../kit/cinema/DepthStage";
import { CantileverStress } from "../art/CantileverStress";
import { CutawayColonnadeBackPlane, GbkSkyPlane, SenayanSkylinePlane, StadiumForegroundPlane } from "../art/GbkStage";
import { getTheme } from "../theme";
import { depthKeys, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S03_Ancaman_BebanPandang";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S03AncamanBebanPandang: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("night");

  const switchFrame = clock.word("Jika") - 4;
  const stressOut = interpolate(frame, [switchFrame - 8, switchFrame + 6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blockedIn = interpolate(frame, [switchFrame - 2, switchFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bendProg = interpolate(frame, [clock.word("Gravitasi") - 6, clock.word("patah") + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const windProg = interpolate(frame, [clock.word("angin") - 4, clock.word("menekuk") + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crackProg = interpolate(frame, [clock.word("patah") - 6, clock.word("patah") + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillarDrop = interpolate(frame, [clock.word("tiang") - 4, clock.word("pandangan") + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <GbkSkyPlane t={t} mode="tension" sunX={540} sunY={330} />
        </DepthPlane>
        <DepthPlane k={4.0}>
          <SenayanSkylinePlane t={t} yBase={1080} nightLights />
        </DepthPlane>
        <DepthPlane k={1.35}>
          <CutawayColonnadeBackPlane t={t} yFloor={1340} />
        </DepthPlane>
        <DepthPlane k={1.0}>
          {stressOut > 0.01 && (
            <g opacity={stressOut}>
              <CantileverStress
                t={t}
                mode="stress"
                bendProgress={bendProg}
                windProgress={windProg}
                crackProgress={crackProg}
                pillarDropProgress={0}
              />
            </g>
          )}
          {blockedIn > 0.01 && (
            <g opacity={blockedIn}>
              <CantileverStress
                t={t}
                mode="blocked"
                bendProgress={0}
                windProgress={0}
                crackProgress={0}
                pillarDropProgress={pillarDrop}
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
