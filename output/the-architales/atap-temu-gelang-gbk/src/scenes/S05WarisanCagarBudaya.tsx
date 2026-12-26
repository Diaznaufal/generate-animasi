import React from "react";
import { useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom } from "../kit/cinema/DepthStage";
import { GbkGoldOvalPanorama } from "../art/GbkRoof";
import { GbkSkyPlane, SenayanParkMidPlane, SenayanSkylinePlane, StadiumForegroundPlane } from "../art/GbkStage";
import { Figure } from "../art/Kit";
import { figureTheme, getTheme } from "../theme";
import { depthKeys, pop, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S05_Warisan_CagarBudaya";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S05WarisanCagarBudaya: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("gold");

  const plaquePop = pop(frame, Math.max(20, clock.word("Cagar") - 6));
  const landAt = keys[5]?.at ?? spec.durationInFrames - 40;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <GbkSkyPlane t={t} mode="gold" sunX={220} sunY={470} />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <SenayanSkylinePlane t={t} yBase={1055} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          <SenayanParkMidPlane t={t} groundY={1080} />
        </DepthPlane>
        <DepthPlane k={1.3}>
          <g opacity={0.35}>
            {[80, 290, 500, 710, 920].map((x) => (
              <rect key={x} x={x} y={840} width={28} height={330} fill={t.concreteLight} />
            ))}
          </g>
        </DepthPlane>
        <DepthPlane k={1.0}>
          <GbkGoldOvalPanorama t={t} ringGlow={0.85} />
          {/* Two faceless modern spectators on the Senayan plaza admiring GBK at sunset */}
          <Figure t={figureTheme(t)} kind="mas" x={295} y={1210} scale={0.36} tilt={-5} />
          <Figure t={figureTheme(t)} kind="wife" x={785} y={1215} scale={0.34} flip tilt={-5} />

          {/* Untextured heritage plaque in upper safe zone (y=360..465) */}
          <g
            transform={`translate(540 415) scale(${(0.75 + 0.25 * plaquePop).toFixed(3)}) translate(-540 -415)`}
            opacity={plaquePop}
          >
            <rect x={260} y={358} width={560} height={114} rx={22} fill={t.panel} stroke={t.accent} strokeWidth={4} />
            <text
              x={540}
              y={404}
              textAnchor="middle"
              fill={t.textSoft}
              fontFamily={t.fontBody}
              fontWeight={700}
              fontSize={24}
            >
              CAGAR BUDAYA DKI JAKARTA
            </text>
            <text
              x={540}
              y={452}
              textAnchor="middle"
              fill={t.accent}
              fontFamily={t.fontDisplay}
              fontWeight={900}
              fontSize={44}
            >
              SEJAK 1993
            </text>
          </g>
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <StadiumForegroundPlane t={t} variant="plaza" />
        </DepthPlane>
      </DepthStage>
      <LandBloom at={landAt} length={24} x={540} y={830} color={t.accent} strength={0.78} />
    </CineScene>
  );
};
