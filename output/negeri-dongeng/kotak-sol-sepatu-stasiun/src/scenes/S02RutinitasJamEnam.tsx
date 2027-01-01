import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CobblerApron, CobblerBox, CoinBox, SpareTinCan, StationClock, TornShoe } from "../art/CobblerProps";
import { Figure, pose, REST_L, REST_R } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S02_Rutinitas_JamEnam";
const SCENE = spec.scenes[1];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S02RutinitasJamEnam: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const mamanTheme = makeFigureTheme(t, { shirt: t.mamanShirt, trousers: t.darkTrousers });
  const applicantTheme = makeFigureTheme(t, { shirt: t.applicantShirt, trousers: t.darkTrousers });

  const fDuduk = CLOCK.word("Duduk");
  const fMenjahit = CLOCK.word("menjahit");
  const fMenolak = CLOCK.word("menolak");
  const fJarinya = CLOCK.word("Jarinya");

  const isWorkPhase = frame >= fMenjahit - 4;
  const stitchAmt = ramp(frame, fMenjahit, 48);
  const refuseAmt = ramp(frame, fMenolak - 6, 22);
  const coinFocus = ramp(frame, fJarinya - 10, 26);

  // Stitching wrist rhythm
  const stitchBob = isWorkPhase && frame < fJarinya ? Math.sin(frame * 0.45) * 16 : 0;

  const mamanHandR = pose(
    frame,
    [
      [0, { x: 96, y: -335 }],
      [fDuduk, { x: 136, y: -385 }],
      [fMenjahit, { x: 108, y: -325 }],
      [fMenolak, { x: 146, y: -405 }],
      [fJarinya, { x: 86, y: -330 }],
    ],
    14
  );
  const mamanHandL = pose(
    frame,
    [
      [0, REST_L],
      [fDuduk, { x: -75, y: -340 }],
      [fMenjahit, { x: -64, y: -315 }],
      [fJarinya, { x: -72, y: -335 }],
    ],
    14
  );

  // Applicant offers banknote, then lowers hand gently when Pak Maman refuses
  const applicantHandL = pose(
    frame,
    [
      [0, { x: -82, y: -310 }],
      [fMenolak - 14, { x: -124, y: -368 }],
      [fMenolak + 18, { x: -84, y: -305 }],
    ],
    14
  );

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1 (k=40): Bright morning sky beyond blue tarp opening */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s02-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.sky} />
              <stop offset="62%" stopColor={t.horizon} />
              <stop offset="100%" stopColor={mixHex(t.horizon, t.text, 0.25)} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s02-sky)" />
        </DepthPlane>

        {/* Plane 2 (k=4.5): Station facade with 06.00 wall clock & morning trees */}
        <DepthPlane k={4.5}>
          <TexOver
            layers={["stucco", "slab"]}
            shape={<rect x={-320} y={500} width={1740} height={580} fill={t.stationWall} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={-320} y={480} width={1740} height={42} fill={t.stationRoof} stroke={t.outline} strokeWidth={4} />
          <Sway x={110} y={840} amp={2.2} period={110} seed={2}>
            <Foliage cx={110} cy={740} r={115} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={980} y={840} amp={2.0} period={115} seed={5}>
            <Foliage cx={980} cy={735} r={118} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=1.3): Wooden tarp frame, plastered fence & draped blue tarp */}
        <DepthPlane k={1.3}>
          {/* Low fence behind sidewalk */}
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-300} y={910} width={1700} height={220} fill={mixHex(t.stationWall, t.panel, 0.1)} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Wooden posts supporting tarp */}
          <TexOver
            layers={["woodV"]}
            shape={<rect x={140} y={420} width={24} height={740} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={920} y={420} width={24} height={740} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Overhead draped blue tarp */}
          <TexOver
            layers={["fabric", "under"]}
            shape={
              <path
                d={`M -60 445 Q 540 ${415 + Math.sin(frame * 0.08) * 6} 1160 445 L 1160 545 Q 540 ${512 + Math.sin(frame * 0.08) * 8} -60 545 Z`}
                fill={t.tarpBlue}
                stroke={t.outline}
                strokeWidth={4.5}
              />
            }
          />
          {/* Razor-sharp station clock mounted cleanly on focal-near wall plane */}
          <StationClock x={500} y={622} t={t} secondAngle={frame * 6} scale={0.96} />
          {/* Sidewalk surface */}
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-320} y={1080} width={1760} height={540} fill={t.sidewalkTile} stroke={t.outline} strokeWidth={4} />}
          />
        </DepthPlane>

        {/* Plane 4 (k=1.0): Pak Maman, job applicant, cobbler box, torn shoe & thin coin box */}
        <DepthPlane k={1.0}>
          {/* Pak Maman low wooden stool */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={252} y={1010} width={120} height={28} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={268} y={1038} width={14} height={82} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
          <rect x={342} y={1038} width={14} height={82} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />

          {/* Pak Maman */}
          <Figure
            kind="mas"
            x={312}
            y={1140}
            scale={0.78}
            t={mamanTheme}
            sit={0.82}
            look={0.45}
            lean={5}
            handL={mamanHandL}
            handR={{ x: mamanHandR.x, y: mamanHandR.y + stitchBob }}
          />
          <CobblerApron x={312} y={1140} scale={0.78} t={t} sit={0.82} lean={5} />

          {/* Clean white bandage wrap on Pak Maman's working hand (zero blood) */}
          <g transform={`translate(${312 + mamanHandR.x * 0.78} ${1140 + (mamanHandR.y + stitchBob) * 0.78})`}>
            <rect x={-10} y={-6} width={20} height={10} rx={3} fill={t.bandage} stroke={t.outline} strokeWidth={2} />
          </g>

          {/* Job applicant on right stool with brown application folder */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={498} y={1020} width={96} height={24} rx={5} fill={t.woodBox} stroke={t.outline} strokeWidth={3.5} />}
          />
          <Figure
            kind="mas"
            x={546}
            y={1140}
            scale={0.76}
            t={applicantTheme}
            sit={isWorkPhase ? 0.8 : 0.35}
            look={-0.5}
            handL={applicantHandL}
            handR={REST_R}
          />
          {/* Brown folder resting on applicant's lap */}
          <rect
            x={516}
            y={isWorkPhase ? 950 : 910}
            width={62}
            height={44}
            rx={5}
            fill={t.brownFolder}
            stroke={t.outline}
            strokeWidth={3.5}
          />
          {/* Banknote politely offered then pulled back */}
          {frame >= fMenolak - 24 && frame <= fJarinya + 12 ? (
            <g
              transform={`translate(${interpolate(refuseAmt, [0, 1], [446, 488])} ${858 + refuseAmt * 18}) rotate(${-12 + refuseAmt * 20})`}
              opacity={1 - Math.max(0, (frame - fJarinya) / 14)}
            >
              <rect x={-26} y={-13} width={52} height={26} rx={4} fill={t.banknote} stroke={t.outline} strokeWidth={3} />
              <circle cx={0} cy={0} r={6} fill={t.priceBoard} opacity={0.8} />
            </g>
          ) : null}

          {/* Cobbler box, spare tin can, torn->stitched shoe in center */}
          <CobblerBox x={432} y={1075} t={t} open scale={0.88} />
          <SpareTinCan x={432} y={992} t={t} glow={0.3} scale={0.82} />
          <TornShoe
            x={420}
            y={945}
            t={t}
            tearProgress={1 - stitchAmt}
            stitchProgress={stitchAmt}
            scale={0.95}
          />

          {/* Right side focal for truck move: bandaged hand detail medallion + thin coin box */}
          <CoinBox x={720} y={1065} t={t} scale={1.18} />
          {/* Clean close-up badge showing bandaged fingers + thin coin box focus during truck */}
          {coinFocus > 0.05 ? (
            <g transform="translate(715 845)" opacity={coinFocus}>
              <rect x={-96} y={-68} width={192} height={136} rx={20} fill={t.panel} stroke={t.outline} strokeWidth={4} />
              {/* Stylized hand silhouette with 2 neat white bandages (no blood) */}
              <path
                d="M -42 36 L -42 -8 C -42 -22 -26 -22 -26 -8 L -26 4 L -18 -26 C -18 -40 -2 -40 -2 -26 L -2 4 L 6 -22 C 6 -36 22 -36 22 -22 L 22 6 L 30 -8 C 30 -20 44 -20 44 -8 L 44 36 Z"
                fill={t.skin}
                stroke={t.outline}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <rect x={-21} y={-22} width={22} height={12} rx={3} fill={t.bandage} stroke={t.outline} strokeWidth={2.5} />
              <rect x={3} y={-16} width={22} height={12} rx={3} fill={t.bandage} stroke={t.outline} strokeWidth={2.5} />
            </g>
          ) : null}

          <Motes x={80} y={320} w={920} h={820} count={14} color={t.lampGlow} seed={22} />
        </DepthPlane>

        {/* Plane 5 (k=0.60): Foreground sidewalk mat & nylon thread spool filling lower third */}
        <DepthPlane k={0.60} blur={2.2}>
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-420} y={1205} width={1960} height={640} fill={t.curbStone} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["fabric"]}
            shape={<rect x={40} y={1225} width={1000} height={240} rx={18} fill={mixHex(t.woodDark, t.sidewalkTile, 0.45)} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Foreground spool of nylon thread at left margin */}
          <g transform="translate(115 1235)">
            <rect x={-26} y={-26} width={52} height={52} rx={8} fill={t.nylonThread} stroke={t.outline} strokeWidth={4} />
            <rect x={-32} y={-34} width={64} height={12} rx={4} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
            <rect x={-32} y={22} width={64} height={12} rx={4} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
          </g>
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
