import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { CineScene, Glow, Rays } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { TowerCutaway } from "../art/TowerCutaway";
import { getTheme, mixHex } from "../theme";
import { depthKeys, pop, sceneClock, sceneLighting, sceneSpec } from "../timing";

const ID = "S03_Bandul_Lift";
const spec = sceneSpec(ID);
const clock = sceneClock(ID);
const keys = depthKeys(ID);
const lighting = sceneLighting(ID);

export const S03BandulLift: React.FC = () => {
  const frame = useCurrentFrame();
  const t = getTheme("night");

  const liftProgress = interpolate(frame, [6, spec.durationInFrames - 16], [0.05, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const liftInsetPop = pop(frame, Math.max(20, clock.word("seperti") - 4));
  const shaftBeamColor = mixHex(t.horizon, t.text, 0.45);

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={spec.anchor} drift={spec.drift} impacts={spec.impacts} dof={1.2}>
        {/* Plane k=40: Analytical blueprint-night sky seen through open tower lattice */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="ampera-aha-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.sky} />
              <stop offset="100%" stopColor={t.horizon} />
            </linearGradient>
          </defs>
          <rect x={-900} y={-700} width={2880} height={2800} fill="url(#ampera-aha-sky)" />
          <Rays
            ray={{ x: 240, y: 380, angle: 42, length: 1100, spread: 28, count: 4, color: shaftBeamColor, intensity: 0.34 }}
            frame={frame}
            index={3}
          />
          <Motes x={120} y={360} w={840} h={760} count={24} color={t.accent} size={4.5} seed={7} opacity={0.65} />
        </DepthPlane>

        {/* Plane k=3.8: Far Sungai Musi water horizon visible through tower opening (swells on dolly-zoom) */}
        <DepthPlane k={3.8}>
          <rect x={-600} y={950} width={2280} height={1100} fill={mixHex(t.musiWaterDeep, t.sky, 0.35)} />
          {Array.from({ length: 8 }, (_, i) => {
            const y = 985 + i * 38;
            const x = ((i * 190 + frame * 1.1) % 1400) - 160;
            return <path key={i} d={`M${x} ${y} q60 -4 120 0`} fill="none" stroke={t.horizon} strokeWidth={3} opacity={0.35} strokeLinecap="round" />;
          })}
        </DepthPlane>

        {/* Plane k=1.3: Rear interior steel lattice ribs of the tower shaft */}
        <DepthPlane k={1.3}>
          <g opacity={0.55}>
            {[480, 650, 820, 990].map((y, i) => (
              <g key={i}>
                <line x1={210} y1={y} x2={450} y2={y + 120} stroke={t.amperaRedDark} strokeWidth={10} />
                <line x1={450} y1={y} x2={210} y2={y + 120} stroke={t.amperaRedDark} strokeWidth={10} />
              </g>
            ))}
          </g>
        </DepthPlane>

        {/* Plane k=1.0: Hero cutaway of twin 500-ton counterweights, pulleys, rising deck, cargo ship, and Lift inset */}
        <DepthPlane k={1.0}>
          <Glow light={{ x: 330, y: 465, radius: 220, color: t.accent, intensity: 0.45 }} frame={frame} index={4} />
          <TowerCutaway t={t} liftProgress={liftProgress} liftInsetPop={liftInsetPop} />
        </DepthPlane>

        {/* Plane k=0.62: Foreground machine-room steel floor girder filling lower third */}
        <DepthPlane k={0.62} blur={2.2}>
          <TexOver
            shape={<rect x={-320} y={1495} width={1720} height={580} fill={mixHex(t.panel, t.ground, 0.4)} stroke={t.outline} strokeWidth={5} />}
            layers={["stone", "patches"]}
            seed={81}
          />
          <TexOver
            shape={<rect x={-320} y={1470} width={1720} height={38} fill={t.amperaRedDark} stroke={t.outline} strokeWidth={4} />}
            layers={["plaster", "slab"]}
            seed={82}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
