import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L, REST_R } from "../art/Kit";
import {
  BedBlanket,
  FruitBasket,
  GrayHairCrown,
  HospitalBed,
  PaperCup,
  RedPlasticChair,
  ThermosFlask,
  VisitorChair,
} from "../art/HospitalProps";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[4];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S05PayoffKursiTerisi: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const nurseFrame = clock.word("termos");
  const memoryFrame = clock.word("kecil");
  const visitorsFrame = clock.word("Warga");
  const landAt = SCENE.namedMoves[0]?.at ?? 240;

  const nurseWalk = ramp(frame, 4, 38);
  const thermosSet = ramp(frame, nurseFrame - 6, 22);
  const memIn = ramp(frame, memoryFrame - 10, 20);
  const memOut = 1 - ramp(frame, visitorsFrame - 12, 20);
  const memOpacity = Math.max(0, Math.min(1, memIn * memOut));
  const visitorsIn = ramp(frame, visitorsFrame - 10, 36);

  const solehOldTheme = makeFigureTheme(t, { shirt: t.patientShirt, trousers: t.darkTrousers });
  const nurseTheme = makeFigureTheme(t, {
    shirt: t.nurseUniform,
    collar: t.thermosBody,
    hijab: mixHex(t.nurseUniform, t.thermosBody, 0.25),
    trousers: t.nurseUniform,
    skirt: t.nurseUniform,
  });
  const visitorATtheme = makeFigureTheme(t, { shirt: t.fatherShirt, trousers: t.darkTrousers });
  const visitorBTheme = makeFigureTheme(t, { shirt: t.motherJacket, hijab: t.curtainCloth, trousers: t.darkTrousers });
  const childMemTheme = makeFigureTheme(t, { shirt: t.childShirt, trousers: t.darkTrousers });

  const nurseX = interpolate(nurseWalk, [0, 1], [760, 588]);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Golden morning sky outside hospital window (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s05-gold-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.sky} />
              <stop offset="0.58" stopColor={t.horizon} />
              <stop offset="1" stopColor={t.wardWall} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s05-gold-sky)" />
          <circle cx={260} cy={460} r={115} fill={t.lampGlow} opacity={0.42} />
          <circle cx={260} cy={460} r={54} fill={t.text} opacity={0.68} />
        </DepthPlane>

        {/* Plane 2: Sunlit courtyard trees outside wide window (k=5.2) */}
        <DepthPlane k={5.2}>
          <Sway x={210} y={840} amp={2.2} period={110} seed={4}>
            <Foliage cx={210} cy={670} r={126} fill={mixHex(t.foliageGreen, t.accent, 0.18)} stroke={t.outline} strokeWidth={4} seed={4} />
          </Sway>
          <Sway x={860} y={840} amp={2} period={120} seed={8}>
            <Foliage cx={860} cy={650} r={134} fill={mixHex(t.foliageGreen, t.accent, 0.22)} stroke={t.outline} strokeWidth={4} seed={8} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Full-height sunlit hospital ward wall, wide open window & warm morning rays (k=2.0) */}
        <DepthPlane k={2.0}>
          <TexOver
            shape={
              <path
                d="M-320 -300 H1400 V1420 H-320 Z M110 470 H530 V880 H110 Z"
                fillRule="evenodd"
                fill={mixHex(t.wardWall, t.horizon, 0.22)}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["plaster"]}
            seed={101}
          />
          <rect x={110} y={470} width={420} height={410} fill="none" stroke={t.woodNightstand} strokeWidth={12} />
          <line x1={320} y1={470} x2={320} y2={880} stroke={t.woodNightstand} strokeWidth={7} />
          {/* Wide open sunlit curtains */}
          <Sway x={118} y={474} amp={2.2} period={95} seed={1}>
            <TexOver
              shape={<path d="M114 474 H176 Q158 670 166 876 H114 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
              seed={103}
            />
          </Sway>
          <Sway x={522} y={474} amp={2} period={102} seed={3}>
            <TexOver
              shape={<path d="M526 474 H464 Q482 670 474 876 H526 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
              seed={104}
            />
          </Sway>
          {/* Warm sunlit ward floor */}
          <TexOver
            shape={<rect x={-320} y={1080} width={1720} height={540} fill={mixHex(t.wardWall, t.accent, 0.16)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={106}
          />
          {/* Sparkling golden dust motes */}
          <Motes x={130} y={460} w={780} h={520} count={32} color={t.lampGlow} size={4.2} opacity={0.78} seed={15} />
        </DepthPlane>

        {/* Plane 4: Background ward wall shelf & warm decor (k=1.25) */}
        <DepthPlane k={1.25}>
          <TexOver
            shape={<rect x={620} y={640} width={240} height={18} rx={4} fill={t.woodNightstand} stroke={t.outline} strokeWidth={3.5} />}
            layers={["wood"]}
            seed={107}
          />
          <Foliage cx={810} cy={612} r={26} fill={mixHex(t.foliageGreen, t.accent, 0.15)} stroke={t.outline} strokeWidth={3} seed={109} />
        </DepthPlane>

        {/* Plane 5: Bed, nightstand, bedside chair & all actors locked together on k=1.0 */}
        <DepthPlane k={1.0}>
          {/* Bedside wooden nightstand */}
          <TexOver
            shape={<rect x={578} y={968} width={118} height={116} rx={8} fill={t.woodNightstand} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
            seed={108}
          />
          {/* Warm thermos & steaming cup placed on nightstand */}
          {thermosSet > 0.35 ? (
            <g opacity={interpolate(thermosSet, [0.35, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <ThermosFlask t={t} x={614} y={968} scale={0.78} />
              <PaperCup t={t} x={662} y={968} scale={0.8} frame={frame} steaming />
            </g>
          ) : null}
          {/* Warm fruit basket brought by visiting families */}
          {visitorsIn > 0.1 ? (
            <g opacity={visitorsIn}>
              <FruitBasket t={t} x={645} y={1068} scale={0.9} />
            </g>
          ) : null}
          {/* Bedside visitor chair (now warmly filled!) */}
          <VisitorChair t={t} x={790} y={1098} scale={0.96} />
          {/* Clean hospital bed */}
          <HospitalBed t={t} x={370} y={1086} scale={0.94} />

          {/* Elder Pak Soleh sitting warmly in bed (snugly seated on mattress) */}
          <Figure
            t={solehOldTheme}
            kind="mas"
            x={280}
            y={1176}
            scale={0.62}
            legs={false}
            tilt={6}
            look={0.35}
            handL={{ x: -50, y: -272 }}
            handR={{ x: 88, y: -292 - thermosSet * 12 }}
          />
          <GrayHairCrown t={t} x={284} y={1176 - 566 * 0.62} scale={0.64} />
          <BedBlanket t={t} x={370} y={1086} scale={0.94} />

          {/* Young nurse entering with warm thermos & standing warmly beside him */}
          <Figure
            t={nurseTheme}
            kind="wife"
            x={nurseX}
            y={1095}
            scale={0.66}
            flip
            walk={nurseWalk < 0.95 ? frame * 0.22 : 0}
            tilt={-5}
            handL={REST_L}
            handR={{ x: 96, y: -302 - Math.sin(thermosSet * Math.PI) * 20 }}
            holdR={thermosSet < 0.5 ? <ThermosFlask t={t} x={10} y={24} scale={0.78} /> : undefined}
          />

          {/* Former IGD families arriving & sitting in the bedside visitor chair so it's never empty */}
          {visitorsIn > 0.02 ? (
            <g opacity={visitorsIn}>
              {/* Citizen seated comfortably in the bedside visitor chair */}
              <Figure
                t={visitorATtheme}
                kind="mas"
                x={790 + (1 - visitorsIn) * 65}
                y={1092}
                scale={0.68}
                sit={0.85}
                flip
                tilt={-6}
                handL={{ x: -64, y: -268 }}
                handR={{ x: 76, y: -286 }}
              />
              {/* Second visitor standing warmly behind with fruit basket */}
              <Figure
                t={visitorBTheme}
                kind="wife"
                x={908 + (1 - visitorsIn) * 90}
                y={1095}
                scale={0.64}
                flip
                tilt={-5}
                handL={REST_L}
                handR={{ x: 78, y: -282 }}
                holdR={<FruitBasket t={t} x={12} y={12} scale={0.78} />}
              />
            </g>
          ) : null}

          {/* Soft golden-framed memory vignette of the young nurse as a little child on Pak Soleh's red plastic chair */}
          {memOpacity > 0.02 ? (
            <g opacity={memOpacity * 0.92} transform={`translate(710 615) scale(${0.88 + memIn * 0.12})`}>
              <ellipse cx={0} cy={0} rx={168} ry={124} fill={t.panel} stroke={t.lampGlow} strokeWidth={5} opacity={0.9} />
              <RedPlasticChair t={t} x={-32} y={76} scale={0.56} />
              <RedPlasticChair t={t} x={42} y={76} scale={0.52} />
              <Figure
                t={visitorBTheme}
                kind="wife"
                x={-32}
                y={82}
                scale={0.44}
                sit={0.85}
                handL={REST_L}
                handR={REST_R}
              />
              <Figure
                t={childMemTheme}
                kind="mas"
                x={42}
                y={82}
                scale={0.31}
                sit={0.85}
                tilt={-8}
                handL={REST_L}
                handR={REST_R}
              />
              <PaperCup t={t} x={8} y={10} scale={0.56} frame={frame} steaming />
            </g>
          ) : null}
        </DepthPlane>

        {/* Plane 6: Foreground golden floor band & lush corner plant filling lower third (k=0.64) */}
        <DepthPlane k={0.64} blur={2.2}>
          <TexOver
            shape={<rect x={-320} y={1195} width={1720} height={820} fill={mixHex(t.wardWall, t.accent, 0.24)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={112}
          />
          <Foliage cx={125} cy={1188} r={54} fill={mixHex(t.foliageGreen, t.accent, 0.16)} stroke={t.outline} strokeWidth={3.5} seed={115} />
          <Foliage cx={960} cy={1188} r={58} fill={mixHex(t.foliageGreen, t.accent, 0.18)} stroke={t.outline} strokeWidth={3.5} seed={116} />
        </DepthPlane>
      </DepthStage>

      {/* Golden morning bloom on the final land move */}
      <LandBloom at={landAt + 32} length={26} x={340} y={640} color={t.lampGlow} strength={0.42} />
    </CineScene>
  );
};
