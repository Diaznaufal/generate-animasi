import React from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { BrokenNeedle, CobblerApron, CobblerBox, CoinBox } from "../art/CobblerProps";
import { Figure, pose } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S03_Keraguan_TerpalBocor";
const SCENE = spec.scenes[2];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S03KeraguanTerpalBocor: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const mamanTheme = makeFigureTheme(t, { shirt: t.mamanShirt, trousers: t.darkTrousers });
  const fRagu = CLOCK.word("ragu");

  // Pak Maman sits hunched rubbing his stiff fingers quietly
  const rub = Math.sin(frame * 0.22) * 8;
  const mamanHandL = pose(
    frame,
    [
      [0, { x: -42, y: -325 }],
      [fRagu, { x: -34, y: -332 }],
    ],
    20
  );
  const mamanHandR = pose(
    frame,
    [
      [0, { x: 34, y: -325 }],
      [fRagu, { x: 26, y: -330 }],
    ],
    20
  );

  // Repeating water drop falling from leaking blue tarp into plastic bucket
  const dropPhase = (frame % 36) / 36;
  const dropY = 530 + dropPhase * 685;
  const rippleR = ((frame + 18) % 36) * 1.4;
  const rippleOp = Math.max(0, 1 - ((frame + 18) % 36) / 32);

  // Dim flickering hanging bulb
  const bulbGlow = 0.65 + 0.14 * Math.sin(frame * 0.7) * Math.cos(frame * 0.31);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.2}>
        {/* Plane 1 (k=40): Cool rainy dusk sky (no pure black) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s03-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={mixHex(t.panel, t.sky, 0.38)} />
              <stop offset="65%" stopColor={t.sky} />
              <stop offset="100%" stopColor={t.horizon} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s03-sky)" />
        </DepthPlane>

        {/* Plane 2 (k=4.5): Wet station gate, dark swaying trees & rainy streetlamp (swells during dolly-zoom) */}
        <DepthPlane k={4.5}>
          <TexOver
            layers={["stucco", "slab"]}
            shape={<rect x={-320} y={500} width={1740} height={580} fill={mixHex(t.stationWall, t.panel, 0.45)} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={-320} y={482} width={1740} height={42} fill={t.panel} stroke={t.outline} strokeWidth={4} />
          {/* Rainy streetlamp glow */}
          <rect x={220} y={540} width={14} height={460} fill={t.panel} stroke={t.outline} strokeWidth={3} />
          <circle cx={227} cy={555} r={85} fill={t.rainDrop} opacity={0.22} />
          <circle cx={227} cy={555} r={16} fill={t.lampGlow} opacity={0.85} />
          {/* Dark trees swaying in evening rain */}
          <Sway x={920} y={840} amp={3.2} period={75} seed={7}>
            <Foliage cx={920} cy={730} r={126} fill={mixHex(t.foliageGreen, t.panel, 0.4)} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={80} y={845} amp={3.0} period={80} seed={3}>
            <Foliage cx={80} cy={740} r={112} fill={mixHex(t.foliageGreen, t.panel, 0.42)} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=1.3): Wet wooden tarp posts, sagging leaking blue tarp & single dim hanging bulb */}
        <DepthPlane k={1.3}>
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-300} y={910} width={1700} height={220} fill={mixHex(t.stationWall, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={150} y={410} width={22} height={740} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={908} y={410} width={22} height={740} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Sagging wet blue tarp with leak tear */}
          <TexOver
            layers={["fabric", "under"]}
            shape={
              <path
                d="M -60 440 Q 420 468 700 536 Q 890 482 1160 448 L 1160 535 Q 890 558 700 562 Q 420 530 -60 525 Z"
                fill={t.tarpBlueDark}
                stroke={t.outline}
                strokeWidth={4.5}
              />
            }
          />
          {/* Single dim hanging bulb over Pak Maman */}
          <line x1={540} y1={520} x2={540} y2={628} stroke={t.outline} strokeWidth={4} />
          <circle cx={540} cy={642} r={110} fill={t.lampGlow} opacity={0.18 * bulbGlow} />
          <circle cx={540} cy={642} r={14} fill={t.lampGlow} stroke={t.outline} strokeWidth={3} opacity={bulbGlow} />
          {/* Diagonal afternoon rain streaks outside */}
          <g stroke={t.rainDrop} strokeWidth={3} strokeLinecap="round" opacity={0.46}>
            {Array.from({ length: 24 }, (_, i) => {
              const rx = ((i * 83 + frame * 7) % 1400) - 160;
              const ry = ((i * 117 + frame * 22) % 900) + 320;
              return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 44} />;
            })}
          </g>
          {/* Sidewalk */}
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-320} y={1080} width={1760} height={540} fill={mixHex(t.sidewalkTile, t.panel, 0.35)} stroke={t.outline} strokeWidth={4} />}
          />
        </DepthPlane>

        {/* Plane 4 (k=1.0): Pak Maman alone rubbing stiff fingers beside open box & 1 broken needle */}
        <DepthPlane k={1.0}>
          {/* Low wooden stool */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={445} y={1012} width={124} height={28} rx={6} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={462} y={1040} width={14} height={82} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />
          <rect x={538} y={1040} width={14} height={82} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />

          {/* Pak Maman hunched, head tilted down gently */}
          <Figure
            kind="mas"
            x={506}
            y={1142}
            scale={0.80}
            t={mamanTheme}
            sit={0.84}
            lean={9}
            tilt={12}
            look={0.15}
            handL={{ x: mamanHandL.x + rub * 0.5, y: mamanHandL.y }}
            handR={{ x: mamanHandR.x - rub * 0.5, y: mamanHandR.y + rub * 0.35 }}
          />
          <CobblerApron x={506} y={1142} scale={0.80} t={t} sit={0.84} lean={9} />

          {/* Cobbler box with 1 snapped needle clearly visible on lid/edge + thin coin box */}
          <CobblerBox x={640} y={1068} t={t} open={false} scale={0.95} />
          <BrokenNeedle x={640} y={1022} t={t} scale={1.25} />
          <CoinBox x={365} y={1082} t={t} scale={1.02} />

          {/* Falling leak drop from tarp sag */}
          <path
            d={`M 700 ${dropY - 14} Q 708 ${dropY} 700 ${dropY + 8} Q 692 ${dropY} 700 ${dropY - 14} Z`}
            fill={t.rainDrop}
            opacity={0.9}
          />
        </DepthPlane>

        {/* Plane 5 (k=0.60): Wet foreground sidewalk & plastic bucket catching leak ripples */}
        <DepthPlane k={0.60} blur={2.2}>
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-420} y={1205} width={1960} height={640} fill={mixHex(t.curbStone, t.panel, 0.38)} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Plastic bucket right side catching leak drop */}
          <g transform="translate(760 1242)">
            <path d="M -54 -44 L 54 -44 L 44 58 L -44 58 Z" fill={t.bucketPlastic} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={-44} rx={54} ry={14} fill={mixHex(t.bucketPlastic, t.rainDrop, 0.45)} stroke={t.outline} strokeWidth={3.5} />
            {/* Animated ripple ring */}
            <ellipse
              cx={0}
              cy={-44}
              rx={Math.min(44, rippleR)}
              ry={Math.min(11, rippleR * 0.25)}
              fill="none"
              stroke={t.text}
              strokeWidth={2.5}
              opacity={rippleOp * 0.75}
            />
          </g>
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
