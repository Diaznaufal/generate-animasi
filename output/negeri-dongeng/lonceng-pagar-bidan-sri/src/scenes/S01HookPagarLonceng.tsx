import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Chip, Figure, REST_L, REST_R } from "../art/Kit";
import { BrassGateBell, FarVillageHills, PadlockIron, PorchBulb, VillageSky } from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S01_Hook_PagarLonceng";
const sceneSpec = spec.scenes[0];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S01HookPagarLonceng: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const lockPop = pop(frame, clock.word("digembok", 1) - 4);
  const bellPop = pop(frame, clock.word("lonceng", 1) - 4);
  const bellRingPhase = ramp(frame, clock.word("bertali", 1) - 6, 18);
  const bellSwing = Math.sin(frame * 0.09) * 3.5 + Math.sin(frame * 0.36) * 10 * bellRingPhase * (1 - ramp(frame, clock.word("Dua", 1), 24));
  const ringGlow = bellRingPhase * (1 - ramp(frame, clock.word("Dua", 1) - 4, 18));
  const sriReach = ramp(frame, clock.word("lonceng", 1) - 10, 22);

  const sriT = figureTheme(t, "sri");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.1}>
          {/* Plane 1: Village night sky (k = 40) */}
          <DepthPlane k={40}>
            <VillageSky t={t} frame={frame} mode="night" celestialX={210} celestialY={380} />
          </DepthPlane>

          {/* Plane 2: Distant hillside roofs (k = 5.5) */}
          <DepthPlane k={5.5}>
            <FarVillageHills t={t} y={760} night />
          </DepthPlane>

          {/* Plane 3: Left neighbor dark padlocked fence & village road (k = 2.2) */}
          <DepthPlane k={2.2}>
            {/* Neighbor dark plastered house wall on left */}
            <TexOver
              layers={["stucco", "slab"]}
              shape={
                <rect
                  x={-170}
                  y={520}
                  width={560}
                  height={720}
                  fill={mixHex(t.villageWall, t.panel, 0.56)}
                  stroke={t.outline}
                  strokeWidth={4.5}
                />
              }
            />
            {/* Dark closed neighbor window */}
            <rect x={-30} y={620} width={160} height={150} rx={6} fill={t.panel} stroke={t.outline} strokeWidth={4} />
            <line x1={50} y1={620} x2={50} y2={770} stroke={t.woodDark} strokeWidth={7} />
            <line x1={-30} y1={695} x2={130} y2={695} stroke={t.woodDark} strokeWidth={7} />

            {/* Village dirt road receding */}
            <TexOver
              layers={["sand", "stone"]}
              shape={<rect x={-220} y={1140} width={1560} height={640} fill={mixHex(t.villageRoad, t.panel, 0.34)} />}
            />

            {/* Dark padlocked neighbor wooden fence on left */}
            <TexOver
              layers={["woodV", "under"]}
              shape={
                <rect
                  x={-60}
                  y={760}
                  width={480}
                  height={390}
                  fill={mixHex(t.woodDark, t.panel, 0.42)}
                  stroke={t.outline}
                  strokeWidth={4.5}
                />
              }
            />
            {[40, 120, 200, 280, 360].map((px) => (
              <line key={px} x1={px} y1={760} x2={px} y2={1150} stroke={t.outline} strokeWidth={4} opacity={0.7} />
            ))}
            {/* Iron chain & padlock */}
            <line x1={320} y1={910} x2={415} y2={910} stroke={t.padlockIron} strokeWidth={10} strokeLinecap="round" />
            <PadlockIron t={t} x={368} y={915} scale={1.15} />
          </DepthPlane>

          {/* Plane 4: Bidan Sri's warm village house facade, open window, porch bulb & right wooden gate (k = 1.25) */}
          <DepthPlane k={1.25}>
            {/* Roof eaves */}
            <TexOver
              layers={["wood", "under"]}
              shape={
                <polygon
                  points="450,455 1130,455 1170,555 415,555"
                  fill={t.structure}
                  stroke={t.outline}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              }
            />
            {/* House facade with real cutout window */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M475 555 L1100 555 L1100 1200 L475 1200 Z M545 620 L545 810 L710 810 L710 620 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.villageWall, t.woodWarm, 0.14)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Warm indoor glow behind cutout window */}
            <rect x={545} y={620} width={165} height={190} fill={t.lampGlow} opacity={0.28} />
            <line x1={628} y1={620} x2={628} y2={810} stroke={t.woodDark} strokeWidth={7} />
            <line x1={545} y1={715} x2={710} y2={715} stroke={t.woodDark} strokeWidth={7} />
            {/* Swaying cloth window curtain */}
            <Sway x={560} y={622} amp={2.4} period={95} seed={3}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M545 620 L612 620 L598 796 Q570 784 545 798 Z"
                    fill={t.bidanScarf}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
            </Sway>

            {/* Open wooden porch door */}
            <TexOver
              layers={["woodV", "slab"]}
              shape={
                <rect
                  x={805}
                  y={640}
                  width={150}
                  height={530}
                  rx={6}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={4.5}
                />
              }
            />
            {/* Warm porch hanging bulb */}
            <PorchBulb t={t} x={760} y={585} cordLen={34} glow={1.05} />

            {/* Bidan Sri's front wooden gate & bell post */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={525}
                  y={850}
                  width={185}
                  height={330}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={4.5}
                />
              }
            />
            {/* Sturdy gate post holding the brass bell */}
            <TexOver
              layers={["woodV", "slab"]}
              shape={
                <rect
                  x={692}
                  y={710}
                  width={44}
                  height={480}
                  rx={6}
                  fill={t.woodDark}
                  stroke={t.outline}
                  strokeWidth={4.5}
                />
              }
            />
          </DepthPlane>

          {/* Plane 5: Actors & hero brass bell with hemp rope hanging to road (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Bidan Sri standing warmly on porch steadying the bell rope */}
            <Figure
              t={sriT}
              kind="wife"
              x={845}
              y={1195}
              scale={0.78}
              tilt={-4 * sriReach}
              look={-0.6}
              handL={{ x: REST_L.x - 45 * sriReach, y: REST_L.y - 68 * sriReach }}
              handR={REST_R}
              flip={false}
            />

            {/* Hero Brass Gate Bell hanging outside the gate post toward the village road */}
            <BrassGateBell
              t={t}
              x={730}
              y={758}
              scale={1.22}
              swing={bellSwing}
              ringing={ringGlow}
              ropeLen={195}
            />

            {/* World contrast chips (untextured, above caption band) */}
            <Chip
              t={sriT}
              x={365}
              y={705}
              lines={["DIGEMBOK"]}
              pop={lockPop}
              size={26}
              fill={t.panel}
              color={t.textSoft}
            />
            <Chip
              t={sriT}
              x={710}
              y={665}
              lines={["LONCENG", "BERTALI"]}
              pop={bellPop}
              size={26}
              fill={t.panel}
              color={t.accent}
            />

            {/* Subtle warm motes under porch bulb */}
            <Motes x={580} y={560} w={360} h={420} count={16} color={t.lampGlow} size={3.5} seed={11} opacity={0.5} />
          </DepthPlane>

          {/* Plane 6: Foreground dirt road edge, shrubs & grass filling lower third (k = 0.64) */}
          <DepthPlane k={0.64} blur={2.0}>
            <TexOver
              layers={["sand", "stone", "patches"]}
              shape={<rect x={-180} y={1360} width={1440} height={680} fill={mixHex(t.villageRoad, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
            />
            <Foliage cx={120} cy={1420} r={115} fill={mixHex(t.foliageGreen, t.panel, 0.42)} seed={4} />
            <Foliage cx={970} cy={1440} r={120} fill={mixHex(t.foliageGreen, t.panel, 0.36)} seed={9} />
            <GrassTuft x={280} y={1540} height={90} fill={mixHex(t.foliageGreen, t.panel, 0.3)} seed={2} />
            <GrassTuft x={810} y={1560} height={95} fill={mixHex(t.foliageGreen, t.panel, 0.28)} seed={7} />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
