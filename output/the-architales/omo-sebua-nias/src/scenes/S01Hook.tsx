import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CineScene, wobble } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver } from "../components/cinema/Texture";
import { themeAt } from "../theme";
import { sceneSpec, pop, ramp } from "../world";
import {
  SkyPlane,
  FarHillsPlane,
  MidVillagePlane,
  ForegroundPlazaPlane,
  OmoSebuaBuilding,
  ConcreteBuilding,
  WorldCard,
  NoNailBadge,
} from "../art/OmoSebuaArt";

const S = sceneSpec("S01_Hook");

export const S01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  const crack = ramp(frame, 18, 22);
  const collapse = ramp(frame, 32, 42);
  const quakeAmp = interpolate(frame, [0, 20, 85, 130, 180], [0.4, 1, 0.85, 0.45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const swayDeg = Math.sin(frame * 0.42) * 3.8 * quakeAmp;
  const slideX = Math.sin(frame * 0.42) * 14 * quakeAmp;
  const cardPop = pop(frame, 50, 14) * (1 - ramp(frame, 102, 18));
  const nailPop = pop(frame, 140, 14);

  return (
    <CineScene keys={[]} lighting={S.lighting}>
      <DepthStage keys={S.cameraKeys} anchor={S.anchor} cam={cam} dof={1.1}>
        <DepthPlane k={40} anchor={S.anchor}>
          <SkyPlane t={t} frame={frame} />
        </DepthPlane>
        <DepthPlane k={5} anchor={S.anchor}>
          <FarHillsPlane t={t} />
        </DepthPlane>
        <DepthPlane k={2} anchor={S.anchor}>
          <MidVillagePlane t={t} />
        </DepthPlane>
        <DepthPlane k={1.25} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <TexOver
              seed={101}
              layers={["stone", "sand"]}
              shape={
                <path
                  d="M-300 1200 L1380 1200 L1380 1920 L-300 1920 Z"
                  fill={t.ground}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Concrete building left cracking and collapsing */}
            <ConcreteBuilding
              t={t}
              x={290 + wobble(frame, 2) * 8 * quakeAmp}
              y={1210}
              width={230}
              height={430}
              crack={crack}
              collapse={collapse}
            />
            {/* Omo Sebua right swaying elastically and standing upright */}
            <OmoSebuaBuilding t={t} x={755} y={1210} scale={0.78} swayDeg={swayDeg} slideX={slideX} />
            {/* Seismograph magnitude card (untextured world prop) */}
            <WorldCard
              t={t}
              x={315}
              y={640}
              width={250}
              accentValue="Mw 8,6"
              title="GEMPA NIAS"
              pop={cardPop}
            />
            <NoNailBadge t={t} x={755} y={530} pop={nailPop} />
          </svg>
        </DepthPlane>
        <DepthPlane k={0.62} anchor={S.anchor} blur={2.2}>
          <ForegroundPlazaPlane t={t} frame={frame} cracked />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
