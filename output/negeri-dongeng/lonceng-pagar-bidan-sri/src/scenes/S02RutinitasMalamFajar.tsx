import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Chip, Figure, REST_L, REST_R } from "../art/Kit";
import {
  BrassGateBell,
  EggsCassavaBasket,
  LeatherMedicalBag,
  MedicineBottlesShelf,
  PorchBulb,
  RainStreaks,
  VillageSky,
  WallClock0200,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S02_Rutinitas_MalamFajar";
const sceneSpec = spec.scenes[1];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S02RutinitasMalamFajar: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const splitAt = clock.word("Pulang", 1) - 4;
  const isDawnPart = frame >= splitAt;

  // Part 1 motions (02.00 rain call)
  const ringAmp = Math.sin(frame * 0.52) * 14 * (1 - ramp(frame, clock.word("kulit", 1), 24));
  const ringWave = (1 - ramp(frame, clock.word("kulit", 1) - 2, 20)) * 0.95;
  const stepOut = ramp(frame, clock.word("menyandang", 1) - 6, 30);
  const speechPop = pop(frame, clock.word("Sebentar", 1) - 4) * (1 - ramp(frame, splitAt - 14, 10));

  // Part 2 motions (dawn eggs/cassava -> medicine shelf)
  const basketHandover = ramp(frame, clock.word("tiga", 1) - 10, 22);
  const medicinePop = pop(frame, clock.word("obat", 1) - 6);

  const sriT = figureTheme(t, "sri");
  const villagerT = figureTheme(t, "villager");
  const motherT = figureTheme(t, "mother");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.0}>
          {/* Plane 1: Sky through open doorway/window (k = 40) */}
          <DepthPlane k={40}>
            <VillageSky t={t} frame={frame} mode={isDawnPart ? "dawn" : "night"} celestialX={760} celestialY={390} />
          </DepthPlane>

          {/* Plane 2: Outside gate/rain or dawn village trees (k = 3.5) */}
          <DepthPlane k={3.5}>
            {!isDawnPart ? (
              <g>
                {/* Night rain gate silhouette outside doorway */}
                <TexOver
                  layers={["woodV", "under"]}
                  shape={<rect x={140} y={710} width={34} height={470} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
                />
                <BrassGateBell t={t} x={170} y={740} scale={0.92} swing={ringAmp} ringing={ringWave} ropeLen={145} />
                <RainStreaks t={t} frame={frame} x={60} y={420} width={420} height={780} count={18} opacity={0.62} />
              </g>
            ) : (
              <g>
                {/* Pale dawn village hill & tree silhouette outside */}
                <path d="M-120 1120 Q240 830 620 960 T1240 940 L1240 1300 L-120 1300 Z" fill={mixHex(t.foliageGreen, t.sky, 0.35)} />
                <GrassTuft x={180} y={1080} height={65} fill={t.foliageGreen} seed={3} />
              </g>
            )}
          </DepthPlane>

          {/* Plane 3: Interior plastered wall, doorway opening, clock 02.00 or medicine wall (k = 1.25) */}
          <DepthPlane k={1.25}>
            {/* Wall with real open doorway cutout on left (extends to ceiling) */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M-160 -200 L1240 -200 L1240 1320 L-160 1320 Z M105 530 L105 1170 L395 1170 L395 530 Z"
                  fillRule="evenodd"
                  fill={isDawnPart ? mixHex(t.villageWall, t.horizon, 0.16) : mixHex(t.villageWall, t.woodWarm, 0.18)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Wooden ceiling beam */}
            <TexOver
              layers={["wood", "under"]}
              shape={<rect x={-160} y={320} width={1400} height={36} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Wooden doorframe */}
            <rect x={95} y={520} width={310} height={24} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
            <rect x={392} y={520} width={22} height={650} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
            {/* Swaying cloth curtain beside doorway */}
            <Sway x={392} y={544} amp={2.2} period={88} seed={5}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M325 544 L394 544 L388 860 Q356 845 322 864 Z"
                    fill={t.bidanScarf}
                    stroke={t.outline}
                    strokeWidth={3.5}
                  />
                }
              />
            </Sway>

            {/* Floor plane */}
            <TexOver
              layers={["patches", "stone"]}
              shape={<rect x={-160} y={1165} width={1400} height={460} fill={mixHex(t.floor, t.panel, 0.18)} stroke={t.outline} strokeWidth={4} />}
            />

            {!isDawnPart ? (
              <g>
                <PorchBulb t={t} x={560} y={468} cordLen={64} glow={1.0} />
                {/* Wall clock reading 02.00 */}
                <WallClock0200 t={t} x={685} y={625} frame={frame} scale={1.12} />
                {/* Clinic cabinet behind */}
                <TexOver
                  layers={["woodV", "slab"]}
                  shape={<rect x={795} y={760} width={220} height={405} rx={8} fill={t.woodWarm} stroke={t.outline} strokeWidth={4.5} />}
                />
              </g>
            ) : (
              <g>
                {/* Wooden medicine shelf on right for truck pan */}
                <TexOver
                  layers={["wood", "slab"]}
                  shape={<rect x={630} y={740} width={350} height={24} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
                />
                <MedicineBottlesShelf t={t} x={795} y={718} scale={1.18} />
                {/* Wooden work desk under shelf */}
                <TexOver
                  layers={["wood", "slab"]}
                  shape={<rect x={615} y={960} width={390} height={210} rx={8} fill={t.woodWarm} stroke={t.outline} strokeWidth={4.5} />}
                />
                {/* Medicine bottles & cotton on desk */}
                <MedicineBottlesShelf t={t} x={795} y={942} scale={1.12} />
              </g>
            )}
          </DepthPlane>

          {/* Plane 4: Actors & hero props (k = 1.0) */}
          <DepthPlane k={1.0}>
            {!isDawnPart ? (
              <g>
                {/* Villager in rain jacket pulling rope at doorway */}
                <Figure
                  t={villagerT}
                  kind="mas"
                  x={245}
                  y={1195}
                  scale={0.78}
                  tilt={6}
                  look={0.7}
                  handL={{ x: -35, y: -335 }}
                  handR={{ x: 65, y: -305 }}
                />
                {/* Bidan Sri grabbing leather bag and stepping toward the rain */}
                <Figure
                  t={sriT}
                  kind="wife"
                  x={615 - stepOut * 115}
                  y={1210}
                  scale={0.82}
                  walk={stepOut * 7}
                  tilt={-5 * stepOut}
                  look={-0.8}
                  handL={{ x: -95, y: -270 }}
                  handR={{ x: 68, y: -255 }}
                  holdL={<LeatherMedicalBag t={t} x={-16} y={38} scale={0.72} />}
                />
                {/* Short warm line from Bidan Sri */}
                <Chip
                  t={sriT}
                  x={520}
                  y={670}
                  lines={["Sebentar ya, Pak."]}
                  pop={speechPop}
                  size={27}
                  fill={t.text}
                  color={t.panel}
                />
              </g>
            ) : (
              <g>
                {/* Village mother at doorway handing basket of 3 eggs & cassava */}
                <Figure
                  t={motherT}
                  kind="wife"
                  x={255}
                  y={1205}
                  scale={0.8}
                  tilt={5 * basketHandover}
                  look={0.8}
                  handL={REST_L}
                  handR={{ x: 85 + 24 * basketHandover, y: -295 }}
                />
                {/* Bidan Sri receiving basket warmly */}
                <Figure
                  t={sriT}
                  kind="wife"
                  x={515}
                  y={1210}
                  scale={0.82}
                  tilt={-5 * basketHandover}
                  look={-0.7}
                  handL={{ x: -95 - 16 * basketHandover, y: -292 }}
                  handR={REST_R}
                />
                {/* Woven basket with 3 eggs & cassava between hands */}
                <EggsCassavaBasket
                  t={t}
                  x={382 + basketHandover * 22}
                  y={962}
                  scale={1.08}
                  showBadge
                />
                {/* Label over medicine bottles bought out of pocket */}
                <Chip
                  t={sriT}
                  x={785}
                  y={620}
                  lines={["OBAT BELI", "SENDIRI"]}
                  pop={medicinePop}
                  size={25}
                  fill={t.panel}
                  color={t.accent}
                />
              </g>
            )}
          </DepthPlane>

          {/* Plane 5: Foreground desk edge, cloth & floor tiles (k = 0.62) */}
          <DepthPlane k={0.62} blur={2.2}>
            <TexOver
              layers={["patches", "stone"]}
              shape={<rect x={-180} y={1380} width={1440} height={660} fill={mixHex(t.floor, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={<rect x={-60} y={1420} width={440} height={240} rx={12} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />}
            />
            <TexOver
              layers={["fabric", "slab"]}
              shape={<path d="M680 1440 L1140 1440 L1140 1640 L640 1640 Z" fill={t.cottonWhite} stroke={t.outline} strokeWidth={4} opacity={0.85} />}
            />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
