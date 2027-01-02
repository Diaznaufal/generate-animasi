import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R, toLocal } from "../art/Kit";
import {
  AlleySky,
  KitchenGingerPot,
  PorchForegroundFloor,
  RainStreaks,
  RedThermos,
  WallClock2200,
} from "../art/KosProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[1];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S02RutinitasJahePintu: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const whipAt = CLOCK.word("Perantau");
  const isCorridor = frame >= whipAt - 4;

  // Part 1: Kitchen 22.00 pouring hot ginger tea into 3 red thermoses
  const menyeduhAt = CLOCK.word("menyeduh");
  const pourProg = interpolate(frame, [menyeduhAt - 10, menyeduhAt + 14, whipAt - 16], [0, 1, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

  // Part 2: Corridor doorway handover ("Minum selagi hangat.")
  const minumAt = CLOCK.word("Minum");
  const handover = interpolate(frame, [minumAt - 18, minumAt + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const tetanggaAt = CLOCK.word("tetangga");
  const headShake = frame >= tetanggaAt - 8 ? Math.sin((frame - tetanggaAt) * 0.25) * 9 : 0;

  const ratnaKitchenX = 360;
  const ratnaKitchenY = 1125;
  const ratnaKitchenScale = 0.62;
  const potTarget = toLocal({ x: 444, y: 842 }, ratnaKitchenX, ratnaKitchenY, ratnaKitchenScale);
  const ratnaKitchenHandR = {
    x: REST_R.x + (potTarget.x - REST_R.x) * Math.max(0.45, pourProg),
    y: REST_R.y + (potTarget.y - REST_R.y) * Math.max(0.45, pourProg),
  };

  const ratnaCorrX = 505;
  const ratnaCorrY = 1108;
  const ratnaCorrScale = 0.58;
  const doorPassTarget = toLocal({ x: 615, y: 902 }, ratnaCorrX, ratnaCorrY, ratnaCorrScale);
  const ratnaCorrHandR = {
    x: REST_R.x + (doorPassTarget.x - REST_R.x) * handover,
    y: REST_R.y + (doorPassTarget.y - REST_R.y) * handover,
  };

  const perantauX = 720;
  const perantauY = 1108;
  const perantauScale = 0.58;
  const receiveTargetRaw = toLocal({ x: 615, y: 908 }, perantauX, perantauY, perantauScale);
  const receiveTarget = { x: -receiveTargetRaw.x, y: receiveTargetRaw.y };
  const perantauHandR = {
    x: REST_R.x + (receiveTarget.x - REST_R.x) * handover,
    y: REST_R.y + (receiveTarget.y - REST_R.y) * handover,
  };

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.2}>
        {/* Plane 1: Outside night sky (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <AlleySky t={t} frame={frame} mode="night" />
        </DepthPlane>

        {/* Plane 2: Outside neighbor fence seen through window / corridor end (k = 3.4) */}
        <DepthPlane k={3.4} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-260} y={760} width={1600} height={360} fill={mixHex(t.kosPlaster, t.panel, 0.55)} stroke={t.outline} strokeWidth={4} />}
            layers={["stucco"]}
          />
          {isCorridor ? (
            <g>
              {/* Neighbor standing behind fence shaking head */}
              <Figure
                kind="mas"
                t={figureTheme(t, "neighbor")}
                x={885}
                y={1045}
                scale={0.44}
                flip
                tilt={headShake}
                handL={REST_L}
                handR={{ x: 40, y: -320 }}
              />
              {/* Fence slats in front of neighbor */}
              {Array.from({ length: 10 }).map((_, idx) => (
                <rect
                  key={idx}
                  x={745 + idx * 32}
                  y={855}
                  width={14}
                  height={210}
                  fill={t.kosWoodDark}
                  stroke={t.outline}
                  strokeWidth={2.5}
                />
              ))}
            </g>
          ) : null}
          <RainStreaks t={t} frame={frame} xMin={80} xMax={980} yMin={420} yMax={1080} />
        </DepthPlane>

        {/* Plane 3: Kitchen wall OR Kos corridor doors (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          {!isCorridor ? (
            <g>
              {/* Cozy kitchen plaster wall with real window cutout on left */}
              <TexOver
                shape={
                  <path
                    d="M -220 200 H 1300 V 1260 H -220 Z M 110 470 V 790 H 355 V 470 Z"
                    fillRule="evenodd"
                    fill={t.kosPlaster}
                    stroke={t.outline}
                    strokeWidth={5}
                  />
                }
                layers={["plaster", "slab"]}
              />
              {/* Kitchen window frame & curtain */}
              <rect x={110} y={470} width={245} height={320} fill="none" stroke={t.kosWoodDark} strokeWidth={12} />
              <line x1={232} y1={470} x2={232} y2={790} stroke={t.kosWoodDark} strokeWidth={7} />
              <TexOver
                shape={<path d="M 116 476 H 178 Q 162 610 116 740 Z" fill={t.lebaranCream} stroke={t.outline} strokeWidth={3} />}
                layers={["fabric"]}
              />
              {/* Wooden kitchen shelf with mugs */}
              <TexOver
                shape={<rect x={655} y={670} width={285} height={22} rx={4} fill={t.kosWood} stroke={t.outline} strokeWidth={4} />}
                layers={["wood", "under"]}
              />
              {[700, 765, 830].map((mx, i) => (
                <rect key={i} x={mx} y={632} width={34} height={38} rx={5} fill={t.lebaranCream} stroke={t.outline} strokeWidth={3} />
              ))}
              {/* Clean untextured wall clock showing 22.00 */}
              <WallClock2200 t={t} x={520} y={530} frame={frame} />
              {/* Warm hanging bulb */}
              <line x1={520} y1={240} x2={520} y2={350} stroke={t.outline} strokeWidth={4} />
              <circle cx={520} cy={365} r={18} fill={t.bulbGlow} stroke={t.outline} strokeWidth={3.5} />
            </g>
          ) : (
            <g>
              {/* Kos corridor plaster wall with open right end toward neighbor fence */}
              <TexOver
                shape={
                  <path
                    d="M -220 200 H 1300 V 1260 H -220 Z M 740 440 V 1120 H 1040 V 440 Z"
                    fillRule="evenodd"
                    fill={t.kosPlaster}
                    stroke={t.outline}
                    strokeWidth={5}
                  />
                }
                layers={["plaster", "slab"]}
              />
              {/* Two kos wooden doors */}
              <TexOver
                shape={<rect x={160} y={590} width={165} height={510} rx={5} fill={t.kosWood} stroke={t.outline} strokeWidth={4.5} />}
                layers={["woodV"]}
              />
              {/* Half-open room door with warm inner glow */}
              <rect x={545} y={590} width={165} height={510} fill={mixHex(t.bulbGlow, t.kosWoodDark, 0.45)} stroke={t.outline} strokeWidth={4.5} />
              <TexOver
                shape={<path d="M 545 590 L 610 612 L 610 1085 L 545 1100 Z" fill={t.kosWood} stroke={t.outline} strokeWidth={4.5} />}
                layers={["woodV"]}
              />
              {/* Fixed rent board on corridor pillar (no extra charge) */}
              <g transform="translate(425 655)">
                <TexOver
                  shape={<rect x={-96} y={-50} width={192} height={100} rx={8} fill={t.kosWood} stroke={t.outline} strokeWidth={4} />}
                  layers={["wood"]}
                />
                <rect x={-84} y={-36} width={168} height={72} rx={5} fill={t.panel} />
                <text x={0} y={-6} textAnchor="middle" fill={t.text} fontFamily={t.fontDisplay} fontWeight={800} fontSize={18}>
                  SEWA TETAP
                </text>
                <text x={0} y={20} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={800} fontSize={16}>
                  TERMOS GRATIS
                </text>
              </g>
            </g>
          )}
        </DepthPlane>

        {/* Plane 4: Actors & ginger pouring / doorway handover (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          {!isCorridor ? (
            <g>
              {/* Bu Ratna pouring ginger tea into 3 red thermoses */}
              <Figure
                kind="wife"
                t={figureTheme(t, "ratna")}
                x={ratnaKitchenX}
                y={ratnaKitchenY}
                scale={ratnaKitchenScale}
                tilt={6 * pourProg}
                lean={4 * pourProg}
                handL={REST_L}
                handR={ratnaKitchenHandR}
              />
              {/* Wooden kitchen table with woven tablecloth */}
              <TexOver
                shape={<rect x={390} y={960} width={520} height={190} rx={8} fill={t.kosWood} stroke={t.outline} strokeWidth={4.5} />}
                layers={["wood", "under"]}
              />
              <TexOver
                shape={<rect x={410} y={960} width={480} height={38} rx={5} fill={t.lebaranCream} stroke={t.outline} strokeWidth={3.5} />}
                layers={["fabric"]}
              />
              {/* Three red thermoses on kitchen table */}
              <RedThermos t={t} x={555} y={960} scale={0.94} frame={frame} steam />
              <RedThermos t={t} x={648} y={960} scale={0.94} frame={frame + 12} steam />
              <RedThermos t={t} x={742} y={960} scale={0.94} frame={frame + 24} steam />
              {/* Steaming ginger kettle pouring into first thermos */}
              <KitchenGingerPot t={t} x={488} y={842} frame={frame} pouring={pourProg} />
            </g>
          ) : (
            <g>
              {/* Perantau arriving drenched in rain on left */}
              <Figure
                kind="mas"
                t={figureTheme(t, "perantauRain")}
                x={275}
                y={1112}
                scale={0.55}
                lean={4}
                tilt={6}
                handL={{ x: -35, y: -330 }}
                handR={{ x: 40, y: -325 }}
              />
              {/* Bu Ratna handing steaming red thermos at the door */}
              <Figure
                kind="wife"
                t={figureTheme(t, "ratna")}
                x={ratnaCorrX}
                y={ratnaCorrY}
                scale={ratnaCorrScale}
                tilt={4 * handover}
                lean={3 * handover}
                handL={REST_L}
                handR={ratnaCorrHandR}
                holdR={<RedThermos t={t} x={0} y={32} scale={1.15} frame={frame} steam />}
              />
              {/* Sick perantau with forehead compress cloth opening door to receive thermos */}
              <Figure
                kind="mas"
                t={figureTheme(t, "perantauSick")}
                x={perantauX}
                y={perantauY}
                scale={perantauScale}
                flip
                tilt={-6}
                lean={-3}
                handL={REST_L}
                handR={perantauHandR}
              />
              {/* Forehead compress cloth sitting gently on top of sick perantau's head */}
              <rect
                x={perantauX - 24}
                y={perantauY - 356}
                width={48}
                height={14}
                rx={5}
                fill={t.compressCloth}
                stroke={t.outline}
                strokeWidth={3}
              />
              <Foliage cx={115} cy={1040} r={44} fill={t.foliageGreen} stroke={t.outline} />
            </g>
          )}
          <Motes count={16} color={t.bulbGlow} x={220} y={420} w={640} h={520} opacity={0.34} />
        </DepthPlane>

        {/* Plane 5: Foreground interior floor & doorstep rug (k = 0.62) */}
        <DepthPlane k={0.62} anchor={SCENE.anchor} blur={2.4}>
          <PorchForegroundFloor t={t} mode="interior" />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
