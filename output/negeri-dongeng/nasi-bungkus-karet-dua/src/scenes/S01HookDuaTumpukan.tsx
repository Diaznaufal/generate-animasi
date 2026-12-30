import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { Figure, Chip, REST_L, REST_R } from "../art/Kit";
import {
  FarKampungRoofs,
  HangingBulb,
  KampungSky,
  MarniApron,
  NasiBungkus,
  NasiBungkusStack,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S01_Hook_DuaTumpukan";
const sceneSpec = spec.scenes[0];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const anchor = sceneSpec.anchor;

export const S01HookDuaTumpukan: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const clock = sceneClock(SCENE_ID);

  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const redReveal = ramp(frame, clock.word("dua", 1) - 6, 16);
  const eggPop = pop(frame, clock.word("telur", 1) - 4);
  const labelYellow = pop(frame, clock.word("kuning", 1) - 4);
  const labelRed = pop(frame, clock.word("merah", 1) - 4);
  const handReach = ramp(frame, clock.word("merah", 1) - 10, 20);

  const marniT = figureTheme(t, "marni");

  return (
    <AbsoluteFill>
      <CineScene keys={[]} lighting={sceneSpec.lighting as unknown as SceneLighting}>
        <DepthStage keys={keys} anchor={anchor} cam={cam} dof={1.1}>
          {/* Plane 1: Dawn sky (k = 40) */}
          <DepthPlane k={40}>
            <KampungSky t={t} frame={frame} sunX={850} sunY={370} />
          </DepthPlane>

          {/* Plane 2: Distant kampung rooftops (k = 5.5) */}
          <DepthPlane k={5.5}>
            <FarKampungRoofs t={t} y={770} />
          </DepthPlane>

          {/* Plane 3: Mid alley neighboring stalls & plastered walls (k = 2.2) */}
          <DepthPlane k={2.2}>
            <TexOver
              layers={["stucco", "slab"]}
              shape={
                <rect
                  x={-160}
                  y={520}
                  width={390}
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
                  y={540}
                  width={360}
                  height={900}
                  fill={mixHex(t.alleyWall, t.horizon, 0.2)}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Alley ground receding */}
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-200} y={1150} width={1500} height={600} fill={t.alleyPaving} />}
            />
          </DepthPlane>

          {/* Plane 4: Bu Marni's wooden warung facade, open window, roof eaves & curtain (k = 1.25) */}
          <DepthPlane k={1.25}>
            {/* Roof eaves */}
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
            {/* Back wall with real open cutout window showing dawn sky & alley through */}
            <TexOver
              layers={["plaster", "slab"]}
              shape={
                <path
                  d="M120 550 L960 550 L960 1270 L120 1270 Z M168 600 L168 820 L378 820 L378 600 Z"
                  fillRule="evenodd"
                  fill={mixHex(t.alleyWall, t.woodWarm, 0.16)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            {/* Wooden window frame & bars */}
            <line x1={273} y1={600} x2={273} y2={820} stroke={t.woodDark} strokeWidth={8} />
            <line x1={168} y1={710} x2={378} y2={710} stroke={t.woodDark} strokeWidth={8} />
            {/* Wooden side planks */}
            <TexOver
              layers={["woodV", "slab"]}
              shape={
                <rect
                  x={120}
                  y={550}
                  width={42}
                  height={720}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            <TexOver
              layers={["woodV", "slab"]}
              shape={
                <rect
                  x={918}
                  y={550}
                  width={42}
                  height={720}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Swaying cloth door curtain on right */}
            <Sway x={860} y={555} amp={2.6} period={95} seed={2}>
              <TexOver
                layers={["fabric", "slab"]}
                shape={
                  <path
                    d="M790 555 L916 555 L904 820 Q852 805 796 824 Z"
                    fill={t.marniApron}
                    stroke={t.outline}
                    strokeWidth={4}
                  />
                }
              />
            </Sway>
            {/* Hanging warung bulb */}
            <HangingBulb t={t} x={735} y={585} cordH={60} />
          </DepthPlane>

          {/* Plane 5: Actors & main counter with yellow vs double-red nasi bungkus piles (k = 1.0) */}
          <DepthPlane k={1.0}>
            {/* Bu Marni standing behind the wooden counter */}
            <Figure
              t={marniT}
              kind="wife"
              x={575}
              y={1210}
              scale={0.78}
              tilt={-4 + handReach * 9}
              look={-0.25 + handReach * 0.55}
              lean={handReach * 3}
              pin={<MarniApron t={t} />}
              handL={{ x: REST_L.x - 10, y: REST_L.y - 24 }}
              handR={{
                x: REST_R.x + handReach * 64,
                y: REST_R.y - 16 - Math.sin(handReach * Math.PI) * 28,
              }}
            />

            {/* Main wooden warung counter */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={155}
                  y={965}
                  width={770}
                  height={44}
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
                  x={180}
                  y={1009}
                  width={720}
                  height={265}
                  fill={mixHex(t.woodWarm, t.woodDark, 0.28)}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />

            {/* LEFT PILE: regular nasi bungkus with single yellow rubber band */}
            <NasiBungkusStack t={t} x={355} y={942} variant="yellow" count={4} scale={0.94} />

            {/* RIGHT PILE: special nasi bungkus with DOUBLE RED rubber bands + open egg peek */}
            <NasiBungkusStack
              t={t}
              x={705}
              y={942}
              variant="double-red"
              count={4}
              topOpen={redReveal > 0.35}
              scale={0.98}
            />

            {/* Highlighted single double-red nasi bungkus lifted slightly when "telur" hits */}
            <g transform={`translate(715 ${836 - eggPop * 18}) scale(${0.86 + eggPop * 0.14})`}>
              <NasiBungkus t={t} x={0} y={0} variant="double-red" openPeek={eggPop > 0.25} />
            </g>

            {/* Clean untextured world chips comparing the two piles (clear of caption band y≈1344) */}
            <Chip
              t={marniT}
              x={355}
              y={760}
              lines={["KARET KUNING"]}
              pop={labelYellow}
              size={24}
              fill={t.panel}
              color={t.rubberYellow}
            />
            <Chip
              t={marniT}
              x={705}
              y={725}
              lines={["2 KARET MERAH", "+ TELUR"]}
              pop={labelRed}
              size={24}
              fill={t.panel}
              color={t.accent}
            />

            {/* Gentle dawn motes */}
            <Motes x={160} y={540} w={760} h={420} count={18} color={t.steamGlow} size={4} seed={11} opacity={0.55} />
          </DepthPlane>

          {/* Plane 6: Foreground alley curb, wooden bench, foliage filling lower third (k = 0.64) */}
          <DepthPlane k={0.64} blur={1.6}>
            <TexOver
              layers={["stone", "patches"]}
              shape={<rect x={-180} y={1450} width={1440} height={520} fill={t.alleyPaving} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Front wooden warung bench (lower third, outside caption band y=1344) */}
            <TexOver
              layers={["wood", "slab"]}
              shape={
                <rect
                  x={120}
                  y={1425}
                  width={560}
                  height={44}
                  rx={10}
                  fill={t.woodWarm}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <TexOver
              layers={["woodV"]}
              shape={
                <rect
                  x={175}
                  y={1469}
                  width={34}
                  height={165}
                  fill={t.woodDark}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            <TexOver
              layers={["woodV"]}
              shape={
                <rect
                  x={590}
                  y={1469}
                  width={34}
                  height={165}
                  fill={t.woodDark}
                  stroke={t.outline}
                  strokeWidth={4}
                />
              }
            />
            {/* Potted foliage & grass tuft on right corner */}
            <TexOver
              layers={["stucco"]}
              shape={
                <path
                  d="M840 1525 L980 1525 L960 1685 L860 1685 Z"
                  fill={t.structure}
                  stroke={t.outline}
                  strokeWidth={5}
                />
              }
            />
            <Sway x={910} y={1515} amp={2.2} period={85} seed={5}>
              <Foliage cx={910} cy={1455} r={86} fill={t.foliageGreen} />
            </Sway>
            <GrassTuft x={72} y={1750} fill={t.foliageGreen} />
            <GrassTuft x={1010} y={1775} fill={t.foliageGreen} />
          </DepthPlane>
        </DepthStage>
      </CineScene>
    </AbsoluteFill>
  );
};
