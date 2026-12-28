import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes } from "../kit/cinema/DepthStage";
import { Figure } from "../art/Kit";
import {
  FarKampungPlane,
  RainCurtain,
  SchoolGateWallPlane,
  StorySky,
  TapedUmbrella,
  UmbrellaBucket,
  WetYardForeground,
} from "../art/StoryProps";
import { figureTheme, getTheme, mixHex } from "../theme";
import { depthKeys, pop, ramp, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S01_Hook_PayungGerbang";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S01HookPayungGerbang: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("warm");

  // Pak Yanto steps out of the shed doorway carrying the bucket of 20 taped umbrellas
  const stepOut = ramp(frame, Math.max(25, clock.word("Pak") - 12), 48);
  const doorOpen = ramp(frame, Math.max(15, clock.word("Pak") - 22), 26);
  const yantoX = interpolate(stepOut, [0, 1], [810, 680]);
  const walkPhase = stepOut > 0.02 && stepOut < 0.98 ? frame * 0.28 : 0;

  // People running into shelter on the left during the opening words
  const shelterRun = ramp(frame, 4, 34);
  const citizenX = interpolate(shelterRun, [0, 1], [350, 255]);
  const kidLeftX = interpolate(shelterRun, [0, 1], [425, 340]);

  // Brief foreshadowing silhouette of umbrellas in the far alley on "Lima belas tahun kemudian..."
  const foreshadowOp = interpolate(
    frame,
    [clock.word("Lima") - 6, clock.word("deretan") + 6, spec.durationInFrames - 8],
    [0, 0.92, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
  );
  const bucketPop = pop(frame, Math.max(40, clock.word("dua") - 4));

  return (
    <CineScene keys={[]} lighting={lighting}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.15}>
        <DepthPlane k={40}>
          <StorySky t={t} mode="rain" />
        </DepthPlane>
        <DepthPlane k={5.0}>
          <FarKampungPlane t={t} yBase={1020} />
          <RainCurtain t={t} count={28} speed={18} opacity={0.32} />
        </DepthPlane>
        <DepthPlane k={2.2}>
          {/* Distant elementary school classroom building */}
          <rect x={-160} y={840} width={1400} height={380} fill={mixHex(t.schoolWall, t.sky, 0.22)} stroke={t.outline} strokeWidth={3.5} />
          <polygon points="-190,842 1270,842 1210,740 -130,740" fill={mixHex(t.roofTile, t.sky, 0.18)} stroke={t.outline} strokeWidth={3.5} />
          {[60, 240, 420, 640, 820].map((wx) => (
            <rect key={wx} x={wx} y={910} width={110} height={95} rx={6} fill={mixHex(t.panel, t.accent, 0.22)} stroke={t.outline} strokeWidth={3} />
          ))}
        </DepthPlane>
        <DepthPlane k={1.25}>
          <SchoolGateWallPlane t={t} shedDoorOpen={doorOpen} />
          <Motes x={710} y={760} w={200} h={340} count={14} color={t.accent} size={3.2} opacity={0.45} />
        </DepthPlane>
        <DepthPlane k={1.0}>
          {/* Sheltering people under left awning */}
          <Figure
            t={figureTheme(t, "citizen")}
            kind="wife"
            x={citizenX}
            y={1130}
            scale={0.44}
            lean={6 * (1 - shelterRun)}
            walk={shelterRun < 0.95 ? frame * 0.35 : 0}
            handL={{ x: -38, y: -335 }}
            handR={{ x: 26, y: -585 }}
          />
          <Figure
            t={figureTheme(t, "student")}
            kind="mas"
            x={kidLeftX}
            y={1133}
            scale={0.31}
            lean={8 * (1 - shelterRun)}
            walk={shelterRun < 0.95 ? frame * 0.42 : 0}
            handR={{ x: 42, y: -460 }}
          />

          {/* Pak Yanto stepping out of the shed carrying the bucket of 20 taped umbrellas */}
          <Figure
            t={figureTheme(t, "janitor")}
            kind="mas"
            x={yantoX}
            y={1140}
            scale={0.48}
            flip
            lean={-4}
            tilt={-6}
            walk={walkPhase}
            handL={{ x: 64, y: -335 }}
            handR={{ x: 86, y: -340 }}
          />
          <g
            transform={`translate(${(yantoX - 105).toFixed(1)} 955) scale(${(0.85 + 0.15 * bucketPop).toFixed(3)}) translate(${-(yantoX - 105).toFixed(1)} -955)`}
          >
            <UmbrellaBucket t={t} x={yantoX - 105} y={955} scale={0.92} showNumber />
          </g>

          {/* Subtle warm foreshadowing ribbon of open umbrellas when mentioning 15 years later */}
          {foreshadowOp > 0.02 && (
            <g opacity={foreshadowOp}>
              <rect x={230} y={530} width={620} height={116} rx={22} fill={t.panel} stroke={t.accent} strokeWidth={4} />
              <TapedUmbrella t={t} x={315} y={595} scale={0.34} color={t.umbrellaRed} />
              <TapedUmbrella t={t} x={390} y={592} scale={0.34} color={t.umbrellaOchre} />
              <TapedUmbrella t={t} x={465} y={595} scale={0.34} color={t.umbrellaTeal} />
              <text x={665} y={582} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={36}>
                15 TAHUN LAGI
              </text>
              <text x={665} y={622} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontDisplay} fontWeight={700} fontSize={24}>
                DERETAN PAYUNG DI GANG
              </text>
            </g>
          )}
          <RainCurtain t={t} count={52} speed={28} opacity={0.55} />
        </DepthPlane>
        <DepthPlane k={0.65} blur={1.8}>
          <WetYardForeground t={t} />
          <RainCurtain t={t} count={18} speed={34} opacity={0.38} boundsY={[900, 1960]} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
