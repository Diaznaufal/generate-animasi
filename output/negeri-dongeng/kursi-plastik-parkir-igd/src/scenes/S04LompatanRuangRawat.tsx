import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure } from "../art/Kit";
import {
  BedBlanket,
  GrayHairCrown,
  HospitalBed,
  TimeLeapCard15Y,
  VisitorChair,
} from "../art/HospitalProps";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[3];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S04LompatanRuangRawat: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const cardIn = pop(frame, 4);
  const wardFrame = clock.word("Rambut");
  const aloneFrame = clock.word("sendirian");
  const cardOut = 1 - ramp(frame, wardFrame - 6, 18);
  const glance = ramp(frame, aloneFrame - 8, 28);

  const solehOldTheme = makeFigureTheme(t, { shirt: t.patientShirt, trousers: t.darkTrousers });

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Cool early morning sky transitioning brighter (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s04-morning-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={mixHex(t.sky, t.rainDrop, 0.35)} />
              <stop offset="0.6" stopColor={mixHex(t.horizon, t.wardWall, 0.45)} />
              <stop offset="1" stopColor={t.wardWall} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s04-morning-sky)" />
          <g opacity={0.48} transform={`translate(${((frame * 0.4) % 360) - 100} 0)`}>
            <ellipse cx={300} cy={460} rx={140} ry={30} fill={t.text} />
            <ellipse cx={790} cy={420} rx={165} ry={34} fill={t.text} />
          </g>
        </DepthPlane>

        {/* Plane 2: Lush courtyard trees outside wide hospital ward window (k=5.2) */}
        <DepthPlane k={5.2}>
          <Sway x={240} y={840} amp={2} period={110} seed={4}>
            <Foliage cx={240} cy={690} r={118} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={4} />
          </Sway>
          <Sway x={820} y={840} amp={2.2} period={120} seed={9}>
            <Foliage cx={820} cy={670} r={130} fill={mixHex(t.foliageGreen, t.sky, 0.14)} stroke={t.outline} strokeWidth={4} seed={9} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Clean full-height plastered hospital ward wall with wide window & curtains (k=2.0) */}
        <DepthPlane k={2.0}>
          <TexOver
            shape={
              <path
                d="M-320 -300 H1400 V1420 H-320 Z M130 560 H510 V910 H130 Z"
                fillRule="evenodd"
                fill={t.wardWall}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["plaster"]}
            seed={80}
          />
          {/* Window frame & gentle swaying morning curtains */}
          <rect x={130} y={560} width={380} height={350} fill="none" stroke={t.woodNightstand} strokeWidth={12} />
          <line x1={320} y1={560} x2={320} y2={910} stroke={t.woodNightstand} strokeWidth={7} />
          <Sway x={138} y={564} amp={2} period={100} seed={2}>
            <TexOver
              shape={<path d="M134 564 H206 Q188 730 198 906 H134 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
              seed={82}
            />
          </Sway>
          <Sway x={502} y={564} amp={1.8} period={105} seed={5}>
            <TexOver
              shape={<path d="M506 564 H434 Q452 730 442 906 H506 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
              layers={["fabric"]}
              seed={83}
            />
          </Sway>
          {/* Curtain rail above bed */}
          <line x1={120} y1={520} x2={960} y2={520} stroke={t.coinSilver} strokeWidth={8} strokeLinecap="round" />
          {/* Clean ward tiled floor */}
          <TexOver
            shape={<rect x={-320} y={1080} width={1720} height={540} fill={mixHex(t.wardWall, t.curbStone, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={85}
          />
          <Motes x={160} y={560} w={540} h={420} count={18} color={t.text} size={3} opacity={0.42} seed={11} />
        </DepthPlane>

        {/* Plane 4: Background ward cabinetry & wall shelf (k=1.25) */}
        <DepthPlane k={1.25}>
          <TexOver
            shape={<rect x={630} y={670} width={220} height={18} rx={4} fill={t.woodNightstand} stroke={t.outline} strokeWidth={3.5} />}
            layers={["wood"]}
            seed={86}
          />
          <rect x={665} y={625} width={44} height={45} rx={6} fill={t.wardWall} stroke={t.outline} strokeWidth={3} />
          <Foliage cx={795} cy={642} r={24} fill={t.foliageGreen} stroke={t.outline} strokeWidth={3} seed={88} />
        </DepthPlane>

        {/* Plane 5: Bed, nightstand, EMPTY visitor chair & elder white-haired Pak Soleh locked on same plane (k=1.0) */}
        <DepthPlane k={1.0}>
          {/* Wooden bedside nightstand (empty in S04) */}
          <TexOver
            shape={<rect x={625} y={968} width={108} height={116} rx={8} fill={t.woodNightstand} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
            seed={87}
          />
          <rect x={639} y={988} width={80} height={32} rx={4} fill={mixHex(t.woodNightstand, t.woodDark, 0.16)} stroke={t.outline} strokeWidth={2.5} />
          {/* Empty wooden visitor chair */}
          <VisitorChair t={t} x={820} y={1098} scale={0.96} />
          {/* Clean calm hospital bed */}
          <HospitalBed t={t} x={410} y={1086} scale={0.94} />
          {/* Elder Pak Soleh sitting snugly in bed (torso bottom aligned right onto mattress) */}
          <Figure
            t={solehOldTheme}
            kind="mas"
            x={320}
            y={1176}
            scale={0.62}
            legs={false}
            tilt={interpolate(glance, [0, 1], [0, 10])}
            look={glance * 0.45}
            handL={{ x: -56, y: -270 }}
            handR={{ x: 64, y: -274 }}
          />
          {/* Silver-white hair crown aligned cleanly to elder Pak Soleh's head */}
          <GrayHairCrown t={t} x={320 + glance * 6} y={1176 - 566 * 0.62} scale={0.64} />
          {/* Soft blanket neatly drawn over his lower body */}
          <BedBlanket t={t} x={410} y={1086} scale={0.94} />

          {/* Large untextured 15 TAHUN time-leap card above ward during opening beat */}
          {cardOut > 0.02 ? (
            <g opacity={cardIn * cardOut}>
              <TimeLeapCard15Y t={t} x={540} y={540} frame={frame} progress={cardIn} />
            </g>
          ) : null}
        </DepthPlane>

        {/* Plane 6: Foreground sunlit ward floor band & corner plant filling lower third (k=0.64) */}
        <DepthPlane k={0.64} blur={2.2}>
          <TexOver
            shape={<rect x={-320} y={1195} width={1720} height={820} fill={mixHex(t.wardWall, t.curbStone, 0.34)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={90}
          />
          <Foliage cx={940} cy={1185} r={54} fill={t.foliageGreen} stroke={t.outline} strokeWidth={3.5} seed={92} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
