import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import {
  BusSeat,
  OverheadRack,
  RainStreaks,
  TicketBundle,
  TicketPouchPin,
  TornSarung,
} from "../art/BusProps";
import { Figure, pose } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, depthCameraAt, flicker, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S03_Keraguan_SubuhSepi";
const SCENE = spec.scenes[2];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S03KeraguanSubuhSepi: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  // Slightly darker damp blue shirt in pre-dawn drizzle
  const wetTarnoTheme = makeFigureTheme(t, {
    shirt: mixHex(t.tarnoShirt, t.panel, 0.24),
    trousers: t.darkTrousers,
  });

  const fLutut = CLOCK.word("lutut");
  const fRagu = CLOCK.word("ragu");

  const headTilt = interpolate(frame, [0, fLutut, fRagu + 24], [6, 12, 16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pak Tarno slowly massages his tired knee with right hand while left hand rests softly
  const rubOffset = Math.sin(frame * 0.16) * 8;
  const tarnoHandR = pose(
    frame,
    [
      [0, { x: 88, y: -210 }],
      [fLutut, { x: 96 + rubOffset, y: -156 }],
      [fRagu, { x: 94 + rubOffset, y: -152 }],
    ],
    18
  );
  const tarnoHandL = pose(
    frame,
    [
      [0, { x: -72, y: -230 }],
      [fRagu, { x: -82, y: -214 }],
    ],
    18
  );

  const bulbFlicker = flicker(frame, 3, 0.22);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.2}>
        {/* Plane 1 (k=40): Pre-dawn rainy sky */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s03-dawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.panel} />
              <stop offset="60%" stopColor={t.sky} />
              <stop offset="100%" stopColor={mixHex(t.sky, t.horizon, 0.35)} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s03-dawn)" />
        </DepthPlane>

        {/* Plane 2 (k=4.5): Quiet empty terminal canopy & wet trees (swells during dolly-zoom!) */}
        <DepthPlane k={4.5}>
          <TexOver
            layers={["stucco"]}
            shape={<rect x={-260} y={580} width={1620} height={340} fill={mixHex(t.canopyRoof, t.panel, 0.42)} stroke={t.outline} strokeWidth={4} />}
          />
          <Foliage cx={120} cy={770} r={110} fill={mixHex(t.foliageGreen, t.panel, 0.5)} stroke={t.outline} strokeWidth={3.5} />
          <Foliage cx={940} cy={765} r={118} fill={mixHex(t.foliageGreen, t.panel, 0.5)} stroke={t.outline} strokeWidth={3.5} />
          <RainStreaks t={t} frame={frame} x={-200} y={440} w={1520} h={660} count={36} speed={22} opacity={0.62} />
        </DepthPlane>

        {/* Plane 3 (k=1.3): Dim empty bus cabin walls, empty rows, overhead wooden rack & wet window glass */}
        <DepthPlane k={1.3}>
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-280} y={320} width={1660} height={240} fill={mixHex(t.busInteriorWall, t.panel, 0.36)} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-280} y={845} width={1660} height={440} fill={mixHex(t.busInteriorWall, t.panel, 0.36)} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Window mullions & rain streaks */}
          {[-80, 260, 600, 940].map((mx) => (
            <rect key={mx} x={mx} y={554} width={22} height={296} fill={mixHex(t.busBodyBlue, t.panel, 0.4)} stroke={t.outline} strokeWidth={4} />
          ))}
          <rect x={-280} y={548} width={1660} height={20} fill={mixHex(t.busBodyBlue, t.panel, 0.4)} stroke={t.outline} strokeWidth={3.5} />
          <rect x={-280} y={836} width={1660} height={22} fill={mixHex(t.busBodyBlue, t.panel, 0.4)} stroke={t.outline} strokeWidth={3.5} />
          {/* Still damp fabric curtains */}
          {[282, 622].map((cx) => (
            <TexOver
              key={cx}
              layers={["fabric"]}
              shape={<path d={`M${cx} 566 L${cx + 42} 566 L${cx + 34} 834 L${cx} 834 Z`} fill={mixHex(t.curtainCloth, t.panel, 0.32)} stroke={t.outline} strokeWidth={3} />}
            />
          ))}
          {/* Mostly empty wooden rack overhead (only 2 folded sarungs left up top) */}
          <OverheadRack t={t} x={230} y={536} width={520} sarungCount={2} />
          {/* Dim flickering ceiling bulb */}
          <rect x={460} y={404} width={160} height={20} rx={8} fill={t.lampGlow} opacity={0.68 * bulbFlicker} stroke={t.outline} strokeWidth={3} />
          {/* Empty background bus seats */}
          <BusSeat t={t} x={210} y={1036} w={150} h={195} />
          <BusSeat t={t} x={845} y={1036} w={150} h={195} facingLeft />
          {/* Main center bench where Pak Tarno sits alone */}
          <BusSeat t={t} x={472} y={1046} w={175} h={205} />
          <BusSeat t={t} x={645} y={1046} w={175} h={205} />
        </DepthPlane>

        {/* Plane 4 (k=1.0): Pak Tarno sitting hunched rubbing his knee beside 1 torn sarung & thin tickets */}
        <DepthPlane k={1.0}>
          {/* 1 torn plaid sarung resting on the empty seat beside him */}
          <TornSarung t={t} x={668} y={986} scale={0.96} />
          {/* Thin ticket bundle lying next to the torn sarung */}
          <g transform="translate(754 988) scale(0.85)">
            <TicketBundle t={t} thin />
          </g>
          {/* Pak Tarno seated alone */}
          <Figure
            t={wetTarnoTheme}
            kind="mas"
            x={476}
            y={1074}
            scale={0.56}
            sit={0.98}
            tilt={headTilt}
            look={0.25}
            handL={tarnoHandL}
            handR={tarnoHandR}
            pin={<TicketPouchPin t={t} thinTickets />}
          />
          {/* Subtle damp raindrop marks on wet shoulder */}
          <g opacity={0.55}>
            <circle cx={456} cy={882 + (frame % 26) * 2.2} r={3.5} fill={t.rainDrop} />
            <circle cx={486} cy={894 + ((frame + 13) % 28) * 2.0} r={3} fill={t.rainDrop} />
          </g>
        </DepthPlane>

        {/* Plane 5 (k=0.60): Foreground wet bus floor & near seat back filling lower third */}
        <DepthPlane k={0.60} blur={2.4}>
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-320} y={1145} width={1740} height={860} fill={mixHex(t.asphaltNight, t.panel, 0.44)} stroke={t.outline} strokeWidth={5} />}
          />
          <rect x={-180} y={1425} width={330} height={470} rx={24} fill={mixHex(t.seatVinylDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={5} />
          <rect x={920} y={1425} width={320} height={470} rx={24} fill={mixHex(t.seatVinylDark, t.panel, 0.35)} stroke={t.outline} strokeWidth={5} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
