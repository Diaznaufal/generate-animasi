import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage } from "../kit/cinema/DepthStage";
import { AmperaBridge } from "../art/AmperaBridge";
import { Chip, Figure, Outlined } from "../art/Kit";
import { MapSumsel } from "../art/MapSumsel";
import { MusiForegroundDockPlane, MusiSkyPlane, MusiWaterPlane, PalembangHorizonPlane } from "../art/MusiStage";
import { figureTheme, getTheme } from "../theme";
import { depthKeys, pop, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S02_Lokasi_Skala";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S02LokasiSkala: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("warm");
  const ft = figureTheme(t);

  const mapIn = pop(frame, 4);
  const mapOutFrame = Math.max(45, clock.word("menaranya") - 8);
  const mapOut = 1 - ramp(frame, mapOutFrame, 14);
  const mapScale = mapIn * mapOut;

  const scaleStart = Math.max(48, clock.word("menaranya") - 2);
  const scaleEnd = Math.min(spec.durationInFrames - 20, clock.word("meter", 1, "end") + 4);
  const rulerProgress = interpolate(frame, [scaleStart, scaleEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const labelPop = pop(frame, Math.max(scaleStart + 14, clock.word("enam")));
  const breathe = Math.sin(frame * 0.12) * 3;

  const towerBaseY = 1135;
  const towerTopY = 540;
  const currentTopY = towerBaseY - (towerBaseY - towerTopY) * rulerProgress;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <MusiSkyPlane t={t} sunX={880} sunY={275} rayAngle={124} rayIntensity={0.3} />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <PalembangHorizonPlane t={t} yBase={1020} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          <MusiWaterPlane t={t} waterTop={1025} showBoat />
        </DepthPlane>
        <DepthPlane k={1.3}>
          <AmperaBridge t={t} liftProgress={0.12} roadY={985} centerX={420} layer="back" />
        </DepthPlane>
        <DepthPlane k={1.0}>
          {/* Main Ampera bridge shifted slightly left to leave clean space for 63 m height ruler */}
          <AmperaBridge t={t} liftProgress={0.12} roadY={985} centerX={420} layer="front" />

          {/* Present-day observer standing on riverside dock for true human-to-tower scale comparison */}
          <g>
            <rect x={630} y={1135} width={185} height={24} rx={6} fill={t.floor} stroke={t.outline} strokeWidth={4} />
            <Figure t={ft} kind="mas" x={695} y={1136} scale={0.22} tilt={-14} look={-0.7} bob={breathe} />
          </g>

          {/* Animated vertical 63 m scale ruler rising alongside the right tower */}
          {rulerProgress > 0.01 && (
            <g>
              <line x1={775} y1={towerBaseY} x2={775} y2={currentTopY} stroke={t.outline} strokeWidth={11} strokeLinecap="round" />
              <line x1={775} y1={towerBaseY} x2={775} y2={currentTopY} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
              {/* Bottom and rising top end-caps */}
              <line x1={755} y1={towerBaseY} x2={795} y2={towerBaseY} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
              <line x1={755} y1={currentTopY} x2={795} y2={currentTopY} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
              {/* Dashed guide line from tower crown to ruler */}
              {rulerProgress > 0.85 && (
                <line
                  x1={695}
                  y1={towerTopY}
                  x2={755}
                  y2={towerTopY}
                  stroke={t.accent}
                  strokeWidth={4}
                  strokeDasharray="10 8"
                  opacity={interpolate(rulerProgress, [0.85, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                />
              )}
              {labelPop > 0.01 && (
                <g transform={`translate(775 ${(towerTopY + 120).toFixed(1)}) scale(${labelPop.toFixed(3)})`}>
                  <Chip t={ft} x={0} y={0} lines={["63 m"]} size={36} fill={t.panel} color={t.accent} />
                  <Outlined t={ft} x={0} y={54} size={20} text="TINGGI MENARA" color={t.text} />
                </g>
              )}
            </g>
          )}

          {/* South Sumatra location map card in the first half of the scene */}
          <MapSumsel t={t} x={465} y={840} scale={mapScale * 0.92} opacity={mapOut} />
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <MusiForegroundDockPlane t={t} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
