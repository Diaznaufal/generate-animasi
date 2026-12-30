import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L } from "../art/Kit";
import { FormSheet, LoketSign, TimeLeapCard, WhiteHairCap } from "../art/Props";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[3];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S04LompatanGedungBaru: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const leapDone = clock.word("berlalu") + 10;
  const arriveFrame = clock.word("datang");

  const cardPop = pop(frame, 4) * (1 - ramp(frame, leapDone + 6, 16));
  const spin = interpolate(frame, [0, leapDone + 16], [0, 3.2], { extrapolateRight: "clamp" });
  const squint = ramp(frame, arriveFrame, 24);

  const harisOldTheme = makeFigureTheme(t, { shirt: t.harisRetired, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Crisp bright morning sky outside renovated building (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s04-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={mixHex(t.sky, t.glassShine, 0.35)} />
              <stop offset="0.7" stopColor={mixHex(t.horizon, t.wallNew, 0.45)} />
              <stop offset="1" stopColor={t.wallNew} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s04-sky)" />
        </DepthPlane>

        {/* Plane 2: Lush courtyard trees grown taller after 15 years (k=5.2) */}
        <DepthPlane k={5.2}>
          <Sway x={210} y={760} amp={2} period={110} seed={21}>
            <Foliage cx={210} cy={580} r={145} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={21} />
          </Sway>
          <Sway x={890} y={760} amp={2.2} period={120} seed={24}>
            <Foliage cx={890} cy={570} r={150} fill={mixHex(t.foliageGreen, t.glassShine, 0.14)} stroke={t.outline} strokeWidth={4} seed={24} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Renovated kelurahan cutaway wall & wide windows (k=2.0) */}
        <DepthPlane k={2.0}>
          <TexOver
            shape={
              <path
                d="M-300 -100 H1380 V1420 H-300 Z M80 420 H360 V780 H80 Z M720 420 H1000 V780 H720 Z"
                fillRule="evenodd"
                fill={t.wallNew}
                stroke={t.outline}
                strokeWidth={t.strokeEnvironment}
              />
            }
            layers={["plaster"]}
            seed={101}
          />
          {[80, 720].map((wx, idx) => (
            <g key={wx}>
              <TexOver shape={<rect x={wx} y={420} width={280} height={360} fill="none" stroke={t.woodNew} strokeWidth={12} />} layers={["woodV"]} seed={103 + idx} />
              <TexOver
                shape={<path d={`M${wx + 4} 426 H${wx + 56} Q${wx + 42} 600 ${wx + 52} 774 H${wx + 4} Z`} fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
                layers={["fabric"]}
                seed={106 + idx}
              />
            </g>
          ))}
          <LoketSign t={t} x={540} y={640} text="LOKET 2" />
          <Motes x={120} y={440} w={840} h={460} count={20} color={t.glassShine} size={3.2} opacity={0.55} seed={25} />
        </DepthPlane>

        {/* Plane 4: Clean modern wooden service counter (k=1.25) */}
        <DepthPlane k={1.25}>
          <TexOver shape={<rect x={-300} y={1080} width={1680} height={500} fill={mixHex(t.tileFloor, t.wallNew, 0.35)} stroke={t.outline} strokeWidth={4} />} layers={["patches", "stone"]} seed={110} />
          <TexOver shape={<rect x={140} y={935} width={800} height={36} rx={6} fill={t.woodNew} stroke={t.outline} strokeWidth={4.5} />} layers={["wood"]} seed={111} />
          <TexOver shape={<rect x={160} y={971} width={760} height={200} fill={t.woodCounter} stroke={t.outline} strokeWidth={4.5} />} layers={["woodV"]} seed={112} />
        </DepthPlane>

        {/* Plane 5: Aged Pak Haris (white hair) standing as regular citizen holding form at arm's length without glasses (k=1.0) */}
        <DepthPlane k={1.0}>
          <Figure
            t={harisOldTheme}
            kind="mas"
            x={510}
            y={1195}
            scale={0.68}
            tilt={interpolate(squint, [0, 1], [4, 12])}
            lean={0}
            handL={REST_L}
            handR={{ x: 118 + squint * 32, y: -355 - squint * 14 }}
            holdR={<FormSheet t={t} x={24} y={-10} scale={0.76} rotate={8} />}
          />
          {/* White hair cap cleanly locked onto aged Pak Haris's round head */}
          <WhiteHairCap t={t} x={510} y={810} scale={0.68} tilt={interpolate(squint, [0, 1], [4, 12])} />

          {/* Big 15 TAHUN time-leap card in upper zone during opening beat (untextured) */}
          <TimeLeapCard t={t} x={540} y={555} spin={spin} pop={cardPop} />
        </DepthPlane>

        {/* Plane 6: Foreground sunlit floor & bench edge filling lower third (k=0.64) */}
        <DepthPlane k={0.64} blur={2.2}>
          <TexOver
            shape={<rect x={-300} y={1365} width={1680} height={680} fill={mixHex(t.tileFloor, t.wallNew, 0.2)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={120}
          />
          <TexOver shape={<rect x={-40} y={1465} width={340} height={220} rx={16} fill={t.woodNew} stroke={t.outline} strokeWidth={5} />} layers={["wood"]} seed={121} />
          <Foliage cx={945} cy={1515} r={85} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={122} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
