import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R, toLocal } from "../art/Kit";
import {
  FarMarketRoofs,
  KioskForegroundFloor,
  MarketSky,
  MeasuringTapeNeck,
  PartyGownBoutique,
  ScrapChest,
  VintageSewingMachine,
} from "../art/TailorProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[0];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S01HookDuaKios: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const petiAt = CLOCK.word("peti");
  const lidOpen = interpolate(frame, [petiAt - 18, petiAt + 14], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const shimmer = Math.sin(frame * 0.045);

  // Bu Lastri stands at her wooden kiosk on the right, gently tending the red-white scrap chest
  const lastriX = 835;
  const lastriY = 1090;
  const lastriScale = 0.56;
  const reach = interpolate(frame, [petiAt - 16, petiAt + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
  const chestTarget = toLocal({ x: 742, y: 970 }, lastriX, lastriY, lastriScale);

  // Neighbor tailor gently gestures toward party gown display on left
  const neighborSway = Math.sin(frame * 0.06) * 4;

  // Brief warm silhouette glimmer of future uniform visitors when narration jumps 15 years
  const limaAt = CLOCK.word("Lima");
  const futureHint = interpolate(frame, [limaAt, limaAt + 24, SCENE.durationInFrames - 18], [0, 0.32, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Sky (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <MarketSky t={t} frame={frame} />
        </DepthPlane>

        {/* Plane 2: Far market roofs (k = 5.5) */}
        <DepthPlane k={5.5} anchor={SCENE.anchor}>
          <FarMarketRoofs t={t} />
        </DepthPlane>

        {/* Plane 3: Mid market alley walls & distant canopies (k = 2.2) */}
        <DepthPlane k={2.2} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-320} y={560} width={1740} height={640} fill={mixHex(t.marketWall, t.horizon, 0.3)} stroke={t.outline} strokeWidth={3.5} />}
            layers={["stucco"]}
          />
          <TexOver
            shape={<rect x={-320} y={1020} width={1740} height={260} fill={mixHex(t.marketFloor, t.ground, 0.3)} stroke={t.outline} strokeWidth={3.5} />}
            layers={["stone", "patches"]}
          />
          <Sway x={520} y={960} amp={2.2} period={95}>
            <Foliage cx={520} cy={900} r={54} fill={t.foliageGreen} stroke={t.outline} />
          </Sway>
        </DepthPlane>

        {/* Plane 4: Two tailor shop facades side by side (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          {/* Left: Modern party-gown boutique */}
          <PartyGownBoutique t={t} x={270} y={920} shimmer={shimmer} />

          {/* Right: Bu Lastri's humble wooden tailor kiosk with real open doorway & window */}
          <g transform="translate(790 920)">
            {/* Dark cozy interior backdrop behind doorway */}
            <rect x={-210} y={-340} width={420} height={540} fill={mixHex(t.panel, t.kioskWoodDark, 0.52)} />
            {/* Wooden plank facade with doorway cutout */}
            <TexOver
              shape={
                <path
                  d="M -224 -360 H 224 V 205 H -224 Z M -165 -235 V 205 H 165 V -235 Z"
                  fillRule="evenodd"
                  fill={t.kioskWood}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
              layers={["woodV", "slab"]}
            />
            {/* Sloped rustic timber awning */}
            <TexOver
              shape={<path d="M -242 -360 L 242 -360 L 260 -296 L -256 -296 Z" fill={t.structure} stroke={t.outline} strokeWidth={4.5} />}
              layers={["fabric", "under"]}
            />
            {/* Warm hanging yellow bulb inside kiosk */}
            <line x1={0} y1={-235} x2={0} y2={-186} stroke={t.outline} strokeWidth={3.5} />
            <circle cx={0} cy={-174} r={14} fill={t.accent} stroke={t.outline} strokeWidth={3} />
          </g>
        </DepthPlane>

        {/* Plane 5: Actors & focal props (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Left shopkeeper standing neatly near party gowns */}
          <Figure
            t={figureTheme(t, "neighborTailor")}
            kind="wife"
            x={392}
            y={1088}
            scale={0.55}
            flip
            tilt={neighborSway * 0.4}
            handL={{ x: -82, y: -338 + neighborSway }}
            handR={REST_R}
          />

          {/* Vintage sewing table & red-white scrap chest under it inside right kiosk */}
          <VintageSewingMachine t={t} x={730} y={928} scale={0.54} />
          <ScrapChest t={t} x={718} y={1026} scale={0.62} lidOpen={lidOpen} mode="scraps" />

          {/* Bu Lastri with measuring tape tending the wooden scrap chest */}
          <Figure
            t={figureTheme(t, "lastri")}
            kind="wife"
            x={lastriX}
            y={lastriY}
            scale={lastriScale}
            flip
            lean={-reach * 6}
            tilt={-reach * 8}
            pin={<MeasuringTapeNeck t={t} />}
            handL={reach > 0.05 ? { x: REST_L.x + (chestTarget.x - REST_L.x) * reach * 0.65, y: REST_L.y + (chestTarget.y - REST_L.y) * reach * 0.65 } : REST_L}
            handR={REST_R}
          />

          {/* Subtle golden future glimpse of neat uniformed silhouettes during 15-year hook line */}
          {futureHint > 0.02 ? (
            <g opacity={futureHint}>
              <Figure t={figureTheme(t, "alumniTeacher")} kind="mas" x={615} y={1105} scale={0.48} />
              <Figure t={figureTheme(t, "alumniNurse")} kind="wife" x={675} y={1112} scale={0.48} />
              <Figure t={figureTheme(t, "alumniOffice")} kind="mas" x={915} y={1108} scale={0.48} flip />
            </g>
          ) : null}

          <Motes x={480} y={560} w={520} h={460} count={18} color={t.accent} size={3.5} opacity={0.55} />
        </DepthPlane>

        {/* Plane 6: Foreground market alley curb & plants (k = 0.65) */}
        <DepthPlane k={0.65} anchor={SCENE.anchor} blur={2}>
          <KioskForegroundFloor t={t} outdoor />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
