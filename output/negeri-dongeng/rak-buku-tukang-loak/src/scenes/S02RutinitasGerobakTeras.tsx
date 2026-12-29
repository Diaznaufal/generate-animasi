import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, Glow, Rays, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L, pose } from "../art/Kit";
import {
  BookProp,
  DarmanHeadTop,
  FarKampungRoofs,
  ForegroundPorch,
  HangingScale,
  KampungSky,
  PorchBookShelf,
  WallClock1700,
  WoodenHandcart,
} from "../art/Props";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S02_Rutinitas_GerobakTeras";
const sceneSpec = spec.scenes[1];
const keys = sceneKeys(SCENE_ID) as DepthKey[];
const clock = sceneClock(SCENE_ID);

export const S02RutinitasGerobakTeras: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = sceneSpec.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(keys, frame, { drift: sceneSpec.drift, impacts: sceneSpec.impacts });

  const anakF = clock.word("Anak");
  const bacaF = clock.word("Baca");
  const tetanggaF = clock.word("tetangga");

  const isKidsBeat = frame >= anakF - 6;

  // Wiping motion in part 1 (17:00 sorting & wiping book cover)
  const wipeOffset = Math.sin(frame * 0.42) * 28;
  const wipeHandR = { x: 46 + wipeOffset, y: -332 + Math.cos(frame * 0.42) * 10 };

  // Handover gesture in part 2 ("Baca sini, Nak.")
  const offerHandR = pose(
    frame,
    [
      [Math.max(0, anakF - 8), { x: 40, y: -310 }],
      [Math.max(10, bacaF - 4), { x: 118, y: -272 }],
      [Math.max(24, bacaF + 26), { x: 88, y: -288 }],
    ],
    14
  );

  // Passing neighbor walks by outside porch shaking head
  const neighborX = interpolate(frame, [Math.max(20, tetanggaF - 34), Math.max(80, tetanggaF + 56)], [980, 690], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const neighborHeadShake = Math.sin(frame * 0.45) * 9;
  const scaleSway = Math.sin(frame / 17) * 3.2;

  const lighting = sceneSpec.lighting as SceneLighting;

  return (
    <CineScene keys={[]} lighting={{ mood: lighting.mood, beats: lighting.beats }}>
      <DepthStage keys={keys} anchor={sceneSpec.anchor} cam={cam} dof={1.1}>
        {/* Plane 1: Outside afternoon sky (k=40) */}
        <DepthPlane k={40}>
          <KampungSky t={t} frame={frame} sunX={220} sunY={470} />
        </DepthPlane>

        {/* Plane 2: Outside kampung alley & passing neighbor (k=3.5) */}
        <DepthPlane k={3.5}>
          <g>
            <FarKampungRoofs t={t} y={910} />
            <TexOver
              shape={<rect x={-160} y={885} width={1400} height={350} fill={mixHex(t.alleyWall, t.ground, 0.25)} stroke={t.outline} strokeWidth={3.5} />}
              layers={["stucco"]}
              seed={201}
            />
            {isKidsBeat ? (
              <Figure
                t={figureTheme(t, "neighbor")}
                kind="mas"
                x={neighborX}
                y={1210}
                scale={0.56}
                flip
                walk={frame * 0.25}
                tilt={neighborHeadShake}
                look={-0.6}
                handL={REST_L}
                handR={{ x: 54, y: -300 }}
              />
            ) : null}
          </g>
        </DepthPlane>

        {/* Plane 3: Porch back wall, 17.00 wall clock, bookshelf, hanging light scale (k=1.25) */}
        <DepthPlane k={1.25}>
          <g>
            {/* Porch back plaster wall with open right side facing the alley */}
            <TexOver
              shape={<rect x={-120} y={460} width={780} height={860} fill={t.alleyWall} stroke={t.outline} strokeWidth={4.5} />}
              layers={["plaster", "slab"]}
              seed={204}
            />
            {/* Wooden wainscot lower wall */}
            <TexOver
              shape={<rect x={-120} y={980} width={780} height={340} fill={t.woodWarm} stroke={t.outline} strokeWidth={4} />}
              layers={["woodV"]}
              seed={205}
            />
            {/* Porch roof beam & side post */}
            <TexOver
              shape={<rect x={-140} y={420} width={1360} height={74} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />}
              layers={["wood", "under"]}
              seed={206}
            />
            <TexOver
              shape={<rect x={634} y={490} width={34} height={830} fill={t.woodWarm} stroke={t.outline} strokeWidth={4.5} />}
              layers={["woodV"]}
              seed={207}
            />
            {/* Wooden terrace floor */}
            <TexOver
              shape={<rect x={-240} y={1185} width={1560} height={960} fill={mixHex(t.ground, t.alleyWall, 0.35)} stroke={t.outline} strokeWidth={4.5} />}
              layers={["patches", "stone"]}
              seed={208}
            />

            {/* Wall clock 17.00 (untextured for crystal clarity) */}
            <WallClock1700 t={t} x={472} y={622} frame={frame} scale={0.96} />

            {/* Porch wooden bookshelf */}
            <PorchBookShelf t={t} x={240} y={1190} w={236} h={286} variant="full" />

            {/* Pak Darman's hanging scale on right side (lighter load!) */}
            <HangingScale t={t} x={795} y={494} sway={scaleSway} load="light" scale={1.06} />

            {/* Motivated lights & rays */}
            {(lighting.lights ?? []).map((l, i) => (
              <Glow key={i} light={l} frame={frame} index={i} />
            ))}
            {(lighting.rays ?? []).map((r, i) => (
              <Rays key={i} ray={r} frame={frame} index={i} />
            ))}
          </g>
        </DepthPlane>

        {/* Plane 4: Actors — Part 1 wiping books by handcart; Part 2 kids reading on woven mat (k=1.0) */}
        <DepthPlane k={1.0}>
          <g>
            {!isKidsBeat ? (
              <g>
                <WoodenHandcart t={t} x={680} y={1240} scale={0.78} loaded />
                <Figure
                  t={figureTheme(t, "darman")}
                  kind="mas"
                  x={452}
                  y={1245}
                  scale={0.78}
                  lean={3}
                  tilt={6}
                  look={0.35}
                  handL={{ x: 18, y: -332 }}
                  handR={wipeHandR}
                  pin={<DarmanHeadTop t={t} kind="cap" tilt={6} look={0.35} />}
                  holdL={<BookProp t={t} x={10} y={-8} w={56} h={70} color={t.bookTeal} rotate={-8} />}
                  holdR={
                    <rect
                      x={-20}
                      y={-14}
                      width={40}
                      height={28}
                      rx={8}
                      fill={t.clothRag}
                      stroke={t.outline}
                      strokeWidth={3.5}
                    />
                  }
                />
                <Motes x={410} y={760} w={210} h={240} count={18} color={t.accent} size={4.5} seed={21} opacity={0.68} />
              </g>
            ) : (
              <g>
                {/* Woven mat on porch tiles */}
                <TexOver
                  shape={<path d="M180 1165 L615 1165 L665 1270 L130 1270 Z" fill={t.matWoven} stroke={t.outline} strokeWidth={4} />}
                  layers={["fabric"]}
                  seed={212}
                />
                {/* Pak Darman offering a book warmly */}
                <Figure
                  t={figureTheme(t, "darman")}
                  kind="mas"
                  x={292}
                  y={1232}
                  scale={0.75}
                  lean={6}
                  tilt={8}
                  look={0.5}
                  handL={REST_L}
                  handR={offerHandR}
                  pin={<DarmanHeadTop t={t} kind="cap" tilt={8} look={0.5} />}
                  holdR={<BookProp t={t} x={12} y={-14} w={48} h={60} color={t.bookYellow} rotate={-10} />}
                />
                {/* Two kampung kids sitting cross-legged reading */}
                <Figure
                  t={figureTheme(t, "kidA")}
                  kind="mas"
                  x={448}
                  y={1242}
                  scale={0.54}
                  flip
                  sit={0.92}
                  tilt={-6}
                  handL={{ x: 56, y: -275 }}
                  handR={{ x: 76, y: -270 }}
                  holdR={<BookProp t={t} x={10} y={-18} w={50} h={60} color={t.bookRed} rotate={12} />}
                />
                <Figure
                  t={figureTheme(t, "kidB")}
                  kind="wife"
                  x={558}
                  y={1248}
                  scale={0.52}
                  flip
                  sit={0.92}
                  tilt={-4}
                  handL={{ x: 52, y: -270 }}
                  handR={{ x: 74, y: -268 }}
                  holdR={<BookProp t={t} x={8} y={-18} w={48} h={58} color={t.bookBlue} rotate={10} />}
                />
                {/* Low weight tag beside the light scale */}
                <g transform="translate(808 1030)">
                  <rect x={-62} y={-24} width={124} height={46} rx={14} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
                  <text x={0} y={8} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={22} fill={t.accent}>
                    - KG
                  </text>
                </g>
                <Motes x={200} y={640} w={520} h={420} count={16} color={t.accent} size={3.5} seed={22} opacity={0.45} />
              </g>
            )}
          </g>
        </DepthPlane>

        {/* Plane 5: Foreground terrace tiles & foliage (k=0.62) */}
        <DepthPlane k={0.62} blur={1.8}>
          <ForegroundPorch t={t} frame={frame} matSpread={isKidsBeat} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
