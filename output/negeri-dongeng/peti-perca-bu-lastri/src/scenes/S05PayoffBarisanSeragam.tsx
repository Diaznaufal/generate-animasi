import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { Birds, DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import {
  FarMarketRoofs,
  KioskForegroundFloor,
  KioskInteriorWall,
  MarketSky,
  MeasuringTapeNeck,
  NewSewingMachine,
  ScrapChest,
  ThreadSpoolRack,
} from "../art/TailorProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[4];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S05PayoffBarisanSeragam: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const ftOld = figureTheme(t, "lastriOld");
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const ramaiAt = CLOCK.word("ramai");
  const mesinAt = CLOCK.word("mesin");
  const petiAt = CLOCK.word("Peti");
  const landAt = KEYS[5]?.at ?? CLOCK.word("barisan");

  // Smooth arrival of uniformed adult alumni from doorway into the kiosk
  const crowdIn = interpolate(frame, [ramaiAt - 12, ramaiAt + 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  // New electric sewing machine placed gently onto wooden table
  const machinePlace = interpolate(frame, [mesinAt - 14, mesinAt + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  // Wooden chest blooms open with fresh full rolls of fabric
  const chestFill = interpolate(frame, [petiAt - 14, petiAt + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const walkStep = crowdIn < 0.98 ? frame * 0.28 : 0;

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Golden morning sky & birds outside open doorway/window (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <MarketSky t={t} frame={frame} />
          <Birds x={120} y={360} w={880} h={160} count={4} size={13} color={t.panel} speed={1.3} seed={5} />
        </DepthPlane>

        {/* Plane 2: Far market roofs visible through open doorway (k = 5.5) */}
        <DepthPlane k={5.5} anchor={SCENE.anchor}>
          <FarMarketRoofs t={t} />
        </DepthPlane>

        {/* Plane 3: Outside market alley & continuing line of uniformed alumni (k = 2.2) */}
        <DepthPlane k={2.2} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-260} y={540} width={1640} height={640} fill={mixHex(t.marketWall, t.horizon, 0.35)} stroke={t.outline} strokeWidth={3} />}
            layers={["stucco"]}
          />
          <Sway x={920} y={950} amp={2.4} period={90}>
            <Foliage cx={920} cy={880} r={46} fill={t.foliageGreen} stroke={t.outline} />
          </Sway>
          {/* More alumni standing warmly outside in the sunny market alley */}
          <g opacity={crowdIn}>
            <Figure t={figureTheme(t, "alumniOffice")} kind="mas" x={845} y={1085} scale={0.48} flip />
            <Figure t={figureTheme(t, "alumniTeacher")} kind="wife" x={920} y={1092} scale={0.47} flip />
          </g>
        </DepthPlane>

        {/* Plane 4: Kiosk interior back wall with wide open doorway & full colorful thread rack (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <KioskInteriorWall t={t} windowX={100} windowY={430} windowW={250} windowH={280} doorOpen />
          <ThreadSpoolRack t={t} ft={ftOld} x={520} y={555} mode="full" />
        </DepthPlane>

        {/* Plane 5: Bu Lastri, new sewing machine on wooden table, chest filled with new fabric rolls, uniformed alumni (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Wooden worktable */}
          <g transform="translate(465 936)">
            <rect x={-130} y={10} width={16} height={154} rx={4} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
            <rect x={114} y={10} width={16} height={154} rx={4} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
            <TexOver
              shape={<rect x={-152} y={-8} width={304} height={24} rx={7} fill={t.kioskWood} stroke={t.outline} strokeWidth={4.5} />}
              layers={["wood", "slab"]}
            />
          </g>

          {/* Brand-new sewing machine placed gently onto the table */}
          {machinePlace > 0.02 ? (
            <g transform={`translate(0 ${(1 - machinePlace) * -48})`} opacity={Math.min(1, machinePlace * 2.2)}>
              <NewSewingMachine t={t} x={470} y={928} scale={0.78} />
            </g>
          ) : null}

          {/* Wooden chest now filled with vibrant fresh rolls of cloth */}
          <ScrapChest
            t={t}
            x={470}
            y={1048}
            scale={0.76}
            lidOpen={1}
            mode={chestFill > 0.35 ? "newRolls" : "scraps"}
          />

          {/* Bu Lastri standing warmly and upright again, measuring tape back around her neck */}
          <Figure
            t={ftOld}
            kind="wife"
            x={280}
            y={1104}
            scale={0.62}
            tilt={-3}
            pin={<MeasuringTapeNeck t={t} />}
            handL={REST_L}
            handR={{ x: 112, y: -335 }}
          />

          {/* Front row of adult alumni in crisp professional uniforms (teacher khaki, nurse white, office blue) */}
          <g transform={`translate(${(1 - crowdIn) * 180} 0)`} opacity={0.2 + crowdIn * 0.8}>
            <Figure
              t={figureTheme(t, "alumniTeacher")}
              kind="mas"
              x={658}
              y={1104}
              scale={0.6}
              flip
              walk={walkStep}
              handL={REST_L}
              handR={{ x: 96, y: -332 }}
            />
            <Figure
              t={figureTheme(t, "alumniNurse")}
              kind="wife"
              x={788}
              y={1108}
              scale={0.59}
              flip
              walk={walkStep + 1.2}
              handL={REST_L}
              handR={REST_R}
            />
            <Figure
              t={figureTheme(t, "alumniOffice")}
              kind="mas"
              x={914}
              y={1110}
              scale={0.6}
              flip
              walk={walkStep + 2.4}
              handL={REST_L}
              handR={REST_R}
            />
          </g>

          <Motes x={180} y={420} w={740} h={560} count={26} color={t.accent} size={4} opacity={0.72} />
        </DepthPlane>

        {/* Plane 6: Foreground floor & golden glow (k = 0.62) */}
        <DepthPlane k={0.62} anchor={SCENE.anchor} blur={2.2}>
          <KioskForegroundFloor t={t} />
        </DepthPlane>
      </DepthStage>

      {/* Golden LandBloom landing cleanly on the payoff line */}
      <LandBloom at={landAt} length={28} x={540} y={760} color={t.accent} strength={0.42} />
    </CineScene>
  );
};
