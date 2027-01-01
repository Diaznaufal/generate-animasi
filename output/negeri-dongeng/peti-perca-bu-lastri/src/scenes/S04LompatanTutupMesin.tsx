import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L } from "../art/Kit";
import {
  KioskForegroundFloor,
  KioskInteriorWall,
  MarketSky,
  ScrapChest,
  ThreadSpoolRack,
  TimeLeapCard15Y,
  VintageSewingMachine,
} from "../art/TailorProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[3];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S04LompatanTutupMesin: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const ftOld = figureTheme(t, "lastriOld");
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const berlaluAt = CLOCK.word("berlalu");
  const menyelimutiAt = CLOCK.word("menyelimuti");

  const cardProgress = interpolate(frame, [0, berlaluAt + 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardFade = interpolate(frame, [berlaluAt + 14, berlaluAt + 34], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cloth cover slowly drapes down over vintage sewing machine
  const coverP = interpolate(frame, [menyelimutiAt - 18, menyelimutiAt + 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Cool dusk/night sky above cutaway roof (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <MarketSky t={t} frame={frame} night />
        </DepthPlane>

        {/* Plane 2: Distant market rooftops behind cutaway (k = 3.5) */}
        <DepthPlane k={3.5} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-320} y={560} width={1720} height={640} fill={mixHex(t.panel, t.sky, 0.45)} stroke={t.outline} strokeWidth={3} />}
            layers={["stucco"]}
          />
        </DepthPlane>

        {/* Plane 3: Cutaway kiosk roof beam & interior wall (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <KioskInteriorWall t={t} windowX={120} windowY={620} windowW={240} windowH={260} />
          {/* Cutaway timber roof beam framing top of kiosk */}
          <TexOver
            shape={<path d="M -260 560 L 540 440 L 1340 560 L 1340 605 L -260 605 Z" fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={5} />}
            layers={["wood", "under"]}
          />
          <ThreadSpoolRack t={t} ft={ftOld} x={810} y={715} mode="two" />
        </DepthPlane>

        {/* Plane 4: Time leap card above + aging Bu Lastri draping cloth over sewing machine (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {/* Big untextured 15 TAHUN time-leap card visible during opening crane start */}
          {cardFade > 0.01 ? (
            <g opacity={cardFade}>
              <TimeLeapCard15Y t={t} ft={ftOld} x={540} y={540} progress={cardProgress} />
            </g>
          ) : null}

          <VintageSewingMachine t={t} x={600} y={968} scale={0.78} coverProgress={coverP} />
          <ScrapChest t={t} x={600} y={1088} scale={0.72} lidOpen={0.35} mode="dim" />

          {/* Older gray-haired Bu Lastri gently lowering the dust cover */}
          <Figure
            t={ftOld}
            kind="wife"
            x={376}
            y={1138}
            scale={0.62}
            lean={8}
            tilt={12}
            handL={REST_L}
            handR={{ x: 145, y: -380 + coverP * 68 }}
          />

          <Motes x={240} y={620} w={600} h={420} count={14} color={t.textSoft} size={3} opacity={0.32} />
        </DepthPlane>

        {/* Plane 5: Foreground floor (k = 0.62) */}
        <DepthPlane k={0.62} anchor={SCENE.anchor} blur={2.4}>
          <KioskForegroundFloor t={t} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
