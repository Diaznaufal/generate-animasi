import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage } from "../kit/cinema/DepthStage";
import { GbkOverhangLayer } from "../art/GbkRoof";
import { GbkSkyPlane, SenayanSkylinePlane, StadiumFarBowlPlane, StadiumForegroundPlane } from "../art/GbkStage";
import { Figure } from "../art/Kit";
import { figureTheme, getTheme } from "../theme";
import { depthKeys, pop, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S01_Hook_AtapMelayang";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S01HookAtapMelayang: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("warm");

  const weightPop = pop(frame, Math.max(12, clock.word("lima") - 2));
  const noPillarPop = pop(frame, Math.max(45, clock.word("tanpa") - 4));
  const highlight = interpolate(frame, [clock.word("ton") - 4, clock.word("melayang") + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <GbkSkyPlane t={t} mode="day" sunX={890} sunY={275} />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <SenayanSkylinePlane t={t} yBase={1020} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          <StadiumFarBowlPlane t={t} pitchY={1085} />
        </DepthPlane>
        <DepthPlane k={1.3}>
          <GbkOverhangLayer t={t} layer="back" />
        </DepthPlane>
        <DepthPlane k={1.0}>
          <GbkOverhangLayer t={t} layer="front" highlightProgress={highlight} />
          {/* Two faceless modern spectators standing in open tribune watching the field */}
          <Figure t={figureTheme(t)} kind="mas" x={310} y={1235} scale={0.44} tilt={-7} />
          <Figure t={figureTheme(t)} kind="wife" x={775} y={1245} scale={0.42} flip tilt={-6} />

          {/* Untextured weight card (5.000 ton) positioned below CoverBadge title area */}
          <g
            transform={`translate(540 680) scale(${(0.7 + 0.3 * weightPop).toFixed(3)}) translate(-540 -680)`}
            opacity={weightPop}
          >
            <rect x={370} y={634} width={340} height={88} rx={20} fill={t.panel} stroke={t.accent} strokeWidth={4} />
            <text
              x={540}
              y={692}
              textAnchor="middle"
              fill={t.accent}
              fontFamily={t.fontDisplay}
              fontWeight={900}
              fontSize={48}
            >
              5.000 ton
            </text>
          </g>

          {/* Untextured no-pillar indicator badge */}
          <g
            transform={`translate(540 820) scale(${(0.75 + 0.25 * noPillarPop).toFixed(3)}) translate(-540 -820)`}
            opacity={noPillarPop}
          >
            <rect x={316} y={784} width={448} height={70} rx={18} fill={t.panel} stroke={t.accent2} strokeWidth={3.5} />
            <circle cx={364} cy={819} r={20} fill="none" stroke={t.forceStress} strokeWidth={4.5} />
            <line x1={364} y1={805} x2={364} y2={833} stroke={t.textSoft} strokeWidth={5} />
            <line x1={350} y1={805} x2={378} y2={833} stroke={t.forceStress} strokeWidth={4.5} />
            <text
              x={566}
              y={830}
              textAnchor="middle"
              fill={t.text}
              fontFamily={t.fontDisplay}
              fontWeight={800}
              fontSize={30}
            >
              TANPA TIANG DEPAN
            </text>
          </g>
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <StadiumForegroundPlane t={t} variant="tribune" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
