import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage } from "../kit/cinema/DepthStage";
import { GbkProfileScale48m } from "../art/GbkRoof";
import { GbkSkyPlane, SenayanSkylinePlane, StadiumFarBowlPlane, StadiumForegroundPlane } from "../art/GbkStage";
import { Figure } from "../art/Kit";
import { MapJakarta } from "../art/MapJakarta";
import { figureTheme, getTheme } from "../theme";
import { depthKeys, pop, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S02_Lokasi_Skala48m";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S02LokasiSkala48m: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("warm");

  const switchFrame = clock.word("Atap") - 6;
  const mapOut = interpolate(frame, [switchFrame - 10, switchFrame + 6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const profileIn = interpolate(frame, [switchFrame - 2, switchFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mapEnter = pop(frame, 4) * mapOut;
  const yearProg = pop(frame, clock.word("sembilan") - 4);
  const crowdProg = ramp(frame, clock.word("seratus") - 4, 24);
  const rulerProg = interpolate(frame, [clock.word("menjulur") - 4, clock.word("meter", 1, "end") + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        <DepthPlane k={40}>
          <GbkSkyPlane t={t} mode="day" sunX={880} sunY={260} />
        </DepthPlane>
        <DepthPlane k={5.5}>
          <SenayanSkylinePlane t={t} yBase={1055} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          <StadiumFarBowlPlane t={t} pitchY={1120} />
        </DepthPlane>
        <DepthPlane k={1.3}>
          <g opacity={0.45}>
            {[110, 320, 530, 740, 950].map((x) => (
              <rect key={x} x={x} y={650} width={30} height={510} fill={t.concreteLight} />
            ))}
          </g>
        </DepthPlane>
        <DepthPlane k={1.0}>
          {/* Part 1: Jakarta/Senayan map card + 1962 + 100.000 */}
          {mapOut > 0.01 && (
            <MapJakarta
              t={t}
              enterProgress={mapEnter}
              yearProgress={yearProg}
              crowdProgress={crowdProg}
            />
          )}

          {/* Part 2: 48 m cantilever profile + human spectator scale marker */}
          {profileIn > 0.01 && (
            <g opacity={profileIn}>
              <GbkProfileScale48m t={t} rulerProgress={rulerProg} />
              {/* Realistic human scale spectator standing on stadium concourse under 48 m overhang */}
              <Figure t={figureTheme(t)} kind="mas" x={845} y={1142} scale={0.32} flip tilt={-8} />
              <g transform="translate(845 925)">
                <rect x={-95} y={-26} width={190} height={46} rx={12} fill={t.panel} stroke={t.textSoft} strokeWidth={2.5} />
                <text x={0} y={7} textAnchor="middle" fill={t.text} fontFamily={t.fontBody} fontWeight={700} fontSize={22}>
                  Skala 1,7 m
                </text>
              </g>
            </g>
          )}
        </DepthPlane>
        <DepthPlane k={0.62} blur={2.0}>
          <StadiumForegroundPlane t={t} variant="tribune" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
