import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { BusSeat, ClothBag, GrayHairOverlay, TimeLeapCard15Y } from "../art/BusProps";
import { Figure, REST_L } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S04_Lompatan_NaikBus";
const SCENE = spec.scenes[3];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S04LompatanNaikBus: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const oldTarnoTheme = makeFigureTheme(t, {
    shirt: t.tarnoOldShirt,
    trousers: t.darkTrousers,
  });

  const fBerlalu = CLOCK.word("berlalu");
  const fNaik = CLOCK.word("naik");

  // 15 TAHUN card pops in cleanly at top, then fades softly as camera cranes down to the bus steps
  const cardScale = pop(frame, 4) * (1 - ramp(frame, fBerlalu + 24, 18));
  // Gray-haired Pak Tarno walks slowly up the bus boarding steps
  const stepProgress = ramp(frame, fNaik - 18, 65);
  const tarnoX = interpolate(stepProgress, [0, 1], [385, 515]);
  const tarnoY = interpolate(stepProgress, [0, 1], [1110, 1052]);
  const walkPhase = stepProgress * Math.PI * 2.2;

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.1}>
        {/* Plane 1 (k=40): Cool early morning sky shifting bright */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s04-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={mixHex(t.sky, t.horizon, 0.35)} />
              <stop offset="65%" stopColor={mixHex(t.horizon, t.text, 0.38)} />
              <stop offset="100%" stopColor={t.text} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s04-sky)" />
        </DepthPlane>

        {/* Plane 2 (k=5.2): Morning terminal canopy & lush trees */}
        <DepthPlane k={5.2}>
          <TexOver
            layers={["stucco"]}
            shape={<rect x={-320} y={590} width={1740} height={250} fill={mixHex(t.terminalWall, t.horizon, 0.32)} stroke={t.outline} strokeWidth={4} />}
          />
          <Sway x={110} y={840} amp={2.2} period={110} seed={7}>
            <Foliage cx={110} cy={740} r={120} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={960} y={840} amp={2.0} period={100} seed={9}>
            <Foliage cx={960} cy={745} r={125} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=1.8): New bright morning bus doorway cutaway & clean interior wall */}
        <DepthPlane k={1.8}>
          {/* Terminal platform ground */}
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-360} y={1020} width={1820} height={580} fill={t.curbStone} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Clean morning intercity bus cutaway shell on right */}
          <TexOver
            layers={["plaster"]}
            shape={<rect x={310} y={620} width={760} height={470} rx={30} fill={t.newBusWall} stroke={t.outline} strokeWidth={5} />}
          />
          {/* Wide bright front/side bus window opening */}
          <rect x={630} y={676} width={380} height={190} rx={16} fill={mixHex(t.horizon, t.text, 0.58)} stroke={t.outline} strokeWidth={4.5} />
          {/* Cream morning curtain */}
          <Sway x={640} y={680} amp={2.6} period={85} seed={3}>
            <TexOver
              layers={["fabric"]}
              shape={<path d="M636 680 L682 680 Q672 775 660 862 L636 862 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
            />
          </Sway>
          {/* Wooden dashboard trim inside */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={620} y={866} width={400} height={28} rx={8} fill={t.woodRack} stroke={t.outline} strokeWidth={3.5} />}
          />
          {/* Open doorway frame & metal boarding steps */}
          <rect x={370} y={668} width={220} height={415} rx={14} fill={mixHex(t.newBusWall, t.busBodyBlue, 0.14)} stroke={t.outline} strokeWidth={4.5} />
          {/* 3 clean bus boarding steps */}
          {[0, 1, 2].map((step) => (
            <rect
              key={step}
              x={382 + step * 18}
              y={1048 - step * 26}
              width={196 - step * 18}
              height={22}
              rx={5}
              fill={t.metalRail}
              stroke={t.outline}
              strokeWidth={3.5}
            />
          ))}
          {/* Chrome handrail on doorway */}
          <rect x={568} y={700} width={14} height={360} rx={6} fill={t.metalRail} stroke={t.outline} strokeWidth={3.5} />
        </DepthPlane>

        {/* Plane 4 (k=1.25): Glimpse of clean front seat inside cabin waiting */}
        <DepthPlane k={1.25}>
          <g transform="translate(768 1030) scale(0.92)">
            <BusSeat t={t} x={0} y={0} clean />
          </g>
          {/* Untextured 15 TAHUN time-leap card cleanly above bus doorway */}
          <TimeLeapCard15Y t={t} x={540} y={555} frame={frame} popScale={cardScale} />
        </DepthPlane>

        {/* Plane 5 (k=1.0): Gray-haired Pak Tarno climbing bus steps carrying worn cloth bag */}
        <DepthPlane k={1.0}>
          <Figure
            t={oldTarnoTheme}
            kind="mas"
            x={tarnoX}
            y={tarnoY}
            scale={0.54}
            walk={walkPhase}
            tilt={4}
            look={0.35}
            handL={REST_L}
            handR={{ x: 86, y: -338 }}
            holdL={<ClothBag t={t} x={-8} y={24} scale={0.95} />}
          />
          <GrayHairOverlay t={t} x={tarnoX} y={tarnoY} scale={0.54} tilt={4} look={0.35} />
          <Motes x={220} y={620} w={680} h={420} count={14} color={t.text} size={3} seed={19} opacity={0.45} />
        </DepthPlane>

        {/* Plane 6 (k=0.64): Foreground morning terminal curb & bus doorway corner filling lower third */}
        <DepthPlane k={0.64} blur={2.0}>
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-320} y={1145} width={1740} height={860} fill={mixHex(t.curbStone, t.text, 0.16)} stroke={t.outline} strokeWidth={5} />}
          />
          <GrassTuft x={40} y={1520} fill={t.foliageGreen} stroke={t.outline} blades={5} width={180} height={135} seed={14} />
          <TexOver
            layers={["wood"]}
            shape={<rect x={800} y={1450} width={360} height={64} rx={12} fill={t.woodRack} stroke={t.outline} strokeWidth={4.5} />}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
