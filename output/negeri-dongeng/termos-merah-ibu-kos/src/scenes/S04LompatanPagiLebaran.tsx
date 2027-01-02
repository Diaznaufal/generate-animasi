import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L } from "../art/Kit";
import {
  AlleySky,
  FarKampungRoofs,
  KetupatBunting,
  PorchForegroundFloor,
  ThreeThermosesBench,
  TimeLeapCard12Y,
} from "../art/KosProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[3];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S04LompatanPagiLebaran: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const memutihAt = CLOCK.word("memutih");
  const cardScale = interpolate(frame, [0, 12], [0.76, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
  });
  const cardOpacity = interpolate(frame, [0, 8, memutihAt + 12, memutihAt + 28], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle head turn toward alley right before Lebaran visitors arrive
  const lookOut = interpolate(frame, [SCENE.durationInFrames - 45, SCENE.durationInFrames - 10], [0, -0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Calm Lebaran morning sky (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <AlleySky t={t} frame={frame} mode="morning" />
        </DepthPlane>

        {/* Plane 2: Far kampung roofs (k = 5.5) */}
        <DepthPlane k={5.5} anchor={SCENE.anchor}>
          <FarKampungRoofs t={t} />
        </DepthPlane>

        {/* Plane 3: Quiet alley walls & open gate (k = 2.2) */}
        <DepthPlane k={2.2} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-320} y={660} width={1720} height={480} fill={mixHex(t.kosPlaster, t.horizon, 0.32)} stroke={t.outline} strokeWidth={3.5} />}
            layers={["stucco"]}
          />
          <Sway x={210} y={960} amp={2} period={96}>
            <Foliage cx={210} cy={900} r={54} fill={t.foliageGreen} stroke={t.outline} />
          </Sway>
        </DepthPlane>

        {/* Plane 4: Cutaway kos terrace facade with ketupat morning bunting (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <g transform="translate(540 940)">
            {/* Cutaway roof gable */}
            <TexOver
              shape={<path d="M -390 -240 L 0 -365 L 390 -240 L 368 -182 L -368 -182 Z" fill={t.structure} stroke={t.outline} strokeWidth={5} />}
              layers={["wood", "under"]}
            />
            {/* Clean plastered kos front wall */}
            <TexOver
              shape={<rect x={-350} y={-182} width={700} height={385} fill={t.kosPlaster} stroke={t.outline} strokeWidth={5} />}
              layers={["plaster", "slab"]}
            />
            {/* Open wooden doorway and curtained window */}
            <TexOver
              shape={<rect x={-260} y={-110} width={148} height={310} rx={5} fill={t.kosWood} stroke={t.outline} strokeWidth={4.5} />}
              layers={["woodV"]}
            />
            <rect x={115} y={-95} width={156} height={128} rx={5} fill={mixHex(t.panel, t.horizon, 0.45)} stroke={t.outline} strokeWidth={4.5} />
            <TexOver
              shape={<path d="M 118 -92 H 174 Q 158 -26 118 30 Z" fill={t.lebaranCream} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
            />
            <KetupatBunting t={t} x={0} y={-174} frame={frame} />
          </g>
        </DepthPlane>

        {/* Plane 5: Graying Bu Ratna sitting alone on Lebaran morning terrace + 12 TAHUN card (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Wooden bench with 1 worn red thermos */}
          <ThreeThermosesBench t={t} x={560} y={1072} frame={frame} count={1} faded steam={false} />

          {/* Older graying Bu Ratna sitting quietly alone on bench */}
          <Figure
            kind="wife"
            t={figureTheme(t, "ratnaOld")}
            x={476}
            y={1162}
            scale={0.55}
            sit={0.94}
            lean={4}
            tilt={4}
            look={lookOut}
            handL={REST_L}
            handR={{ x: 52, y: -255 }}
          />

          {/* Large crisp untextured 12 TAHUN time-leap card above roof */}
          <TimeLeapCard12Y t={t} x={540} y={640} frame={frame} opacity={cardOpacity} scale={cardScale} />
          <Motes count={10} color={t.text} x={240} y={540} w={600} h={480} opacity={0.26} />
        </DepthPlane>

        {/* Plane 6: Foreground porch paving & plants (k = 0.64) */}
        <DepthPlane k={0.64} anchor={SCENE.anchor} blur={2.4}>
          <PorchForegroundFloor t={t} mode="alley" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
