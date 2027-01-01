import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CobblerApron, CobblerBox, KioskKey, PriceBoard, SpareTinCan, TornShoe } from "../art/CobblerProps";
import { Figure, pose, REST_L } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S01_Hook_DuaLapak";
const SCENE = spec.scenes[0];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S01HookDuaLapak: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const mamanTheme = makeFigureTheme(t, { shirt: t.mamanShirt, trousers: t.darkTrousers });
  const cobblerOneTheme = makeFigureTheme(t, { shirt: t.cobblerOther, trousers: t.darkTrousers });
  const customerTheme = makeFigureTheme(t, { shirt: t.customerMuted, trousers: t.darkTrousers });

  const fSatu = CLOCK.word("satu");
  const fKios = CLOCK.word("kios");

  // Pak Maman lifts and checks his single small tin can of spare laces & glue, then gestures warmly
  const mamanHandR = pose(
    frame,
    [
      [0, { x: 95, y: -330 }],
      [fSatu, { x: 112, y: -420 }],
      [fKios, { x: 120, y: -365 }],
    ],
    18
  );
  const mamanHandL = pose(
    frame,
    [
      [0, REST_L],
      [fSatu, { x: -78, y: -350 }],
      [fKios, { x: -90, y: -310 }],
    ],
    18
  );

  // Stall 1 cobbler calmly points to price board while serving a morning customer
  const cobblerOneHandR = { x: 108, y: -395 + Math.sin(frame * 0.12) * 14 };
  const trainX = -600 + ((frame * 5.2) % 2400);
  const tinGlow = 0.25 + 0.75 * ramp(frame, fSatu - 12, 24);
  const keyPreview = ramp(frame, fKios - 8, 22);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.1}>
        {/* Plane 1 (k=40): Crisp morning sky */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s01-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.sky} />
              <stop offset="58%" stopColor={mixHex(t.sky, t.horizon, 0.55)} />
              <stop offset="100%" stopColor={t.horizon} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s01-sky)" />
          <g opacity={0.35}>
            <ellipse cx={180 + (frame * 0.35) % 600} cy={350} rx={240} ry={48} fill={t.text} />
            <ellipse cx={840 + (frame * 0.25) % 520} cy={430} rx={200} ry={38} fill={t.text} />
          </g>
        </DepthPlane>

        {/* Plane 2 (k=5.0): Far station gate canopy, commuter train silhouette & edge trees */}
        <DepthPlane k={5.0}>
          <TexOver
            layers={["stucco", "slab"]}
            shape={<rect x={-360} y={530} width={1820} height={265} fill={t.stationRoof} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Passing distant commuter train */}
          <g transform={`translate(${trainX} 695)`} opacity={0.82}>
            <rect x={0} y={0} width={540} height={74} rx={14} fill={t.text} stroke={t.outline} strokeWidth={3.5} />
            <rect x={0} y={48} width={540} height={14} fill={t.accent2} />
            {[28, 108, 188, 268, 348, 428].map((wx) => (
              <rect key={wx} x={wx} y={14} width={56} height={26} rx={5} fill={t.panel} opacity={0.7} />
            ))}
          </g>
          {/* Station roof fascia & clean sign */}
          <rect x={-360} y={505} width={1820} height={38} fill={mixHex(t.stationRoof, t.text, 0.16)} stroke={t.outline} strokeWidth={4} />
          <rect x={390} y={554} width={300} height={54} rx={12} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
          <text x={540} y={590} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={27} fill={t.accent}>
            STASIUN PAGI
          </text>
          {/* Trees framing station entrance */}
          <Sway x={-60} y={810} amp={2.2} period={110} seed={1}>
            <Foliage cx={-60} cy={715} r={118} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={1130} y={810} amp={2.4} period={120} seed={4}>
            <Foliage cx={1130} cy={710} r={122} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=2.0): Plastered station gate wall & sidewalk pillars */}
        <DepthPlane k={2.0}>
          <TexOver
            layers={["plaster", "slab"]}
            shape={<rect x={-300} y={660} width={1700} height={470} fill={t.stationWall} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Station entrance arch opening showing far depth */}
          <rect x={445} y={705} width={190} height={325} rx={16} fill={t.panel} opacity={0.18} />
          {[-120, 180, 540, 880, 1180].map((px) => (
            <TexOver
              key={px}
              layers={["stucco"]}
              shape={<rect x={px - 22} y={640} width={44} height={490} fill={mixHex(t.stationWall, t.panel, 0.14)} stroke={t.outline} strokeWidth={3.5} />}
            />
          ))}
        </DepthPlane>

        {/* Plane 4 (k=1.25): Stall 1 (price board left) vs Stall 2 (Pak Maman blue tarp right) */}
        <DepthPlane k={1.25}>
          {/* Sidewalk base */}
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-360} y={1030} width={1820} height={540} fill={t.sidewalkTile} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Left: Stall 1 with clean awning & TARIF board */}
          <TexOver
            layers={["woodV"]}
            shape={<rect x={70} y={770} width={16} height={310} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={430} y={770} width={16} height={310} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
          />
          <TexOver
            layers={["fabric", "under"]}
            shape={<path d="M 48 784 L 466 784 L 448 726 L 68 726 Z" fill={t.stationRoof} stroke={t.outline} strokeWidth={4} />}
          />
          <PriceBoard x={190} y={975} t={t} scale={0.95} />
          <TexOver
            layers={["wood"]}
            shape={<rect x={275} y={1008} width={132} height={64} rx={8} fill={t.woodBox} stroke={t.outline} strokeWidth={4} />}
          />

          {/* Right: Pak Maman's blue tarp stall */}
          <TexOver
            layers={["woodV"]}
            shape={<rect x={582} y={755} width={16} height={325} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={990} y={755} width={16} height={325} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
          />
          <TexOver
            layers={["fabric", "under"]}
            shape={<path d="M 556 776 Q 785 748 1026 776 L 1004 714 Q 785 696 576 714 Z" fill={t.tarpBlue} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Small warm work mat under Pak Maman's stall */}
          <TexOver
            layers={["fabric"]}
            shape={<rect x={605} y={1064} width={375} height={42} rx={10} fill={t.woodDark} opacity={0.45} stroke={t.outline} strokeWidth={3} />}
          />
          {/* Low wooden bench + cobbler box + single spare tin can */}
          <CobblerBox x={868} y={1030} t={t} open scale={0.92} />
          <SpareTinCan x={782} y={1048} t={t} glow={tinGlow} scale={1.06} />
          <TornShoe x={655} y={1066} t={t} tearProgress={0.8} scale={0.78} />
        </DepthPlane>

        {/* Plane 5 (k=1.0): Actors on the sidewalk */}
        <DepthPlane k={1.0}>
          {/* Stall 1 cobbler & customer (neutral everyday business) */}
          <Figure
            kind="mas"
            x={318}
            y={1125}
            scale={0.62}
            t={cobblerOneTheme}
            sit={0.65}
            look={-0.3}
            handR={cobblerOneHandR}
            handL={REST_L}
          />
          <Figure
            kind="mas"
            x={468}
            y={1125}
            scale={0.60}
            t={customerTheme}
            look={-0.6}
            handL={REST_L}
            handR={REST_R_SIMPLE}
          />

          {/* Pak Maman at Stall 2 */}
          <Figure
            kind="mas"
            x={710}
            y={1135}
            scale={0.66}
            t={mamanTheme}
            sit={0.72}
            look={0.25}
            lean={2}
            handL={mamanHandL}
            handR={mamanHandR}
          />
          <CobblerApron x={710} y={1135} scale={0.66} t={t} sit={0.72} lean={2} />

          {/* Subtle golden key preview medallion on the hook's 10-year reveal line */}
          {keyPreview > 0.02 ? (
            <g
              transform={`translate(540 ${interpolate(keyPreview, [0, 1], [670, 635])}) scale(${0.75 + keyPreview * 0.25})`}
              opacity={keyPreview}
            >
              <circle cx={0} cy={0} r={76} fill={t.panel} stroke={t.accent} strokeWidth={5} />
              <circle cx={0} cy={0} r={66} fill={mixHex(t.panel, t.accent, 0.22)} />
              <KioskKey x={0} y={2} t={t} glow={0.9} rotate={-14} scale={1.15} />
            </g>
          ) : null}

          <Motes x={80} y={320} w={920} h={820} count={18} color={t.lampGlow} seed={11} />
        </DepthPlane>

        {/* Plane 6 (k=0.62): Foreground sidewalk paving, curb & grass tufts filling lower third */}
        <DepthPlane k={0.62} blur={2}>
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-420} y={1195} width={1960} height={620} fill={t.curbStone} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["patches"]}
            shape={<rect x={-420} y={1395} width={1960} height={460} fill={t.asphaltRoad} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Foreground low stool corner & grass tufts outside caption band */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={-40} y={1185} width={195} height={48} rx={10} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          <GrassTuft x={985} y={1248} fill={t.foliageGreen} stroke={t.outline} />
          <GrassTuft x={145} y={1262} fill={t.foliageGreen} stroke={t.outline} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};

const REST_R_SIMPLE = { x: 84, y: -272 };
