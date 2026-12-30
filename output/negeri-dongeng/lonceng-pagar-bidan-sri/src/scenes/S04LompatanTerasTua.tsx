import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import { BrassGateBell, FarVillageHills, LeatherMedicalBag, TimeLeapCard20Y, VillageSky } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S04_Lompatan_TerasTua";
const sceneSpec = spec.scenes[3];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S04LompatanTerasTua: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const cardIn = pop(frame, 4);
  const cardOut = 1 - ramp(frame, clock.word("Rambut", 1) - 6, 16);
  const cardProg = Math.max(0, cardIn * cardOut);

  const sriOldT = figureTheme(t, "sriOld");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.05}>
          {/* Plane 1: Cool still dusk sky (k = 40) */}
          <DepthPlane k={40}>
            <VillageSky t={t} frame={frame} mode="dusk" celestialX={820} celestialY={420} />
          </DepthPlane>

          {/* Plane 2: Quiet distant hillside (k = 5.5) */}
          <DepthPlane k={5.5}>
            <FarVillageHills t={t} y={790} night />
          </DepthPlane>

          {/* Plane 3: Cutaway of aging weathered porch wall & faded roof (k = 1.25) */}
          <DepthPlane k={1.25}>
            {/* Aged roof eaves */}
            <TexOver
              layers={["wood", "under"]}
              shape={
                <polygon
                  points="135,550 960,550 1005,645 95,645"
                  fill={mixHex(t.structure, t.panel, 0.45)}
                  stroke={t.outline}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              }
            />
            {/* Weathered plastered porch wall with window cutout */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M165 645 L930 645 L930 1245 L165 1245 Z M240 715 L240 905 L425 905 L425 715 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.villageWall, t.panel, 0.42)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Dim indoor window tint & swaying evening curtain */}
            <rect x={240} y={715} width={185} height={190} fill={t.lampGlow} opacity={0.12} />
            <Sway x={252} y={718} amp={1.8} period={110} seed={4}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M240 715 L312 715 L302 900 Q272 890 240 904 Z"
                    fill={mixHex(t.bidanScarf, t.panel, 0.45)}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
            </Sway>
            {/* Weathered wooden porch planks & gate post */}
            <TexOver
              layers={["woodV", "slab"]}
              shape={<rect x={765} y={740} width={44} height={495} rx={6} fill={mixHex(t.woodDark, t.panel, 0.3)} stroke={t.outline} strokeWidth={4.5} />}
            />
            {/* Aged porch floor */}
            <TexOver
              layers={["wood", "patches"]}
              shape={<rect x={110} y={1210} width={870} height={65} rx={6} fill={mixHex(t.woodDark, t.panel, 0.25)} stroke={t.outline} strokeWidth={4.5} />}
            />
          </DepthPlane>

          {/* Plane 4: Aged Bidan Sri sitting quietly on wooden porch chair + rusted silent bell + 20 TAHUN card (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Wooden porch chair */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <g>
                  <rect x={375} y={1035} width={155} height={24} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
                  <rect x={385} y={1055} width={18} height={155} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
                  <rect x={502} y={1055} width={18} height={155} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
                </g>
              }
            />
            {/* Aged Bidan Sri with white hair sitting calmly on porch */}
            <Figure
              t={sriOldT}
              kind="wife"
              x={452}
              y={1210}
              scale={0.8}
              sit={0.72}
              tilt={5}
              look={0.65}
              handL={{ x: REST_L.x + 25, y: REST_L.y + 42 }}
              handR={{ x: REST_R.x - 18, y: REST_R.y + 42 }}
            />
            {/* Old leather bag resting beside chair */}
            <LeatherMedicalBag t={t} x={312} y={1175} scale={0.84} torn />

            {/* Rusted silent brass bell hanging motionless on the weathered gate post */}
            <BrassGateBell t={t} x={800} y={795} scale={1.18} swing={0} rusted ropeLen={185} />

            {/* Large untextured 20 TAHUN time-leap card above roof at scene open */}
            <TimeLeapCard20Y t={t} x={540} y={565} frame={frame} progress={cardProg} />

            {/* Still evening dust motes */}
            <Motes x={220} y={700} w={640} h={450} count={14} color={t.textSoft} size={3} seed={31} opacity={0.35} />
          </DepthPlane>

          {/* Plane 5: Foreground dirt road, weathered steps, folded shawl & dry grass (k = 0.64) */}
          <DepthPlane k={0.64} blur={2.1}>
            <TexOver
              layers={["sand", "stone"]}
              shape={<rect x={-180} y={1360} width={1440} height={680} fill={mixHex(t.villageRoad, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={<rect x={220} y={1395} width={640} height={70} rx={8} fill={mixHex(t.woodDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["fabric", "slab"]}
              shape={<path d="M80 1460 L290 1460 L265 1570 L65 1570 Z" fill={mixHex(t.bidanScarf, t.panel, 0.5)} stroke={t.outline} strokeWidth={3.5} />}
            />
            <GrassTuft x={900} y={1520} height={85} fill={mixHex(t.brassRust, t.foliageGreen, 0.45)} seed={12} />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
