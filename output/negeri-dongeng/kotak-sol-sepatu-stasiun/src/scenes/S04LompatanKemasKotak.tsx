import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { CobblerBox, GreyHairCap } from "../art/CobblerProps";
import { Figure, pose } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S04_Lompatan_KemasKotak";
const SCENE = spec.scenes[3];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S04LompatanKemasKotak: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const mamanOldTheme = makeFigureTheme(t, { shirt: t.mamanOldShirt, trousers: t.darkTrousers });

  const fBerlalu = CLOCK.word("berlalu");
  const fMengemasi = CLOCK.word("mengemasi");

  // 10 TAHUN card entrance & gentle exit as camera cranes down
  const cardIn = pop(frame, 4);
  const cardFade = 1 - ramp(frame, fBerlalu + 24, 24);
  const clockSpin = interpolate(frame, [0, fBerlalu + 20], [0, 720], { extrapolateRight: "clamp" });

  // Pak Maman (now grey-haired) bends gently to tie and pack his wooden box
  const packDone = ramp(frame, fMengemasi - 6, 28);
  const mamanHandL = pose(
    frame,
    [
      [0, { x: -78, y: -275 }],
      [fMengemasi, { x: -58, y: -245 }],
    ],
    18
  );
  const mamanHandR = pose(
    frame,
    [
      [0, { x: 78, y: -275 }],
      [fMengemasi, { x: 58, y: -245 }],
    ],
    18
  );

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1 (k=40): Clearing morning drizzle sky */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s04-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={mixHex(t.sky, t.horizon, 0.25)} />
              <stop offset="65%" stopColor={t.horizon} />
              <stop offset="100%" stopColor={mixHex(t.horizon, t.text, 0.35)} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s04-sky)" />
        </DepthPlane>

        {/* Plane 2 (k=5.2): Station entrance 10 years later & lush trees */}
        <DepthPlane k={5.2}>
          <TexOver
            layers={["stucco", "slab"]}
            shape={<rect x={-320} y={540} width={1740} height={540} fill={t.stationWall} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={-320} y={520} width={1740} height={42} fill={t.stationRoof} stroke={t.outline} strokeWidth={4} />
          <Sway x={100} y={840} amp={2.2} period={110} seed={2}>
            <Foliage cx={100} cy={735} r={120} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={980} y={840} amp={2.0} period={120} seed={6}>
            <Foliage cx={980} cy={730} r={125} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=1.8): Faded tarp posts & plastered wall */}
        <DepthPlane k={1.8}>
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-300} y={920} width={1700} height={210} fill={mixHex(t.stationWall, t.panel, 0.14)} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={210} y={640} width={20} height={500} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
          />
          <TexOver
            layers={["woodV"]}
            shape={<rect x={850} y={640} width={20} height={500} fill={t.woodDark} stroke={t.outline} strokeWidth={3.5} />}
          />
          {/* Folded/faded blue tarp pulled partially down */}
          <TexOver
            layers={["fabric"]}
            shape={<path d="M 195 655 Q 540 695 885 655 L 875 720 Q 540 750 205 720 Z" fill={mixHex(t.tarpBlue, t.tarpBlueDark, 0.5)} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Sidewalk */}
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-320} y={1085} width={1760} height={540} fill={t.sidewalkTile} stroke={t.outline} strokeWidth={4} />}
          />
        </DepthPlane>

        {/* Plane 4 (k=1.0): Time-leap card 10 TAHUN above + Grey-haired Pak Maman packing wooden box below */}
        <DepthPlane k={1.0}>
          {/* Untextured crisp 10 TAHUN time-leap card in upper sky/frame */}
          {cardFade > 0.02 ? (
            <g transform={`translate(540 580) scale(${cardIn})`} opacity={cardFade}>
              <rect x={-248} y={-88} width={496} height={176} rx={26} fill={t.panel} stroke={t.accent} strokeWidth={5} />
              {/* Spinning mini clock icon with generous spacing */}
              <g transform="translate(-176 0)">
                <circle cx={0} cy={0} r={34} fill={t.clockFace} stroke={t.outline} strokeWidth={3.5} />
                <line
                  x1={0}
                  y1={0}
                  x2={Math.sin((clockSpin * Math.PI) / 180) * 22}
                  y2={-Math.cos((clockSpin * Math.PI) / 180) * 22}
                  stroke={t.panel}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <line
                  x1={0}
                  y1={0}
                  x2={Math.sin(((clockSpin * 0.25) * Math.PI) / 180) * 15}
                  y2={-Math.cos(((clockSpin * 0.25) * Math.PI) / 180) * 15}
                  stroke={t.accent2}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
              </g>
              <text x={44} y={20} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={58} fill={t.accent}>
                10 TAHUN
              </text>
            </g>
          ) : null}

          {/* Grey-haired Pak Maman kneeling/crouching gently to pack his wooden box */}
          <Figure
            kind="mas"
            x={472}
            y={1145}
            scale={0.78}
            t={mamanOldTheme}
            sit={0.78}
            lean={10}
            tilt={10}
            look={0.35}
            handL={mamanHandL}
            handR={mamanHandR}
          />
          {/* White/grey hair cap locked to Pak Maman's exact head coordinates */}
          <GreyHairCap x={472} y={1145} scale={0.78} t={t} sit={0.78} lean={10} tilt={10} look={0.35} />

          {/* Wooden cobbler box closed and tied with twine */}
          <CobblerBox x={600} y={1082} t={t} open={packDone < 0.35} tied={packDone >= 0.45} scale={1.04} />

          {/* Light fading drizzle streaks */}
          <g stroke={t.rainDrop} strokeWidth={2.5} strokeLinecap="round" opacity={0.36}>
            {Array.from({ length: 14 }, (_, i) => {
              const rx = ((i * 97 + frame * 5) % 1300) - 100;
              const ry = ((i * 131 + frame * 16) % 760) + 460;
              return <line key={i} x1={rx} y1={ry} x2={rx - 9} y2={ry + 30} />;
            })}
          </g>
        </DepthPlane>

        {/* Plane 5 (k=0.64): Wet foreground sidewalk sheen & stool corner */}
        <DepthPlane k={0.64} blur={2}>
          <TexOver
            layers={["stone", "patches"]}
            shape={<rect x={-420} y={1205} width={1960} height={640} fill={t.curbStone} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["wood"]}
            shape={<rect x={850} y={1195} width={180} height={46} rx={10} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
