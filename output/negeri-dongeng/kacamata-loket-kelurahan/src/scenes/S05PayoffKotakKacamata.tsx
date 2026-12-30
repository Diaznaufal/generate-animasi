import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L, REST_R } from "../art/Kit";
import { FormSheet, GlassGlassesBox, LoketSign, ReadingGlasses, WhiteHairCap, WornGlasses } from "../art/Props";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[4];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S05PayoffKotakKacamata: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const offerFrame = clock.word("menyodorkan");
  const memoryStart = clock.word("Dulu");
  const memoryEnd = clock.word("namanya") - 10;
  const landAt = KEYS[5].at;

  const boxOpen = ramp(frame, offerFrame - 10, 18);
  const wearing = ramp(frame, offerFrame + 16, 20);
  const memoryOp = ramp(frame, memoryStart - 6, 16) * (1 - ramp(frame, memoryEnd, 18));
  const plaqueGlow = ramp(frame, clock.word("namanya") - 8, 22);
  const glint = Math.sin(frame * 0.14) * 0.5 + 0.5;

  const harisOldTheme = makeFigureTheme(t, { shirt: t.harisRetired, trousers: t.darkTrousers });
  const youngClerkTheme = makeFigureTheme(t, { shirt: t.youngClerk, trousers: t.darkTrousers });
  const elderTheme = makeFigureTheme(t, { shirt: t.elderShirt, skirt: t.darkTrousers, hijab: t.elderScarf });
  const childTheme = makeFigureTheme(t, { shirt: t.childShirt, trousers: t.darkTrousers });
  const otherClerkTheme = makeFigureTheme(t, { shirt: t.clerkOther, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Golden morning sky pouring through wide hall windows (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s05-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.sky} />
              <stop offset="0.6" stopColor={t.horizon} />
              <stop offset="1" stopColor={t.lampGlow} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s05-sky)" />
          <circle cx={230} cy={470} r={110} fill={t.lampGlow} opacity={0.78} />
        </DepthPlane>

        {/* Plane 2: Lush golden courtyard trees (k=5.2) */}
        <DepthPlane k={5.2}>
          <Sway x={190} y={760} amp={2.2} period={115} seed={31}>
            <Foliage cx={190} cy={575} r={145} fill={mixHex(t.foliageGreen, t.accent, 0.25)} stroke={t.outline} strokeWidth={4} seed={31} />
          </Sway>
          <Sway x={895} y={760} amp={2.4} period={125} seed={34}>
            <Foliage cx={895} cy={570} r={150} fill={mixHex(t.foliageGreen, t.accent, 0.22)} stroke={t.outline} strokeWidth={4} seed={34} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Bright sunlit renovated hall wall, Loket 1, 2, 3 signs & wide windows (k=2.0) */}
        <DepthPlane k={2.0}>
          <TexOver
            shape={
              <path
                d="M-300 -100 H1380 V1420 H-300 Z M50 360 H320 V720 H50 Z M760 360 H1030 V720 H760 Z"
                fillRule="evenodd"
                fill={t.wallNew}
                stroke={t.outline}
                strokeWidth={t.strokeEnvironment}
              />
            }
            layers={["plaster"]}
            seed={131}
          />
          {[50, 760].map((wx, idx) => (
            <g key={wx}>
              <TexOver shape={<rect x={wx} y={360} width={270} height={360} fill="none" stroke={t.woodNew} strokeWidth={12} />} layers={["woodV"]} seed={132 + idx} />
              <Sway x={wx + 12} y={366} amp={1.8} period={98} seed={idx + 7}>
                <TexOver
                  shape={<path d={`M${wx + 4} 366 H${wx + 56} Q${wx + 42} 540 ${wx + 52} 714 H${wx + 4} Z`} fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
                  layers={["fabric"]}
                  seed={135 + idx}
                />
              </Sway>
            </g>
          ))}
          <LoketSign t={t} x={195} y={635} text="LOKET 1" scale={0.86} />
          <LoketSign t={t} x={540} y={635} text="LOKET 2" highlight scale={0.95} />
          <LoketSign t={t} x={885} y={635} text="LOKET 3" scale={0.86} />
          <Motes x={100} y={380} w={880} h={520} count={32} color={t.lampGlow} size={4} opacity={0.78} seed={38} />
        </DepthPlane>

        {/* Plane 4: Behind-counter clerks + row of warm wooden counters with GlassGlassesBox on every desk (k=1.25) */}
        <DepthPlane k={1.25}>
          <TexOver shape={<rect x={-300} y={1085} width={1680} height={500} fill={mixHex(t.tileFloor, t.horizon, 0.3)} stroke={t.outline} strokeWidth={4} />} layers={["patches", "stone"]} seed={140} />

          {/* Clerks behind Loket 1, 2, 3 */}
          <Figure t={otherClerkTheme} kind="mas" x={195} y={1145} scale={0.56} tilt={2} handL={REST_L} handR={REST_R} />
          <Figure t={otherClerkTheme} kind="wife" x={885} y={1145} scale={0.56} tilt={-2} handL={REST_L} handR={REST_R} />
          <Figure
            t={youngClerkTheme}
            kind="mas"
            x={605}
            y={1140}
            scale={0.64}
            tilt={-6}
            lean={-3}
            handL={{ x: -102 - boxOpen * 26, y: -320 - boxOpen * 10 }}
            handR={REST_R}
            holdL={wearing < 0.75 ? <ReadingGlasses t={t} x={-10} y={-6} scale={0.74} glint={glint} /> : undefined}
          />

          {/* Continuous row of warm new wooden counters */}
          <TexOver shape={<rect x={45} y={928} width={990} height={38} rx={6} fill={t.woodNew} stroke={t.outline} strokeWidth={4.5} />} layers={["wood"]} seed={141} />
          <TexOver shape={<rect x={60} y={966} width={960} height={210} fill={t.woodCounter} stroke={t.outline} strokeWidth={4.5} />} layers={["woodV"]} seed={142} />

          {/* Glass reading-glasses display boxes on EVERY single service desk (Loket 1, Loket 2, Loket 3) */}
          <GlassGlassesBox t={t} x={195} y={926} scale={0.86} open={0} showPlaque glint={glint} />
          <GlassGlassesBox t={t} x={540} y={926} scale={1.06 + plaqueGlow * 0.06} open={boxOpen} showPlaque glint={glint} />
          <GlassGlassesBox t={t} x={885} y={926} scale={0.86} open={0} showPlaque glint={glint} />
        </DepthPlane>

        {/* Plane 5: Citizen side — aged Pak Haris in front of counter wearing glasses + soft memory cameo (k=1.0) */}
        <DepthPlane k={1.0}>
          <Figure
            t={harisOldTheme}
            kind="mas"
            x={352}
            y={1195}
            scale={0.64}
            tilt={interpolate(wearing, [0, 1], [6, -2])}
            lean={0}
            handL={{ x: -72, y: -320 }}
            handR={{ x: 88 + (1 - wearing) * 28, y: -320 - wearing * 14 }}
            holdL={<FormSheet t={t} x={-18} y={-6} scale={0.62} rotate={-8} filled={wearing} />}
          />
          <WhiteHairCap t={t} x={352} y={833} scale={0.64} tilt={interpolate(wearing, [0, 1], [6, -2])} />
          {wearing > 0.45 && <WornGlasses t={t} x={352} y={838} scale={0.6} />}

          {/* Soft golden memory cameo of child & mother from S02 during "Dulu ia anak kecil..." */}
          {memoryOp > 0.02 && (
            <g opacity={memoryOp * 0.92} transform={`translate(745 480) scale(${0.86 + pop(frame, memoryStart) * 0.14})`}>
              <ellipse cx={0} cy={0} rx={150} ry={108} fill={t.horizon} fillOpacity={0.92} stroke={t.accent} strokeWidth={5} />
              <g transform="translate(0 135)">
                <Figure t={elderTheme} kind="wife" x={-35} y={0} scale={0.34} tilt={4} handL={REST_L} handR={REST_R} />
                <Figure t={childTheme} kind="mas" x={36} y={6} scale={0.25} tilt={-5} handL={REST_L} handR={REST_R} />
              </g>
            </g>
          )}
        </DepthPlane>

        {/* Plane 6: Sunlit foreground floor, tidy bench edge & potted greenery filling lower third (k=0.64) */}
        <DepthPlane k={0.64} blur={2.2}>
          <TexOver
            shape={<rect x={-300} y={1365} width={1680} height={680} fill={mixHex(t.tileFloor, t.horizon, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={150}
          />
          <TexOver shape={<rect x={-45} y={1465} width={330} height={220} rx={16} fill={t.woodNew} stroke={t.outline} strokeWidth={5} />} layers={["wood"]} seed={151} />
          <TexOver shape={<rect x={875} y={1530} width={120} height={150} rx={12} fill={t.structure} stroke={t.outline} strokeWidth={4.5} />} layers={["stucco"]} seed={152} />
          <Foliage cx={935} cy={1490} r={88} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={153} />
        </DepthPlane>
      </DepthStage>

      {/* Golden bloom landing right on the payoff reveal */}
      <LandBloom at={landAt} length={26} x={540} y={760} color={t.lampGlow} strength={0.9} />
    </CineScene>
  );
};
