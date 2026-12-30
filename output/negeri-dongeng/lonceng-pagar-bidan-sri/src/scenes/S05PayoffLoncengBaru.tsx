import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { Birds, DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, REST_R } from "../art/Kit";
import { BrassGateBell, FarVillageHills, LeatherMedicalBag, VillageSky } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S05_Payoff_LoncengBaru";
const sceneSpec = spec.scenes[4];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S05PayoffLoncengBaru: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const arrive = ramp(frame, clock.word("Mereka", 1) - 10, 32);
  const newBellOn = ramp(frame, clock.word("Lonceng", 1) - 10, 16);
  const landAt = keys[5]?.at ?? 310;

  // Bell rings in the morning opening and again brightly when the new brass bell is mounted
  const openRing = (1 - ramp(frame, clock.word("Mereka", 1) + 6, 22)) * Math.sin(frame * 0.45) * 11;
  const payoffRing = newBellOn * Math.sin(frame * 0.34) * 12;
  const bellSwing = openRing + payoffRing;
  const ringGlow = Math.max(1 - ramp(frame, clock.word("Mereka", 1) + 4, 20), newBellOn * 0.92);

  const sriOldT = figureTheme(t, "sriOld");
  const doctorT = figureTheme(t, "doctor");
  const nurseT = figureTheme(t, "nurse");
  const carpT = figureTheme(t, "carpenter");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.0}>
          {/* Plane 1: Bright golden morning village sky + birds (k = 40) */}
          <DepthPlane k={40}>
            <VillageSky t={t} frame={frame} mode="gold" celestialX={235} celestialY={410} />
            <Birds x={120} y={320} w={840} h={160} count={5} size={13} color={t.panel} speed={1.5} seed={8} />
          </DepthPlane>

          {/* Plane 2: Sunlit village hills & roofs (k = 5.5) */}
          <DepthPlane k={5.5}>
            <FarVillageHills t={t} y={760} night={false} />
          </DepthPlane>

          {/* Plane 3: Sunlit village road, neighbor fence open & warm foliage (k = 2.2) */}
          <DepthPlane k={2.2}>
            <TexOver
              layers={["stucco", "slab"]}
              shape={<rect x={-170} y={560} width={360} height={630} fill={t.villageWall} stroke={t.outline} strokeWidth={4} />}
            />
            <Foliage cx={120} cy={740} r={115} fill={t.foliageGreen} seed={3} />
            <Foliage cx={990} cy={720} r={120} fill={t.foliageGreen} seed={11} />
            <TexOver
              layers={["sand", "stone"]}
              shape={<rect x={-220} y={1140} width={1560} height={640} fill={mixHex(t.villageRoad, t.horizon, 0.25)} />}
            />
          </DepthPlane>

          {/* Plane 4: Bidan Sri's renewed bright house, fresh wood planks & clean gate post (k = 1.25) */}
          <DepthPlane k={1.25}>
            <TexOver
              layers={["wood", "under"]}
              shape={
                <polygon
                  points="130,465 965,465 1015,565 85,565"
                  fill={t.structure}
                  stroke={t.outline}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              }
            />
            {/* Bright plastered porch wall with open sunlit window */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M165 565 L930 565 L930 1205 L165 1205 Z M245 635 L245 815 L420 815 L420 635 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.villageWall, t.horizon, 0.22)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <rect x={245} y={635} width={175} height={180} fill={t.lampGlow} opacity={0.35} />
            <Sway x={256} y={638} amp={2.6} period={90} seed={6}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M245 635 L312 635 L302 805 Q274 795 245 808 Z"
                    fill={t.bidanScarf}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
            </Sway>

            {/* Fresh new wooden porch floor & fence planks */}
            <TexOver
              layers={["wood", "slab"]}
              shape={<rect x={110} y={1165} width={865} height={60} rx={6} fill={t.woodNew} stroke={t.outline} strokeWidth={4.5} />}
            />
            <TexOver
              layers={["woodV", "slab"]}
              shape={<rect x={760} y={715} width={46} height={475} rx={6} fill={newBellOn > 0.4 ? t.woodNew : t.woodWarm} stroke={t.outline} strokeWidth={4.5} />}
            />
          </DepthPlane>

          {/* Plane 5: Bidan Sri old surrounded warmly by grown village children + planks + new leather bag + gleaming new brass bell (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Carpenter carrying fresh wooden porch planks from left */}
            <Figure
              t={carpT}
              kind="mas"
              x={155 + arrive * 95}
              y={1210}
              scale={0.76}
              walk={(1 - arrive) * 8}
              tilt={4}
              look={0.65}
              handL={{ x: -30, y: -325 }}
              handR={{ x: 75, y: -320 }}
              holdR={
                <rect
                  x={-110}
                  y={-22}
                  width={210}
                  height={32}
                  rx={6}
                  fill={t.woodNew}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />

            {/* Bidan Sri aged standing warmly in the center of her porch */}
            <Figure
              t={sriOldT}
              kind="wife"
              x={475}
              y={1215}
              scale={0.82}
              tilt={-2}
              look={0.35}
              handL={{ x: REST_L.x + 15, y: REST_L.y - 25 }}
              handR={{ x: REST_R.x + 28 * arrive, y: REST_R.y - 35 * arrive }}
            />

            {/* Young doctor presenting the brand-new leather medical bag */}
            <Figure
              t={doctorT}
              kind="mas"
              x={725 - arrive * 82}
              y={1215}
              scale={0.8}
              walk={(1 - arrive) * 7}
              tilt={-4}
              look={-0.75}
              handL={{ x: -92, y: -295 }}
              handR={REST_R}
              holdL={<LeatherMedicalBag t={t} x={-16} y={32} scale={0.78} isNew />}
            />

            {/* Young nurse standing beside the gate ringing the brand-new gleaming brass bell */}
            <Figure
              t={nurseT}
              kind="wife"
              x={945 - arrive * 60}
              y={1212}
              scale={0.77}
              walk={(1 - arrive) * 6}
              tilt={-3}
              look={-0.8}
              handL={{ x: -82, y: -340 }}
              handR={REST_R}
            />

            {/* Hero Brass Gate Bell transitioning from rusted to gleaming new golden brass */}
            <BrassGateBell
              t={t}
              x={800}
              y={762}
              scale={1.24}
              swing={bellSwing}
              rusted={newBellOn < 0.45}
              ringing={ringGlow}
              ropeLen={190}
            />

            {/* Sparkling golden morning motes */}
            <Motes x={160} y={500} w={760} h={620} count={26} color={t.lampGlow} size={4.2} seed={42} opacity={0.78} />
          </DepthPlane>

          {/* Plane 6: Foreground sunlit dirt road, stacked new wood planks, foliage & grass (k = 0.64) */}
          <DepthPlane k={0.64} blur={2.0}>
            <TexOver
              layers={["sand", "stone", "patches"]}
              shape={<rect x={-180} y={1360} width={1440} height={680} fill={mixHex(t.villageRoad, t.horizon, 0.2)} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Stacked fresh wood planks on foreground left */}
            <TexOver
              layers={["wood", "slab"]}
              shape={<rect x={-40} y={1425} width={360} height={95} rx={8} fill={t.woodNew} stroke={t.outline} strokeWidth={4.5} />}
            />
            <Foliage cx={980} cy={1435} r={120} fill={t.foliageGreen} seed={15} />
            <GrassTuft x={240} y={1545} height={90} fill={t.foliageGreen} seed={18} />
            <GrassTuft x={790} y={1560} height={92} fill={t.foliageGreen} seed={22} />
          </DepthPlane>
        </DepthStage>
      </CineScene>

      {/* Golden bloom right when the final land move settles */}
      <LandBloom at={landAt} length={28} x={540} y={760} color={t.lampGlow} strength={0.85} />
    </AbsoluteFill>
  );
};
