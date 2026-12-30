import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { Chip, Figure, Mark, REST_L, REST_R } from "../art/Kit";
import {
  CoinsCluster,
  HangingBulb,
  KampungSky,
  MarniApron,
  MigrantBackpackPin,
  NasiBungkus,
  SteamingRicePot,
  WallClock0400,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S02_Rutinitas_SubuhMeja";
const sceneSpec = spec.scenes[1];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S02RutinitasSubuhMeja: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  // Part 1 (04.00 kitchen) transitions via whip cut to Part 2 (front warung counter with migrant & neighbor)
  const whipFrame = clock.word("Saat", 1) - 4;
  const isPart2 = frame >= whipFrame;

  // Part 1 beats: 5 special red-band packets pop in
  const fiveBase = clock.word("lima", 1) - 18;
  const fiveBadgePop = pop(frame, clock.word("lima", 1) - 2);

  // Part 2 beats: migrant counting coins -> Bu Marni slides double-red packet -> "Ambil ini, Nak." -> thin drawer + neighbor vendor puzzled
  const slideProg = ramp(frame, clock.word("geser", 1) - 10, 22);
  const speechPop = pop(frame, clock.word("Ambil", 1) - 2);
  const speechFade = interpolate(frame, [clock.word("Modalnya", 1) - 8, clock.word("Modalnya", 1) + 4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const puzzledPop = pop(frame, clock.word("heran", 1) - 8);

  const marniT = figureTheme(t, "marni");
  const migrantT = figureTheme(t, "migrant");
  const neighborT = figureTheme(t, "neighborVendor");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.1}>
          {/* Plane 1: Dawn blue sky through window (Part 1) -> bright morning to cooling alley sky (Part 2) */}
          <DepthPlane k={40}>
            <KampungSky
              t={t}
              frame={frame}
              sunX={isPart2 ? 840 : 220}
              sunY={isPart2 ? 360 : 420}
              night={!isPart2}
            />
          </DepthPlane>

          {/* Plane 2: Outside alley wall & neighboring stall across the lane (k = 3.5) */}
          <DepthPlane k={3.5}>
            <TexOver
              layers={["stucco", "slab"]}
              shape={
                <rect
                  x={-160}
                  y={520}
                  width={1420}
                  height={980}
                  fill={mixHex(t.alleyWall, t.sky, isPart2 ? 0.12 : 0.35)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {isPart2 ? (
              <g>
                {/* Neighboring stall window across the alley */}
                <TexOver
                  layers={["wood", "under"]}
                  shape={
                    <rect
                      x={710}
                      y={590}
                      width={260}
                      height={36}
                      rx={6}
                      fill={t.structure}
                      stroke={t.outline}
                      strokeWidth={4}
                    />
                  }
                />
                <rect
                  x={735}
                  y={626}
                  width={210}
                  height={230}
                  rx={6}
                  fill={mixHex(t.panel, t.alleyWall, 0.45)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              </g>
            ) : null}
          </DepthPlane>

          {/* Plane 3: Kitchen wall with 04.00 clock (Part 1) OR Front Warung wall (Part 2) (k = 1.25) */}
          <DepthPlane k={1.25}>
            {!isPart2 ? (
              <g>
                {/* Kitchen plaster wall with real window cutout */}
                <TexOver
                  layers={["plaster", "slab"]}
                  shape={
                    <path
                      d="M40 420 L1040 420 L1040 1320 L40 1320 Z M150 560 L150 790 L370 790 L370 560 Z"
                      fillRule="evenodd"
                      fill={mixHex(t.alleyWall, t.woodWarm, 0.2)}
                      stroke={t.outline}
                      strokeWidth={5}
                    />
                  }
                />
                {/* Window wooden bars */}
                <line x1={260} y1={560} x2={260} y2={790} stroke={t.woodDark} strokeWidth={8} />
                <line x1={150} y1={675} x2={370} y2={675} stroke={t.woodDark} strokeWidth={8} />
                {/* Kitchen wooden shelf */}
                <TexOver
                  layers={["wood", "slab"]}
                  shape={
                    <rect
                      x={630}
                      y={670}
                      width={290}
                      height={22}
                      rx={5}
                      fill={t.woodWarm}
                      stroke={t.outline}
                      strokeWidth={4}
                    />
                  }
                />
                {/* Crisp untextured wall clock reading 04.00 */}
                <WallClock0400 t={t} x={535} y={595} frame={frame} scale={1.04} />
                <HangingBulb t={t} x={410} y={500} cordH={80} />
              </g>
            ) : (
              <g>
                {/* Front warung counter backdrop with open passage to alley on right */}
                <TexOver
                  layers={["plaster", "slab"]}
                  shape={
                    <rect
                      x={60}
                      y={460}
                      width={610}
                      height={840}
                      fill={mixHex(t.alleyWall, t.woodWarm, 0.14)}
                      stroke={t.outline}
                      strokeWidth={5}
                    />
                  }
                />
                <TexOver
                  layers={["woodV"]}
                  shape={
                    <rect
                      x={640}
                      y={460}
                      width={38}
                      height={840}
                      fill={t.woodWarm}
                      stroke={t.outline}
                      strokeWidth={4}
                    />
                  }
                />
                <Sway x={140} y={465} amp={2.2} period={90} seed={4}>
                  <TexOver
                    layers={["fabric", "slab"]}
                    shape={
                      <path
                        d="M90 465 L220 465 L210 740 Q150 725 96 745 Z"
                        fill={t.marniApron}
                        stroke={t.outline}
                        strokeWidth={4}
                      />
                    }
                  />
                </Sway>
                <HangingBulb t={t} x={410} y={525} cordH={65} />
              </g>
            )}
          </DepthPlane>

          {/* Plane 4: Main Actors & Action Props (k = 1.0) */}
          <DepthPlane k={1.0}>
            {!isPart2 ? (
              <g>
                {/* Bu Marni cooking & tying 5 special red-band packets at 04.00 */}
                <Figure
                  t={marniT}
                  kind="wife"
                  x={520}
                  y={1210}
                  scale={0.78}
                  tilt={4}
                  look={-0.15}
                  pin={<MarniApron t={t} />}
                  handL={{ x: REST_L.x - 28, y: REST_L.y - 34 + Math.sin(frame * 0.22) * 8 }}
                  handR={{ x: REST_R.x + 28, y: REST_R.y - 32 - Math.sin(frame * 0.22) * 8 }}
                />
                {/* Kitchen wooden prep table */}
                <TexOver
                  layers={["wood", "slab"]}
                  shape={
                    <rect
                      x={140}
                      y={955}
                      width={800}
                      height={42}
                      rx={8}
                      fill={t.woodWarm}
                      stroke={t.outline}
                      strokeWidth={5}
                    />
                  }
                />
                <TexOver
                  layers={["woodV", "under"]}
                  shape={
                    <rect
                      x={168}
                      y={997}
                      width={744}
                      height={270}
                      fill={t.woodDark}
                      stroke={t.outline}
                      strokeWidth={4}
                    />
                  }
                />
                {/* Steaming rice pot on left side of table */}
                <SteamingRicePot t={t} x={275} y={892} frame={frame} scale={0.96} />
                {/* 5 special double-red nasi bungkus lined up neatly */}
                {[0, 1, 2, 3, 4].map((i) => {
                  const s = pop(frame, fiveBase + i * 5);
                  const px = 465 + i * 96;
                  const py = i % 2 === 0 ? 934 : 922;
                  return (
                    <g key={i} transform={`translate(${px} ${py}) scale(${0.72 * Math.max(0.01, s)})`}>
                      <NasiBungkus t={t} x={0} y={0} variant="double-red" />
                    </g>
                  );
                })}
                {/* Crisp world badge '5' */}
                <Chip
                  t={marniT}
                  x={665}
                  y={792}
                  lines={["5 BUNGKUS"]}
                  pop={fiveBadgePop}
                  size={24}
                  fill={t.panel}
                  color={t.accent}
                />
                <Motes x={180} y={560} w={680} h={390} count={20} color={t.steamGlow} size={4} seed={21} opacity={0.5} />
              </g>
            ) : (
              <g>
                {/* Bu Marni behind front counter sliding double-red packet */}
                <Figure
                  t={marniT}
                  kind="wife"
                  x={260}
                  y={1210}
                  scale={0.76}
                  tilt={6}
                  look={0.4}
                  lean={slideProg * 4}
                  pin={<MarniApron t={t} />}
                  handL={{ x: REST_L.x + 12, y: REST_L.y - 26 }}
                  handR={{ x: REST_R.x + 58 + slideProg * 72, y: REST_R.y - 24 }}
                />

                {/* Young migrant worker/student counting small coins in palm */}
                <Figure
                  t={migrantT}
                  kind="mas"
                  x={495}
                  y={1225}
                  scale={0.76}
                  flip
                  tilt={-10 + slideProg * 7}
                  look={-0.3}
                  pin={<MigrantBackpackPin t={t} />}
                  handL={{ x: REST_L.x + 32, y: REST_L.y - 36 }}
                  handR={{ x: REST_R.x + 34, y: REST_R.y - 36 }}
                  holdL={<CoinsCluster t={t} x={-6} y={-20} scale={0.75} />}
                />

                {/* Neighboring stall vendor glancing over puzzled on right */}
                <Figure
                  t={neighborT}
                  kind="mas"
                  x={835}
                  y={1220}
                  scale={0.72}
                  flip
                  tilt={-6 * puzzledPop}
                  look={-0.55}
                  handL={{ x: REST_L.x + 18, y: REST_L.y - 20 }}
                  handR={{ x: REST_R.x - 16, y: REST_R.y - 45 }}
                />
                <Mark t={neighborT} x={815} y={765} pop={puzzledPop} text="?" fill={t.priceNote} />

                {/* Front wooden warung counter & open thin cash drawer */}
                <TexOver
                  layers={["wood", "slab"]}
                  shape={
                    <rect
                      x={120}
                      y={965}
                      width={590}
                      height={42}
                      rx={8}
                      fill={t.woodWarm}
                      stroke={t.outline}
                      strokeWidth={5}
                    />
                  }
                />
                <TexOver
                  layers={["woodV", "under"]}
                  shape={
                    <rect
                      x={145}
                      y={1007}
                      width={540}
                      height={265}
                      fill={mixHex(t.woodWarm, t.woodDark, 0.3)}
                      stroke={t.outline}
                      strokeWidth={5}
                    />
                  }
                />

                {/* Sliding double-red nasi bungkus moving from Bu Marni to migrant */}
                <NasiBungkus
                  t={t}
                  x={315 + slideProg * 112}
                  y={940}
                  scale={0.86}
                  variant="double-red"
                />

                {/* Open thin cash drawer on right side of counter */}
                <g transform="translate(615 1068)">
                  <TexOver
                    layers={["wood", "slab"]}
                    shape={
                      <rect
                        x={-84}
                        y={-32}
                        width={168}
                        height={68}
                        rx={8}
                        fill={t.woodDark}
                        stroke={t.outline}
                        strokeWidth={4}
                      />
                    }
                  />
                  <rect x={-70} y={-20} width={140} height={42} rx={4} fill={t.panel} opacity={0.55} />
                  <CoinsCluster t={t} x={-10} y={2} scale={0.78} />
                </g>

                {/* Short warm spoken bubble: "Ambil ini, Nak." */}
                <g opacity={speechFade}>
                  <Chip
                    t={marniT}
                    x={315}
                    y={728}
                    lines={["Ambil ini, Nak."]}
                    pop={speechPop}
                    size={26}
                    fill={t.text}
                    color={t.panel}
                  />
                </g>
              </g>
            )}
          </DepthPlane>

          {/* Plane 5: Foreground kitchen edge / counter cloth / floor tiles filling lower third (k = 0.62) */}
          <DepthPlane k={0.62} blur={1.6}>
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-180} y={1460} width={1440} height={520} fill={t.alleyPaving} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={-80}
                  y={1535}
                  width={520}
                  height={280}
                  rx={14}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Folded kitchen cloth (fabric) */}
            <TexOver
              layers={["fabric", "slab"]}
              shape={
                <path
                  d="M210 1555 L395 1545 L410 1655 L220 1665 Z"
                  fill={t.marniApron}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            <Sway x={930} y={1620} amp={2} period={90} seed={7}>
              <Foliage cx={930} cy={1565} r={82} fill={t.foliageGreen} />
            </Sway>
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
