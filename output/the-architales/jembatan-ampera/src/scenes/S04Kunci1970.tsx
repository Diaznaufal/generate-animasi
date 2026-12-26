import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { AmperaBridge } from "../art/AmperaBridge";
import { Chip, Figure, Outlined } from "../art/Kit";
import { MusiForegroundDockPlane, MusiSkyPlane, MusiWaterPlane, PalembangHorizonPlane } from "../art/MusiStage";
import { figureTheme, getTheme } from "../theme";
import { depthKeys, pop, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S04_Kunci_1970";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S04Kunci1970: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("gold");
  const ft = figureTheme(t);

  const lockFrame = Math.max(12, clock.word("dikunci"));
  const liftProgress = interpolate(frame, [0, lockFrame], [0.22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const yearPop = pop(frame, Math.max(6, clock.word("sembilan") - 2));
  const lockPop = pop(frame, lockFrame);
  const landAt = spec.namedMoves[0]?.at ?? lockFrame + 24;
  const breathe = Math.sin(frame * 0.1) * 3;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <MusiSkyPlane t={t} sunX={220} sunY={540} rayAngle={28} rayIntensity={0.44} sunset />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <PalembangHorizonPlane t={t} yBase={995} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          <MusiWaterPlane t={t} waterTop={1000} showBoat golden />
        </DepthPlane>
        <DepthPlane k={1.3}>
          <AmperaBridge t={t} liftProgress={liftProgress} roadY={945} layer="back" />
        </DepthPlane>
        <DepthPlane k={1.0}>
          <AmperaBridge t={t} liftProgress={liftProgress} roadY={945} layer="front" showVehicles={frame >= lockFrame} />

          {/* Present-day observer standing firmly on a wooden riverside pier watching sunset Jembatan Ampera */}
          <g>
            <TexOver
              shape={<rect x={140} y={1198} width={16} height={90} rx={3} fill={t.ground} stroke={t.outline} strokeWidth={3.5} />}
              layers={["woodV"]}
              seed={91}
            />
            <TexOver
              shape={<rect x={232} y={1198} width={16} height={90} rx={3} fill={t.ground} stroke={t.outline} strokeWidth={3.5} />}
              layers={["woodV"]}
              seed={92}
            />
            <TexOver
              shape={<rect x={112} y={1182} width={164} height={24} rx={6} fill={t.floor} stroke={t.outline} strokeWidth={4} />}
              layers={["wood", "slab"]}
              seed={93}
            />
            <Figure t={ft} kind="mas" x={190} y={1184} scale={0.23} tilt={-8} look={0.8} bob={breathe} />
          </g>

          {/* World-anchored 1970 year plate + golden padlock emblem above the locked center span */}
          {yearPop > 0.01 && (
            <g transform={`translate(540 620) scale(${yearPop.toFixed(3)})`}>
              <Chip t={ft} x={0} y={0} lines={["1970"]} size={54} fill={t.panel} color={t.accent} />
              <Outlined t={ft} x={0} y={66} size={24} text="DIKUNCI TETAP" color={t.text} />
            </g>
          )}
          {lockPop > 0.01 && (
            <g transform={`translate(540 822) scale(${lockPop.toFixed(3)})`}>
              <path d="M-18 -8 V-24 A18 18 0 0 1 18 -24 V-8" fill="none" stroke={t.outline} strokeWidth={13} strokeLinecap="round" />
              <path d="M-18 -8 V-24 A18 18 0 0 1 18 -24 V-8" fill="none" stroke={t.accent} strokeWidth={7} strokeLinecap="round" />
              <rect x={-28} y={-10} width={56} height={44} rx={10} fill={t.accent} stroke={t.outline} strokeWidth={4} />
              <circle cx={0} cy={9} r={6} fill={t.panel} />
              <rect x={-3} y={12} width={6} height={12} rx={2} fill={t.panel} />
            </g>
          )}
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <MusiForegroundDockPlane t={t} />
        </DepthPlane>
      </DepthStage>
      <LandBloom at={landAt + 22} length={26} x={540} y={760} color={t.accent} strength={0.85} />
    </CineScene>
  );
};
