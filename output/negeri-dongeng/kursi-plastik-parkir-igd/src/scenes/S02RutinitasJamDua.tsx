import React from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L, REST_R } from "../art/Kit";
import {
  IgdSign,
  MedicineBag,
  PaperCup,
  ParkingVestPin,
  RedPlasticChair,
  ThermosFlask,
  WallClock0200,
} from "../art/HospitalProps";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[1];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S02RutinitasJamDua: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const sitFrame = clock.word("Duduk");
  const pourFrame = clock.word("menuang");
  const declineFrame = clock.word("mengikhlaskan");

  const isPartTwo = frame >= pourFrame - 6;
  const chairSet = ramp(frame, 18, 36);
  const motherSit = ramp(frame, sitFrame - 4, 24);
  const pourAmt = Math.sin(ramp(frame, pourFrame - 2, 56) * Math.PI);
  const walkToFather = ramp(frame, declineFrame - 34, 34);
  const declineAmt = ramp(frame, declineFrame - 8, 28);
  const solehPartTwoX = 448 + walkToFather * 240;
  const solehWalking = walkToFather > 0.04 && walkToFather < 0.96;
  const solehFacingRight = walkToFather > 0.25;

  const solehTheme = makeFigureTheme(t, { shirt: t.solehVest, collar: t.solehShirt, trousers: t.darkTrousers });
  const motherTheme = makeFigureTheme(t, { shirt: t.motherJacket, hijab: mixHex(t.motherJacket, t.woodDark, 0.25), trousers: t.darkTrousers });
  const childTheme = makeFigureTheme(t, { shirt: t.childShirt, trousers: t.darkTrousers });
  const fatherTheme = makeFigureTheme(t, { shirt: t.fatherShirt, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: 02.00 Night sky (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s02-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={mixHex(t.sky, t.panel, 0.45)} />
              <stop offset="0.7" stopColor={mixHex(t.horizon, t.panel, 0.35)} />
              <stop offset="1" stopColor={t.asphaltNight} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s02-sky)" />
        </DepthPlane>

        {/* Plane 2: Distant glowing IGD canopy & trees (k=4.2) */}
        <DepthPlane k={4.2}>
          <rect x={120} y={470} width={840} height={310} rx={10} fill={mixHex(t.hospitalWall, t.panel, 0.55)} stroke={t.outline} strokeWidth={4} />
          <IgdSign t={t} x={540} y={530} scale={0.78} pulse={0.6} />
          <Sway x={170} y={760} amp={1.8} period={115} seed={3}>
            <Foliage cx={170} cy={630} r={95} fill={mixHex(t.foliageGreen, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} seed={3} />
          </Sway>
          <Sway x={910} y={760} amp={2} period={125} seed={7}>
            <Foliage cx={910} cy={620} r={105} fill={mixHex(t.foliageGreen, t.panel, 0.3)} stroke={t.outline} strokeWidth={4} seed={7} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Wooden booth wall with 02.00 clock (Part 1) or parking yard wall (Part 2) (k=1.3) */}
        <DepthPlane k={1.3}>
          {!isPartTwo ? (
            <g>
              {/* Wooden booth exterior/interior wall with open window */}
              <TexOver
                shape={
                  <path
                    d="M-260 220 H1340 V1280 H-260 Z M130 420 H440 V740 H130 Z"
                    fillRule="evenodd"
                    fill={t.woodBooth}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
                layers={["woodV", "plaster"]}
                seed={14}
              />
              {/* Window frame & swaying booth cloth curtain */}
              <rect x={130} y={420} width={310} height={320} fill="none" stroke={t.woodDark} strokeWidth={14} />
              <Sway x={138} y={424} amp={2} period={90} seed={4}>
                <TexOver
                  shape={<path d="M134 424 H206 Q188 570 198 734 H134 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
                  layers={["fabric"]}
                  seed={16}
                />
              </Sway>
              {/* Crisp untextured wall clock at 02.00 placed clearly above figures */}
              <WallClock0200 t={t} x={605} y={425} frame={frame} r={50} />
              {/* Warm booth hanging bulb */}
              <line x1={495} y1={220} x2={495} y2={395} stroke={t.outline} strokeWidth={4} />
              <circle cx={495} cy={406} r={52} fill={t.lampGlow} opacity={0.32} />
              <circle cx={495} cy={406} r={14} fill={t.lampGlow} stroke={t.outline} strokeWidth={3} />
              {/* Sidewalk ground */}
              <TexOver
                shape={<rect x={-260} y={1035} width={1600} height={460} fill={t.curbStone} stroke={t.outline} strokeWidth={4} />}
                layers={["stone", "patches"]}
                seed={18}
              />
            </g>
          ) : (
            <g>
              {/* Night parking yard plaster wall & sidewalk */}
              <TexOver
                shape={<rect x={-320} y={660} width={1720} height={220} fill={mixHex(t.hospitalWall, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
                layers={["plaster", "stucco"]}
                seed={22}
              />
              <TexOver
                shape={<rect x={-320} y={880} width={1720} height={640} fill={t.asphaltNight} stroke={t.outline} strokeWidth={4} />}
                layers={["patches", "stone"]}
                seed={25}
              />
              {/* Warm booth edge on left */}
              <TexOver
                shape={<rect x={140} y={600} width={220} height={420} rx={8} fill={t.woodBooth} stroke={t.outline} strokeWidth={4} />}
                layers={["woodV"]}
                seed={27}
              />
              <circle cx={340} cy={630} r={46} fill={t.lampGlow} opacity={0.28} />
              <circle cx={340} cy={630} r={12} fill={t.lampGlow} stroke={t.outline} strokeWidth={3} />
            </g>
          )}
          <Motes x={220} y={420} w={640} h={460} count={20} color={t.lampGlow} size={3.2} opacity={0.55} seed={8} />
        </DepthPlane>

        {/* Plane 4: Actors & Props (k=1.0) */}
        <DepthPlane k={1.0}>
          {!isPartTwo ? (
            <g>
              {/* Red plastic chairs being placed onto curb */}
              <RedPlasticChair t={t} x={645 - (1 - chairSet) * 38} y={1088} scale={0.92} />
              <RedPlasticChair t={t} x={770} y={1088} scale={0.86} />
              {/* Pak Soleh gesturing warmly: "Duduk sini, Bu." */}
              <Figure
                t={solehTheme}
                kind="mas"
                x={430}
                y={1095}
                scale={0.78}
                tilt={6}
                lean={4}
                handL={REST_L}
                handR={{ x: 118 + motherSit * 18, y: -292 - motherSit * 16 }}
                pin={<ParkingVestPin t={t} />}
              />
              {/* Mother & little child sitting onto the red plastic chairs */}
              <Figure
                t={motherTheme}
                kind="wife"
                x={645}
                y={1082 + motherSit * 12}
                scale={0.74}
                sit={motherSit * 0.85}
                flip
                tilt={-4}
                handL={{ x: -64, y: -264 }}
                handR={{ x: 58, y: -268 }}
              />
              <Figure
                t={childTheme}
                kind="mas"
                x={768}
                y={1085 + motherSit * 8}
                scale={0.48}
                sit={motherSit * 0.85}
                flip
                tilt={-5}
                handL={REST_L}
                handR={REST_R}
              />
            </g>
          ) : (
            <g>
              {/* LEFT SIDE: Pak Soleh pouring hot water from thermos into paper cup for mother & child */}
              <RedPlasticChair t={t} x={245} y={1082} scale={0.86} />
              <RedPlasticChair t={t} x={342} y={1082} scale={0.82} />
              <Figure
                t={motherTheme}
                kind="wife"
                x={245}
                y={1090}
                scale={0.72}
                sit={0.85}
                handL={REST_L}
                handR={{ x: 96, y: -288 }}
                holdR={<PaperCup t={t} x={14} y={8} scale={0.95} frame={frame} steaming />}
              />
              <Figure
                t={childTheme}
                kind="mas"
                x={342}
                y={1090}
                scale={0.46}
                sit={0.85}
                tilt={-6}
                handL={REST_L}
                handR={REST_R}
              />
              {/* Small stool holding thermos after Pak Soleh walks to the father */}
              <rect x={386} y={1038} width={62} height={54} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
              {solehFacingRight ? <ThermosFlask t={t} x={417} y={1038} scale={0.78} /> : null}

              {/* Single Pak Soleh: first pours warm water, then walks right to gently decline father's parking fee */}
              <Figure
                t={solehTheme}
                kind="mas"
                x={solehPartTwoX}
                y={1094}
                scale={0.75}
                flip={!solehFacingRight}
                walk={solehWalking ? frame * 0.26 : 0}
                lean={solehFacingRight ? 2 : -4}
                tilt={solehFacingRight ? 3 : -4}
                handL={REST_L}
                handR={
                  solehFacingRight
                    ? { x: 108, y: -318 - declineAmt * 24 }
                    : { x: 112, y: -332 - pourAmt * 18 }
                }
                holdR={
                  !solehFacingRight ? (
                    <ThermosFlask t={t} x={14} y={24} scale={0.92} rotate={-28 - pourAmt * 22} pouring={pourAmt} />
                  ) : undefined
                }
                pin={<ParkingVestPin t={t} />}
              />

              {/* RIGHT SIDE (revealed by truck move): Father with pharmacy medicine bag */}
              <Figure
                t={fatherTheme}
                kind="mas"
                x={846}
                y={1094}
                scale={0.74}
                flip
                tilt={-4}
                handL={{ x: -64, y: -260 }}
                holdL={<MedicineBag t={t} x={-6} y={28} scale={1.15} />}
                handR={{ x: 96 - declineAmt * 18, y: -294 }}
                holdR={
                  <rect
                    x={-14}
                    y={-8}
                    width={28}
                    height={14}
                    rx={3}
                    fill={t.smallNote}
                    stroke={t.outline}
                    strokeWidth={2.5}
                  />
                }
              />
            </g>
          )}
        </DepthPlane>

        {/* Plane 5: Foreground wooden counter edge / curb & ticket stack filling lower third (k=0.60) */}
        <DepthPlane k={0.60} blur={2.4}>
          <TexOver
            shape={<rect x={-320} y={1185} width={1720} height={820} fill={mixHex(t.woodDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
            layers={["wood", "patches"]}
            seed={48}
          />
          <rect x={140} y={1168} width={110} height={22} rx={4} fill={t.ticketPaper} stroke={t.outline} strokeWidth={3} />
          <PaperCup t={t} x={900} y={1184} scale={1.2} frame={frame} steaming={isPartTwo} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
