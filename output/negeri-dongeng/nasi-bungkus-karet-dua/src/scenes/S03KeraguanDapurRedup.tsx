import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, flicker, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import {
  EggBasketTwo,
  HangingBulb,
  KampungSky,
  MarniApron,
  PriceNoteBoard,
  TwoRedBandsClose,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S03_Keraguan_DapurRedup";
const sceneSpec = spec.scenes[2];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S03KeraguanDapurRedup: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const bulbFlicker = flicker(frame, 3, 0.14);
  const notePop = pop(frame, clock.word("naik", 1) - 6);
  const holdRise = ramp(frame, clock.word("menggenggam", 1) - 6, 22);
  const doubtBreath = Math.sin(frame * 0.08) * 0.5 + 0.5;

  const marniT = figureTheme(t, "marni");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.2}>
          {/* Plane 1: Deep blue night sky through kitchen window (k = 40) */}
          <DepthPlane k={40}>
            <KampungSky t={t} frame={frame} sunX={260} sunY={540} night />
          </DepthPlane>

          {/* Plane 2: Outside dark alley wall & night foliage visible through window (swells on dolly-zoom!) (k = 3.5) */}
          <DepthPlane k={3.5}>
            <TexOver
              layers={["stucco"]}
              shape={
                <rect
                  x={120}
                  y={480}
                  width={420}
                  height={480}
                  fill={mixHex(t.structure, t.sky, 0.5)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            <circle cx={420} cy={660} r={90} fill={mixHex(t.foliageGreen, t.sky, 0.55)} opacity={0.85} />
          </DepthPlane>

          {/* Plane 3: Dim plastered kitchen wall with real window cutout, BERAS NAIK note & still curtain (k = 1.25) */}
          <DepthPlane k={1.25}>
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M20 340 L1060 340 L1060 1380 L20 1380 Z M170 500 L170 760 L410 760 L410 500 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.alleyWall, t.sky, 0.52)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Wooden window frame & bars */}
            <TexOver
              layers={["woodV"]}
              shape={<rect x={156} y={488} width={16} height={284} fill={t.woodDark} stroke={t.outline} strokeWidth={3} />}
            />
            <TexOver
              layers={["woodV"]}
              shape={<rect x={408} y={488} width={16} height={284} fill={t.woodDark} stroke={t.outline} strokeWidth={3} />}
            />
            <line x1={290} y1={500} x2={290} y2={760} stroke={t.woodDark} strokeWidth={8} />
            <line x1={170} y1={630} x2={410} y2={630} stroke={t.woodDark} strokeWidth={8} />

            {/* Still curtain on right edge */}
            <Sway x={890} y={460} amp={0.7} period={140} seed={9}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M830 460 L965 460 L958 840 Q895 832 836 844 Z"
                    fill={mixHex(t.marniApron, t.sky, 0.45)}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
              />
            </Sway>

            {/* Pinned BERAS NAIK price note (untextured crisp world prop) */}
            <g transform={`translate(710 615) scale(${0.86 + notePop * 0.14})`}>
              <PriceNoteBoard t={t} x={0} y={0} />
            </g>

            {/* Dim flickering hanging kitchen bulb */}
            <HangingBulb t={t} x={540} y={445} cordH={120} dim flickerMul={bulbFlicker} />
          </DepthPlane>

          {/* Plane 4: Bu Marni seated quietly at kitchen table clutching 2 red rubber bands beside 2-egg basket (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Bu Marni seated, shoulders softly bowed in quiet doubt */}
            <Figure
              t={marniT}
              kind="wife"
              x={445}
              y={1190}
              scale={0.82}
              sit={0.72}
              tilt={-8 - doubtBreath * 2}
              look={0.22}
              lean={3}
              pin={<MarniApron t={t} />}
              handL={{ x: REST_L.x + 68, y: REST_L.y - 30 - holdRise * 32 }}
              handR={{ x: REST_R.x + 12, y: REST_R.y - 30 - holdRise * 32 }}
              holdR={
                <TwoRedBandsClose
                  t={t}
                  x={-16}
                  y={-18}
                  scale={0.72 + holdRise * 0.28}
                  pulse={doubtBreath}
                />
              }
            />

            {/* Wooden kitchen table */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={155}
                  y={975}
                  width={770}
                  height={42}
                  rx={8}
                  fill={mixHex(t.woodWarm, t.sky, 0.35)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <TexOver
              layers={["woodV", "under"]}
              shape={
                <rect
                  x={185}
                  y={1017}
                  width={710}
                  height={250}
                  fill={t.woodDark}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />

            {/* Basket with ONLY 2 eggs left */}
            <EggBasketTwo t={t} x={700} y={938} scale={1.05} />

            {/* Dust motes drifting slowly inside the dim bulb cone */}
            <Motes x={280} y={450} w={520} h={490} count={24} color={t.accent} size={3.6} seed={33} opacity={0.45} />
          </DepthPlane>

          {/* Plane 5: Foreground kitchen edge, folded brown paper stack, cloth & cement floor (k = 0.62) */}
          <DepthPlane k={0.62} blur={1.8}>
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-180} y={1460} width={1440} height={520} fill={t.ground} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={620}
                  y={1520}
                  width={480}
                  height={320}
                  rx={14}
                  fill={mixHex(t.woodDark, t.woodWarm, 0.3)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Unused stack of folded kraft wrapping paper & folded cloth */}
            <rect
              x={685}
              y={1545}
              width={210}
              height={95}
              rx={8}
              fill={mixHex(t.wrapPaper, t.sky, 0.35)}
              stroke={t.outline}
              strokeWidth={4}
            />
            <TexOver
              layers={["fabric", "slab"]}
              shape={
                <path
                  d="M110 1560 L340 1545 L355 1690 L120 1705 Z"
                  fill={mixHex(t.marniApron, t.sky, 0.4)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
