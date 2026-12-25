import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver } from "../components/cinema/Texture";
import { Figure, Chip } from "../art/Kit";
import { themeAt } from "../theme";
import { sceneSpec, pop, ramp } from "../world";
import {
  SkyPlane,
  FarHillsPlane,
  MidVillagePlane,
  ForegroundPlazaPlane,
  OmoSebuaBuilding,
  NoNailBadge,
} from "../art/OmoSebuaArt";

const S = sceneSpec("S03_Skala_OmoSebua");

export const S03SkalaOmoSebua: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  const rulerProg = ramp(frame, 20, 56);
  const sixStoryPop = pop(frame, 82, 16);
  const nailPop = pop(frame, 174, 14);
  const breath = Math.sin(frame * 0.1) * 2.5;
  const rulerTopY = interpolate(rulerProg, [0, 1], [1230, 480]);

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
              seed={131}
              layers={["stone", "patches"]}
              shape={<rect x={-300} y={1228} width={1680} height={692} fill={t.ground} stroke={t.outline} strokeWidth={4} />}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Left: Towering Omo Sebua (~20 m scale -> ~750px tall from y=1230 to y=480) */}
            <OmoSebuaBuilding t={t} x={355} y={1230} scale={0.96} />

            {/* South Nias citizen in sourced traditional attire (nias-selatan-adat, rekonstruksi) for true human scale */}
            {/* Real ~1.7m person next to ~20m house is ~64px tall; drawn at slight clear readable scale (0.19 = ~118px) */}
            <Figure
              t={t}
              kind="mas"
              costume="nias-selatan-adat"
              x={170}
              y={1232}
              scale={0.21}
              tilt={-12}
              bob={breath}
            />
            <Chip t={t} x={170} y={1075} lines={["Warga Nias"]} size={22} pop={pop(frame, 4, 14)} />

            {/* Center animated vertical height ruler (~20 m) */}
            <g>
              <line x1={610} y1={1230} x2={610} y2={rulerTopY} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
              <line x1={590} y1={1230} x2={630} y2={1230} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
              <line x1={590} y1={rulerTopY} x2={630} y2={rulerTopY} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
              <Chip t={t} x={610} y={rulerTopY - 46} lines={["~20 m"]} size={34} fill={t.panel} color={t.accent} pop={rulerProg} />
            </g>

            {/* Right: 6-story building silhouette comparison */}
            <g transform={`translate(815 1230) scale(${sixStoryPop.toFixed(3)})`}>
              <TexOver
                seed={135}
                layers={["plaster"]}
                shape={
                  <rect
                    x={-110}
                    y={-720}
                    width={220}
                    height={720}
                    rx={8}
                    fill={t.concreteWall}
                    opacity={0.78}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
              />
              {Array.from({ length: 6 }, (_, f) => {
                const fy = -110 - f * 116;
                return (
                  <g key={f}>
                    <line x1={-106} y1={fy + 98} x2={106} y2={fy + 98} stroke={t.outline} strokeWidth={3} opacity={0.45} />
                    {[-58, 0, 58].map((wx) => (
                      <rect key={wx} x={wx - 18} y={fy + 22} width={36} height={52} rx={3} fill={t.panel} opacity={0.65} />
                    ))}
                  </g>
                );
              })}
              <Chip t={t} x={0} y={-768} lines={["6 Lantai"]} size={30} fill={t.panel} color={t.text} />
            </g>

            {/* No-nail badge popping on "tanpa paku besi" */}
            <NoNailBadge t={t} x={540} y={965} pop={nailPop} />
          </svg>
        </DepthPlane>
        <DepthPlane k={0.62} anchor={S.anchor} blur={2.2}>
          <ForegroundPlazaPlane t={t} frame={frame} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
