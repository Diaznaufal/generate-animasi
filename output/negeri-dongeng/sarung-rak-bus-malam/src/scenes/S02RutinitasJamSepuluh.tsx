import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import {
  BusSeat,
  OverheadRack,
  PlaidSarungFolded,
  RainStreaks,
  TerminalClock,
  TicketBundle,
  TicketPouchPin,
} from "../art/BusProps";
import { Chip, Figure, pose, REST_L } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S02_Rutinitas_JamSepuluh";
const SCENE = spec.scenes[1];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S02RutinitasJamSepuluh: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const tarnoTheme = makeFigureTheme(t, { shirt: t.tarnoShirt, trousers: t.darkTrousers });
  const motherTheme = makeFigureTheme(t, {
    shirt: t.motherJacket,
    hijab: t.motherScarf,
    skirt: mixHex(t.motherJacket, t.darkTrousers, 0.55),
  });
  const childTheme = makeFigureTheme(t, { shirt: t.childShirt, trousers: t.darkTrousers });

  const fSelimuti = CLOCK.word("Selimuti");
  const fKursi = CLOCK.word("Kursi");
  const fHujan = CLOCK.word("hujan");
  const fTangga = CLOCK.word("tangga");

  // Smooth transition between Part 1 (22.00 folding & handing sarung) and Part 2 (moving rainy bus cabin & doorway)
  const inPart2 = ramp(frame, fKursi - 4, 10);
  const chipPop = pop(frame, fSelimuti - 4) * (1 - ramp(frame, fKursi - 12, 10));

  // Roadside trees & streetlamps scroll smoothly during Part 2 moving rainy bus
  const roadScroll = inPart2 > 0.05 ? ((frame - fKursi) * 18) % 1400 : 0;

  // Pak Tarno Part 1 arm animation: reaches up clearly to overhead rack, then hands folded sarung forward to mother
  const tarnoP1HandR = pose(
    frame,
    [
      [0, { x: 118, y: -585 }],
      [fSelimuti - 22, { x: 122, y: -535 }],
      [fSelimuti, { x: 148, y: -355 }],
    ],
    18
  );

  // Subtle bus vibration in Part 2
  const busBump = inPart2 * Math.sin(frame * 0.45) * 3;
  const rainOpacity = 0.25 + 0.55 * ramp(frame, fHujan - 24, 24);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.1}>
        {/* Plane 1 (k=40): Night sky outside bus windows */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s02-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={mixHex(t.panel, t.sky, 0.28)} />
              <stop offset="100%" stopColor={mixHex(t.sky, t.panel, 0.48)} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s02-night)" />
        </DepthPlane>

        {/* Plane 2 (k=4.5): Terminal clock 22.00 (Part 1) -> scrolling rainy roadside lamps & trees (Part 2) */}
        <DepthPlane k={4.5}>
          {/* Part 1: Terminal wall & clock 22.00 visible through bus window */}
          <g opacity={1 - inPart2}>
            <TexOver
              layers={["stucco"]}
              shape={<rect x={-200} y={480} width={1500} height={500} fill={mixHex(t.canopyRoof, t.panel, 0.35)} />}
            />
            <TerminalClock t={t} x={305} y={640} r={54} frame={frame} />
          </g>
          {/* Part 2: Roadside trees & wet streetlamps gliding past window */}
          <g opacity={inPart2}>
            {[0, 480, 960, 1440].map((baseX, idx) => {
              const lx = ((baseX - roadScroll + 1600) % 1600) - 240;
              return (
                <g key={idx}>
                  <Foliage cx={lx + 110} cy={780} r={96} fill={mixHex(t.foliageGreen, t.panel, 0.45)} stroke={t.outline} strokeWidth={3.5} />
                  <rect x={lx} y={530} width={12} height={360} fill={t.panel} />
                  <circle cx={lx + 6} cy={538} r={22} fill={t.lampGlow} opacity={0.75} />
                </g>
              );
            })}
          </g>
          <RainStreaks t={t} frame={frame} x={-160} y={440} w={1440} h={620} count={34} speed={28} opacity={rainOpacity} />
        </DepthPlane>

        {/* Plane 3 (k=1.3): Economy bus cabin shell, sliding windows, curtains & wooden overhead luggage rack */}
        <DepthPlane k={1.3}>
          <g transform={`translate(0 ${busBump.toFixed(1)})`}>
            {/* Upper cabin ceiling & lower wall (leaving wide window cutout y=560..840 open to outside!) */}
            <TexOver
              layers={["plaster"]}
              shape={<rect x={-260} y={320} width={1620} height={240} fill={t.busInteriorWall} stroke={t.outline} strokeWidth={4} />}
            />
            <TexOver
              layers={["plaster"]}
              shape={<rect x={-260} y={840} width={1620} height={420} fill={t.busInteriorWall} stroke={t.outline} strokeWidth={4} />}
            />
            {/* Window frames & mullions */}
            {[-120, 210, 540, 870].map((mx) => (
              <rect key={mx} x={mx} y={556} width={22} height={290} fill={t.busBodyBlue} stroke={t.outline} strokeWidth={4} />
            ))}
            <rect x={-260} y={548} width={1620} height={20} fill={t.busBodyBlue} stroke={t.outline} strokeWidth={3.5} />
            <rect x={-260} y={832} width={1620} height={22} fill={t.busBodyBlue} stroke={t.outline} strokeWidth={3.5} />
            {/* Swaying fabric window curtains */}
            {[232, 562, 892].map((cx, i) => (
              <Sway key={cx} x={cx} y={564} amp={3 + inPart2 * 3} period={75 + i * 10} seed={i + 2}>
                <TexOver
                  layers={["fabric"]}
                  shape={<path d={`M${cx} 564 L${cx + 46} 564 Q${cx + 36} 700 ${cx + 22} 830 L${cx} 830 Z`} fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
                />
              </Sway>
            ))}
            {/* Overhead wooden rack with 4 folded sarungs (3 left once 1 is handed to mother) */}
            <OverheadRack t={t} x={190} y={536} width={450} sarungCount={inPart2 > 0.5 ? 3 : 4} />
            {/* Warm cabin ceiling lamp */}
            <rect x={390} y={405} width={220} height={22} rx={10} fill={t.lampGlow} stroke={t.outline} strokeWidth={3.5} />
            {/* Reserved double vinyl seats near bus door */}
            <BusSeat t={t} x={340} y={1030} w={156} h={200} />
            <BusSeat t={t} x={478} y={1030} w={156} h={200} />
            {/* Front doorway stairwell recess on right side (x=700..940) */}
            <rect x={688} y={528} width={230} height={580} rx={10} fill={mixHex(t.panel, t.sky, 0.45)} stroke={t.outline} strokeWidth={5} />
            {/* Doorway rain streaks blowing in during Part 2 */}
            <g opacity={inPart2 * 0.7}>
              <RainStreaks t={t} frame={frame} x={695} y={540} w={215} h={520} count={16} speed={30} opacity={0.75} />
            </g>
            {/* Vertical chrome metal door grab pole */}
            <rect x={718} y={470} width={14} height={630} rx={6} fill={t.metalRail} stroke={t.outline} strokeWidth={3.5} />
          </g>
        </DepthPlane>

        {/* Plane 4 (k=1.0): Characters acting in the cabin */}
        <DepthPlane k={1.0}>
          <g transform={`translate(0 ${busBump.toFixed(1)})`}>
            {/* PART 1: Pak Tarno folding sarungs at 22.00 & handing one to mother holding child */}
            <g opacity={1 - inPart2}>
              <Figure
                t={tarnoTheme}
                kind="mas"
                x={468}
                y={1092}
                scale={0.56}
                tilt={interpolate(frame, [fSelimuti - 16, fSelimuti + 8], [-4, 6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                look={0.4}
                handL={REST_L}
                handR={tarnoP1HandR}
                holdR={
                  frame > fSelimuti - 26 ? (
                    <g transform="translate(18 -6)">
                      <PlaidSarungFolded t={t} x={0} y={0} w={92} h={38} rotate={-8} />
                    </g>
                  ) : undefined
                }
                pin={<TicketPouchPin t={t} />}
              />
              {/* Mother holding small child at doorway */}
              <Figure
                t={motherTheme}
                kind="wife"
                x={658}
                y={1092}
                scale={0.54}
                flip
                tilt={-5}
                look={-0.3}
                handL={{ x: 52, y: -348 }}
                handR={{ x: 84, y: -344 }}
              />
              <Figure
                t={childTheme}
                kind="mas"
                x={626}
                y={966}
                scale={0.28}
                sit={0.7}
                tilt={-8}
                handL={{ x: -50, y: -270 }}
                handR={{ x: 50, y: -270 }}
              />
              {/* Short 3-word speech chip ("Selimuti dulu, Bu.") */}
              <Chip
                t={tarnoTheme}
                x={510}
                y={695}
                lines={["Selimuti dulu, Bu."]}
                pop={chipPop}
                size={26}
                fill={t.text}
                color={t.panel}
              />
            </g>

            {/* PART 2: Mother & child warmly wrapped in plaid sarung in door seat; Pak Tarno standing on rainy steps */}
            <g opacity={inPart2}>
              {/* Mother seated warmly on reserved door seat */}
              <Figure
                t={motherTheme}
                kind="wife"
                x={365}
                y={1055}
                scale={0.52}
                sit={0.95}
                tilt={4}
                look={0.2}
                handL={{ x: -34, y: -260 }}
                handR={{ x: 64, y: -265 }}
              />
              {/* Child sleeping warmly beside mother */}
              <Figure
                t={childTheme}
                kind="mas"
                x={448}
                y={1035}
                scale={0.34}
                sit={0.95}
                tilt={-14}
                handL={{ x: -42, y: -250 }}
                handR={{ x: 46, y: -250 }}
              />
              {/* Plaid sarung draped warmly over child & mother's lap */}
              <g transform="translate(425 942)">
                <TexOver
                  layers={["fabric"]}
                  shape={
                    <path
                      d="M-64 -32 Q0 -44 68 -26 L78 58 Q0 68 -74 54 Z"
                      fill={t.sarungBase}
                      stroke={t.outline}
                      strokeWidth={4}
                      strokeLinejoin="round"
                    />
                  }
                />
                <line x1={-28} y1={-34} x2={-34} y2={58} stroke={t.sarungStripe} strokeWidth={6} />
                <line x1={26} y1={-30} x2={32} y2={60} stroke={t.sarungStripe} strokeWidth={6} />
                <line x1={-66} y1={12} x2={72} y2={16} stroke={t.sarungAccent} strokeWidth={6} />
              </g>

              {/* Pak Tarno standing on cold rainy door steps gripping metal pole & holding thin ticket bundle */}
              <Figure
                t={tarnoTheme}
                kind="mas"
                x={768}
                y={1108}
                scale={0.54}
                tilt={interpolate(frame, [fTangga - 8, fTangga + 30], [0, -5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
                look={-0.3}
                handL={{ x: -118, y: -455 }}
                handR={{ x: 108, y: -332 }}
                holdR={<TicketBundle t={t} thin />}
                pin={<TicketPouchPin t={t} thinTickets />}
              />
            </g>
          </g>
        </DepthPlane>

        {/* Plane 5 (k=0.60): Foreground bus floor, step edge & seat back filling lower third */}
        <DepthPlane k={0.60} blur={2.2}>
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-320} y={1140} width={1740} height={860} fill={mixHex(t.asphaltNight, t.panel, 0.35)} stroke={t.outline} strokeWidth={5} />}
          />
          {/* Ribbed metal step lines on foreground cabin floor */}
          {[1190, 1230, 1270].map((sy) => (
            <line key={sy} x1={-240} y1={sy} x2={1320} y2={sy} stroke={t.metalRail} strokeWidth={5} opacity={0.32} />
          ))}
          {/* Foreground dark seat edge on left & metal grab bar corner on right */}
          <rect x={-160} y={1420} width={310} height={460} rx={24} fill={t.seatVinylDark} stroke={t.outline} strokeWidth={5} />
          <rect x={890} y={1410} width={280} height={480} rx={24} fill={t.woodDark} stroke={t.outline} strokeWidth={5} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
