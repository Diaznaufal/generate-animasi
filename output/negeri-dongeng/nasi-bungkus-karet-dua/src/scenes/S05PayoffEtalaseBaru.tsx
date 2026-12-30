import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { Birds, DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import {
  FarKampungRoofs,
  GlassDisplayCase,
  HangingBulb,
  KampungSky,
  MarniApron,
  NasiBungkusStack,
  RiceSack,
  TwoRedBandsClose,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys, stride } from "../timing";

const SCENE_ID = "S05_Payoff_EtalaseBaru";
const sceneSpec = spec.scenes[4];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S05PayoffEtalaseBaru: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const crowdArrive = ramp(frame, 8, 56);
  const caseSettle = pop(frame, clock.word("etalase", 1) - 8);
  const sackPop = pop(frame, clock.word("karung", 1) - 6);
  const bandsPop = pop(frame, clock.word("Dua", 1) - 6);
  const landAt = clock.word("meja", 1) + 4;

  const marniOldT = figureTheme(t, "marniOld");
  const adultAT = figureTheme(t, "adultA");
  const adultBT = figureTheme(t, "adultB");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.1}>
          {/* Plane 1: Golden morning sky & birds (k = 40) */}
          <DepthPlane k={40}>
            <KampungSky t={t} frame={frame} sunX={260} sunY={370} />
            <Birds x={120} y={290} w={840} h={160} count={5} size={14} color={t.panel} speed={1.4} seed={5} />
          </DepthPlane>

          {/* Plane 2: Distant sunlit kampung roofs (k = 5.5) */}
          <DepthPlane k={5.5}>
            <FarKampungRoofs t={t} y={760} />
          </DepthPlane>

          {/* Plane 3: Alley walls & extra returning former regulars arriving down the lane (k = 2.2) */}
          <DepthPlane k={2.2}>
            <TexOver
              layers={["stucco", "slab"]}
              shape={
                <rect
                  x={-160}
                  y={520}
                  width={340}
                  height={920}
                  fill={t.alleyWall}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            <TexOver
              layers={["stucco", "slab"]}
              shape={
                <rect
                  x={920}
                  y={530}
                  width={360}
                  height={910}
                  fill={mixHex(t.alleyWall, t.horizon, 0.2)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Background returning regular walking warmly in from the alley */}
            <Figure
              t={adultBT}
              kind="mas"
              x={195 + crowdArrive * 80}
              y={1145}
              scale={0.56}
              walk={stride(frame, crowdArrive)}
              handL={REST_L}
              handR={REST_R}
            />
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-200} y={1140} width={1500} height={600} fill={t.alleyPaving} />}
            />
          </DepthPlane>

          {/* Plane 4: Renewed bright warung facade with open door & warm interior (k = 1.25) */}
          <DepthPlane k={1.25}>
            <TexOver
              layers={["wood", "under"]}
              shape={
                <polygon
                  points="80,450 1000,450 1050,550 30,550"
                  fill={t.structure}
                  stroke={t.outline}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              }
            />
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M120 550 L960 550 L960 1270 L120 1270 Z M165 600 L165 815 L385 815 L385 600 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.alleyWall, t.text, 0.22)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Wooden window muntins for real open sunlit window */}
            <line x1={275} y1={600} x2={275} y2={815} stroke={t.woodDark} strokeWidth={8} />
            <line x1={165} y1={708} x2={385} y2={708} stroke={t.woodDark} strokeWidth={8} />
            <TexOver
              layers={["woodV"]}
              shape={<rect x={120} y={550} width={42} height={720} fill={t.woodNew} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["woodV"]}
              shape={<rect x={918} y={550} width={42} height={720} fill={t.woodNew} stroke={t.outline} strokeWidth={4} />}
            />
            <Sway x={860} y={555} amp={2.4} period={90} seed={15}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M800 555 L916 555 L906 815 Q856 802 806 818 Z"
                    fill={t.marniApron}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
              />
            </Sway>
            <HangingBulb t={t} x={540} y={585} cordH={60} />
          </DepthPlane>

          {/* Plane 5: Aged Bu Marni surrounded by former regulars, new glass display case, rice sacks & 2 red rubber bands (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Aged Bu Marni standing warmly behind her renewed counter */}
            <Figure
              t={marniOldT}
              kind="wife"
              x={545}
              y={1205}
              scale={0.78}
              tilt={4}
              look={0.05}
              pin={<MarniApron t={t} />}
              handL={{ x: REST_L.x - 18, y: REST_L.y - 38 }}
              handR={{ x: REST_R.x + 18, y: REST_R.y - 38 }}
            />

            {/* Former regular A (crisp light work shirt) bringing glass display case */}
            <Figure
              t={adultAT}
              kind="mas"
              x={215 + crowdArrive * 85}
              y={1225}
              scale={0.76}
              walk={stride(frame, crowdArrive)}
              tilt={4}
              look={0.35}
              handL={{ x: REST_L.x + 42, y: REST_L.y - 46 }}
              handR={{ x: REST_R.x + 52, y: REST_R.y - 46 }}
            />

            {/* Former regular B (collared blue work shirt) placing rice sack & red bands */}
            <Figure
              t={adultBT}
              kind="mas"
              x={880 - crowdArrive * 75}
              y={1225}
              scale={0.76}
              flip
              walk={stride(frame, crowdArrive)}
              tilt={-4}
              look={-0.35}
              handL={{ x: REST_L.x + 36, y: REST_L.y - 40 }}
              handR={{ x: REST_R.x + 46, y: REST_R.y - 42 }}
            />

            {/* Renewed bright wooden counter */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={155}
                  y={965}
                  width={770}
                  height={44}
                  rx={8}
                  fill={t.woodNew}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <TexOver
              layers={["woodV", "under"]}
              shape={
                <rect
                  x={180}
                  y={1009}
                  width={720}
                  height={265}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />

            {/* New gleaming glass display cabinet (etalase baru) on left-center of counter */}
            <g transform={`translate(390 ${885 + (1 - caseSettle) * 28}) scale(${0.86 + caseSettle * 0.14})`}>
              <GlassDisplayCase t={t} x={0} y={0} frame={frame} scale={0.94} />
            </g>

            {/* Stacked nasi bungkus + TWO iconic red rubber bands placed back neatly on renewed counter */}
            <NasiBungkusStack t={t} x={685} y={942} variant="double-red" count={3} topOpen scale={0.86} />
            <g transform={`translate(565 942) scale(${Math.max(0.01, bandsPop)})`}>
              <TwoRedBandsClose t={t} x={0} y={0} scale={0.95} pulse={Math.sin(frame * 0.12) * 0.5 + 0.5} />
            </g>

            {/* Two woven rice sacks (karung beras) beside the counter */}
            <g transform={`translate(835 1135) scale(${Math.max(0.01, sackPop)})`}>
              <RiceSack t={t} x={0} y={0} scale={0.96} rotate={-4} />
              <RiceSack t={t} x={72} y={14} scale={0.88} rotate={6} />
            </g>

            {/* Sparkling golden morning dust motes */}
            <Motes x={140} y={480} w={800} h={490} count={28} color={t.accent} size={4.5} seed={55} opacity={0.72} />
          </DepthPlane>

          {/* Plane 6: Foreground paving, renewed wooden bench, rice sack edge & morning foliage (k = 0.64) */}
          <DepthPlane k={0.64} blur={1.5}>
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-180} y={1455} width={1440} height={520} fill={t.alleyPaving} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={110}
                  y={1430}
                  width={540}
                  height={44}
                  rx={10}
                  fill={t.woodNew}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <TexOver
              layers={["woodV"]}
              shape={<rect x={165} y={1474} width={34} height={165} fill={t.woodWarm} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["woodV"]}
              shape={<rect x={560} y={1474} width={34} height={165} fill={t.woodWarm} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Foreground rice sack corner & bright potted foliage */}
            <RiceSack t={t} x={795} y={1555} scale={1.15} rotate={-6} />
            <Sway x={950} y={1515} amp={2.4} period={82} seed={8}>
              <Foliage cx={950} cy={1460} r={86} fill={t.foliageGreen} />
            </Sway>
            <GrassTuft x={68} y={1760} fill={t.foliageGreen} />
            <GrassTuft x={1020} y={1780} fill={t.foliageGreen} />
          </DepthPlane>
        </DepthStage>

        {/* Golden bloom landing on "Dua karet merah kembali di meja" */}
        <LandBloom at={landAt} length={28} x={540} y={850} color={t.accent} strength={0.85} />
      </CineScene>
    </AbsoluteFill>
  );
};
