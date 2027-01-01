import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, flicker, type DepthKey } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { Figure, REST_L } from "../art/Kit";
import {
  KioskForegroundFloor,
  KioskInteriorWall,
  MarketSky,
  MeasuringTapeNeck,
  ScrapChest,
  ThreadSpoolRack,
  VintageSewingMachine,
} from "../art/TailorProps";
import { figureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE = spec.scenes[2];
const KEYS = sceneKeys(SCENE.id) as DepthKey[];
const CLOCK = sceneClock(SCENE.id);
const LIGHTING = SCENE.lighting as SceneLighting;

export const S03KeraguanDuaBenang: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const ft = figureTheme(t, "lastri");
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const raguAt = CLOCK.word("ragu");
  const headDrop = interpolate(frame, [raguAt - 24, raguAt + 20], [4, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
  const lampPulse = flicker(frame, 11, 0.14);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={SCENE.anchor} cam={cam} dof={1.3}>
        {/* Plane 1: Rainy dark night sky outside window (k = 40) */}
        <DepthPlane k={40} anchor={SCENE.anchor}>
          <MarketSky t={t} frame={frame} night />
        </DepthPlane>

        {/* Plane 2: Dark rainy market alley silhouette (swells during dolly-zoom!) (k = 3.5) */}
        <DepthPlane k={3.5} anchor={SCENE.anchor}>
          <TexOver
            shape={<rect x={-320} y={380} width={1720} height={760} fill={mixHex(t.panel, t.sky, 0.4)} stroke={t.outline} strokeWidth={3} />}
            layers={["stucco"]}
          />
          {/* Distant dim alley streetlamp glowing in rain */}
          <line x1={260} y1={460} x2={260} y2={840} stroke={t.outline} strokeWidth={8} />
          <circle cx={260} cy={460} r={14} fill={t.accent} opacity={0.45 * lampPulse} />
        </DepthPlane>

        {/* Plane 3: Interior back wall with rainy window, 2 spools left & empty hangers (k = 1.25) */}
        <DepthPlane k={1.25} anchor={SCENE.anchor}>
          <KioskInteriorWall t={t} windowX={120} windowY={420} windowW={280} windowH={320} rainFrame={frame} />

          {/* Thread rack with ONLY 2 spools left and clear outlined "2" */}
          <ThreadSpoolRack t={t} ft={ft} x={555} y={545} mode="two" showCount />

          {/* Empty garment order rail showing no paying orders */}
          <g transform="translate(825 545)">
            <line x1={-82} y1={-36} x2={82} y2={-36} stroke={t.kioskWoodDark} strokeWidth={8} strokeLinecap="round" />
            {[-48, 0, 48].map((hx, i) => (
              <Sway key={i} x={hx} y={-36} amp={2.2} period={85 + i * 15} seed={i * 7}>
                <path d={`M ${hx} -36 L ${hx} -18 L ${hx - 24} 2 L ${hx + 24} 2 L ${hx} -18`} fill="none" stroke={t.chestWood} strokeWidth={4} strokeLinejoin="round" />
              </Sway>
            ))}
          </g>

          {/* Hanging dim yellow bulb above table */}
          <line x1={540} y1={240} x2={540} y2={425} stroke={t.outline} strokeWidth={3.5} />
          <path d="M 510 425 L 570 425 L 558 402 L 522 402 Z" fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={3.5} />
          <circle cx={540} cy={436} r={14} fill={t.accent} opacity={0.82 * lampPulse} stroke={t.outline} strokeWidth={3} />
        </DepthPlane>

        {/* Plane 4: Bu Lastri sitting quietly looking down at the wooden scrap chest (k = 1.0) */}
        <DepthPlane k={1.0} anchor={SCENE.anchor}>
          <VintageSewingMachine t={t} x={600} y={928} scale={0.76} />
          {/* Wooden scrap chest centered nicely around y=1048 (maps near iris origin [0.5, 0.56]) */}
          <ScrapChest t={t} x={535} y={1048} scale={0.78} lidOpen={1} mode="dim" />

          {/* Wooden tailor stool directly underneath seated Bu Lastri */}
          <g transform="translate(388 996)">
            <rect x={-48} y={0} width={96} height={18} rx={6} fill={t.kioskWood} stroke={t.outline} strokeWidth={4} />
            <rect x={-38} y={18} width={14} height={92} rx={3} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={3.5} />
            <rect x={24} y={18} width={14} height={92} rx={3} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={3.5} />
            <line x1={-32} y1={72} x2={32} y2={72} stroke={t.kioskWoodDark} strokeWidth={7} />
          </g>

          <Figure
            t={ft}
            kind="wife"
            x={392}
            y={1102}
            scale={0.63}
            sit={0.62}
            lean={6}
            tilt={headDrop}
            pin={<MeasuringTapeNeck t={t} />}
            handL={REST_L}
            handR={{ x: 118, y: -310 }}
          />

          <Motes x={280} y={440} w={540} h={520} count={16} color={t.accent} size={3} opacity={0.35} />
        </DepthPlane>

        {/* Plane 5: Foreground floor & near edges (k = 0.62) */}
        <DepthPlane k={0.62} anchor={SCENE.anchor} blur={2.4}>
          <KioskForegroundFloor t={t} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
