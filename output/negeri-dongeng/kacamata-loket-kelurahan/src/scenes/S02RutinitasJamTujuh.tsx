import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L, REST_R } from "../art/Kit";
import { FormSheet, LunchBox, PenCup, Photocopier, ReadingGlasses, SpeechChip, WallClock, WornGlasses } from "../art/Props";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[1];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S02RutinitasJamTujuh: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const wipeFrame = clock.word("mengelap");
  const speakFrame = clock.word("Pakai");
  const splitFrame = clock.word("menuntun") - 6; // aligns right on the whip camera key!
  const coinFrame = clock.word("fotokopi");
  const queueFrame = clock.word("Antreannya");

  const isPart2 = frame >= splitFrame;

  const wipePhase = Math.sin((frame - wipeFrame) * 0.45);
  const handOver = ramp(frame, speakFrame - 6, 18);
  const speakPop = pop(frame, speakFrame) * (1 - ramp(frame, splitFrame - 14, 12));
  const formFill = ramp(frame, splitFrame + 10, 68);
  const coinDrop = ramp(frame, coinFrame - 6, 20);
  const queueShift = ramp(frame, queueFrame - 6, 24);

  const harisTheme = makeFigureTheme(t, { shirt: t.harisUniform, trousers: t.darkTrousers });
  const elderTheme = makeFigureTheme(t, { shirt: t.elderShirt, skirt: t.darkTrousers, hijab: t.elderScarf });
  const childTheme = makeFigureTheme(t, { shirt: t.childShirt, trousers: t.darkTrousers });
  const citizenA = makeFigureTheme(t, { shirt: t.clerkOther, trousers: t.darkTrousers });
  const citizenB = makeFigureTheme(t, { shirt: t.penCup, trousers: t.darkTrousers });
  const citizenC = makeFigureTheme(t, { shirt: t.envelopeBrown, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Sky outside office window (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s02-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={isPart2 ? mixHex(t.sky, t.panel, 0.25) : t.sky} />
              <stop offset="0.7" stopColor={isPart2 ? t.wallOld : t.horizon} />
              <stop offset="1" stopColor={t.wallOld} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s02-sky)" />
        </DepthPlane>

        {/* Plane 2: Courtyard trees visible through window (k=4.2) */}
        <DepthPlane k={4.2}>
          <Sway x={240} y={760} amp={2} period={110} seed={5}>
            <Foliage cx={240} cy={590} r={120} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={5} />
          </Sway>
          <Sway x={860} y={760} amp={2.2} period={120} seed={8}>
            <Foliage cx={860} cy={610} r={110} fill={mixHex(t.foliageGreen, t.sky, 0.12)} stroke={t.outline} strokeWidth={4} seed={8} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Booth / hall wall, 07.00 clock, window curtain, corner photocopier (k=1.3) */}
        <DepthPlane k={1.3}>
          <TexOver
            shape={
              <path
                d="M-300 -100 H1380 V1420 H-300 Z M90 320 H370 V680 H90 Z"
                fillRule="evenodd"
                fill={t.wallOld}
                stroke={t.outline}
                strokeWidth={t.strokeEnvironment}
              />
            }
            layers={["plaster"]}
            seed={51}
          />
          <TexOver shape={<rect x={90} y={320} width={280} height={360} fill="none" stroke={t.woodDark} strokeWidth={14} />} layers={["woodV"]} seed={52} />
          <Sway x={102} y={326} amp={2.1} period={90} seed={2}>
            <TexOver
              shape={<path d="M96 326 H162 Q142 500 156 674 H96 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
              seed={53}
            />
          </Sway>

          {!isPart2 ? (
            <>
              {/* Part 1: Wall clock showing 07.00 + wooden file shelves stocked with folders */}
              <WallClock t={t} x={560} y={475} hour={7} minute={0} tickFrame={frame} label="07.00" scale={1.08} />
              {[460, 580].map((sy, idx) => (
                <g key={sy}>
                  {[0, 1, 2, 3, 4].map((bi) => (
                    <rect
                      key={bi}
                      x={752 + bi * 34}
                      y={sy - (56 + ((bi + idx) % 3) * 10)}
                      width={26}
                      height={56 + ((bi + idx) % 3) * 10}
                      rx={4}
                      fill={bi % 3 === 0 ? t.penCup : bi % 3 === 1 ? t.envelopeBrown : t.benchSeat}
                      stroke={t.outline}
                      strokeWidth={3}
                    />
                  ))}
                  <TexOver shape={<rect x={735} y={sy} width={210} height={22} rx={4} fill={t.woodCounter} stroke={t.outline} strokeWidth={4} />} layers={["wood"]} seed={54 + idx} />
                </g>
              ))}
            </>
          ) : (
            <>
              {/* Part 2: Photocopier at left corner + midday clock 13.00 showing lunch missed */}
              <Photocopier t={t} x={245} y={1025} scan={frame * 0.04} scale={0.95} />
              <WallClock t={t} x={795} y={485} hour={1} minute={15} tickFrame={frame} label="13.15" scale={0.95} />
            </>
          )}
          <Motes x={110} y={360} w={860} h={480} count={22} color={t.lampGlow} size={3.4} opacity={0.55} seed={9} />
        </DepthPlane>

        {/* Plane 4: Actors & Main Routine Desk (k=1.0) */}
        <DepthPlane k={1.0}>
          {!isPart2 ? (
            <>
              {/* PART 1: Pak Haris wiping glasses at 07.00 and handing a pair through slot to elderly mother + child */}
              <Figure
                t={harisTheme}
                kind="mas"
                x={645}
                y={1140}
                scale={0.68}
                tilt={-6}
                lean={0}
                handL={{
                  x: interpolate(handOver, [0, 1], [-86 + wipePhase * 18, -165]),
                  y: interpolate(handOver, [0, 1], [-392, -372]),
                }}
                handR={{
                  x: interpolate(handOver, [0, 1], [62 - wipePhase * 14, 70]),
                  y: interpolate(handOver, [0, 1], [-382, -310]),
                }}
                holdL={
                  <ReadingGlasses
                    t={t}
                    x={-10}
                    y={-6}
                    scale={0.82}
                    glint={Math.abs(wipePhase)}
                  />
                }
                holdR={
                  handOver < 0.5 ? (
                    <rect x={-18} y={-14} width={36} height={28} rx={6} fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />
                  ) : undefined
                }
              />
              {/* Elderly mother on citizen side of counter, reaching gratefully */}
              <Figure
                t={elderTheme}
                kind="wife"
                x={375}
                y={1145}
                scale={0.65}
                tilt={5}
                lean={0}
                handL={REST_L}
                handR={{ x: 96 + handOver * 44, y: -348 - handOver * 12 }}
              />
              {/* Small child standing beside mother, shoulders & head cleanly visible above counter */}
              <Figure
                t={childTheme}
                kind="mas"
                x={235}
                y={1095}
                scale={0.48}
                tilt={8}
                handL={REST_L}
                handR={{ x: 76, y: -290 }}
              />
              {/* Counter wooden bar & second pair of glasses waiting */}
              <TexOver shape={<rect x={120} y={918} width={840} height={36} rx={6} fill={t.woodCounter} stroke={t.outline} strokeWidth={4.5} />} layers={["wood"]} seed={60} />
              <TexOver shape={<rect x={135} y={954} width={810} height={210} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />} layers={["woodV"]} seed={61} />
              <ReadingGlasses t={t} x={765} y={908} scale={0.72} warmFrame glint={0.6} />
              <PenCup t={t} x={850} y={918} scale={0.8} />
              {/* Pak Haris spoken 3-word chip */}
              <SpeechChip t={t} x={565} y={668} text="Pakai dulu, Bu." pop={speakPop} />
            </>
          ) : (
            <>
              {/* PART 2: Guiding form + coins for photocopy on left; long queue + untouched lunch box on right */}
              {/* Pak Haris leaning over guiding form */}
              <Figure
                t={harisTheme}
                kind="mas"
                x={478}
                y={1140}
                scale={0.63}
                tilt={-8}
                lean={0}
                handL={{ x: -115, y: -335 }}
                handR={{ x: 86, y: -325 + coinDrop * 12 }}
                holdR={
                  coinDrop > 0.1 ? (
                    <g>
                      <circle cx={-8} cy={0} r={12} fill={t.coinSilver} stroke={t.outline} strokeWidth={3} />
                      <circle cx={10} cy={8} r={12} fill={t.coinSilver} stroke={t.outline} strokeWidth={3} />
                    </g>
                  ) : undefined
                }
              />
              {/* Elderly mother wearing borrowed glasses, writing slowly on form */}
              <Figure
                t={elderTheme}
                kind="wife"
                x={305}
                y={1145}
                scale={0.62}
                tilt={4}
                lean={0}
                handL={REST_L}
                handR={{ x: 96 + Math.sin(frame * 0.2) * 8, y: -310 }}
              />
              <WornGlasses t={t} x={306} y={794} scale={0.56} />
              {/* Small child watching attentively */}
              <Figure t={childTheme} kind="mas" x={190} y={1100} scale={0.44} tilt={6} handL={REST_L} handR={REST_R} />

              {/* Long queue of citizens standing neatly inside counter width */}
              <g transform={`translate(${(1 - queueShift) * 18} 0)`}>
                <Figure t={citizenA} kind="mas" x={665} y={1145} scale={0.58} tilt={-4} handL={REST_L} handR={{ x: 64, y: -290 }} holdR={<FormSheet t={t} x={10} y={-6} scale={0.46} />} />
                <Figure t={citizenB} kind="wife" x={760} y={1145} scale={0.56} tilt={-5} handL={REST_L} handR={REST_R} />
                <Figure t={citizenC} kind="mas" x={852} y={1145} scale={0.54} tilt={-4} handL={REST_L} handR={REST_R} />
              </g>

              {/* Service desk + form being filled + untouched closed lunch box */}
              <TexOver shape={<rect x={110} y={922} width={860} height={36} rx={6} fill={t.woodCounter} stroke={t.outline} strokeWidth={4.5} />} layers={["wood"]} seed={65} />
              <TexOver shape={<rect x={125} y={958} width={830} height={210} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />} layers={["woodV"]} seed={66} />
              <FormSheet t={t} x={392} y={910} scale={0.68} rotate={-5} filled={formFill} />
              <LunchBox t={t} x={605} y={922} scale={1.08} />
              <PenCup t={t} x={515} y={922} scale={0.78} />
            </>
          )}
        </DepthPlane>

        {/* Plane 5: Foreground desk edge, lens cloth, floor tiles filling lower third (k=0.60) */}
        <DepthPlane k={0.60} blur={2.4}>
          <TexOver
            shape={<rect x={-300} y={1365} width={1680} height={680} fill={mixHex(t.tileFloor, t.woodDark, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={70}
          />
          <TexOver
            shape={<rect x={-60} y={1455} width={380} height={230} rx={16} fill={t.woodCounter} stroke={t.outline} strokeWidth={5} />}
            layers={["wood"]}
            seed={71}
          />
          <TexOver
            shape={<path d="M770 1470 H1120 V1690 H770 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={5} />}
            layers={["fabric"]}
            seed={72}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
