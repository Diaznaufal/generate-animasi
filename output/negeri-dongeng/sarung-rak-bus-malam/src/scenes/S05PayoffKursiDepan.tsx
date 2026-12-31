import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import {
  BusSeat,
  ClothBag,
  GrayHairOverlay,
  PlaidSarungFolded,
  TicketPouchPin,
} from "../art/BusProps";
import { Figure, pose, REST_L, REST_R } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, LandBloom, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S05_Payoff_KursiDepan";
const SCENE = spec.scenes[4];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S05PayoffKursiDepan: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const oldTarnoTheme = makeFigureTheme(t, {
    shirt: t.tarnoOldShirt,
    trousers: t.darkTrousers,
  });
  const youngCrewTheme = makeFigureTheme(t, {
    shirt: t.youngCrewShirt,
    collar: t.busBodyBlue,
    trousers: t.darkTrousers,
  });
  const memMotherTheme = makeFigureTheme(t, {
    shirt: t.motherJacket,
    hijab: t.motherScarf,
    skirt: mixHex(t.motherJacket, t.darkTrousers, 0.55),
  });
  const memChildTheme = makeFigureTheme(t, { shirt: t.childShirt, trousers: t.darkTrousers });

  const fKecil = CLOCK.word("kecil");
  const fTarno = CLOCK.word("Tarno");
  const fMenuntunnya = CLOCK.word("menuntunnya");
  const fDepan = CLOCK.word("depan");

  // Warm memory flashback bubble ("Dulu ia anak kecil yang tidur berselimut sarung Pak Tarno")
  const memIn = ramp(frame, fKecil - 10, 16);
  const memOut = 1 - ramp(frame, fTarno + 12, 16);
  const memOpacity = memIn * memOut;

  // Transition from welcoming at door (Part 1) -> seated calmly on front seat with clean folded sarung (Part 2)
  const seatProgress = ramp(frame, fMenuntunnya - 6, 34);
  const tarnoX = interpolate(seatProgress, [0, 1], [412, 648]);
  const tarnoY = interpolate(seatProgress, [0, 1], [1072, 1054]);
  const tarnoSit = seatProgress * 0.94;

  const crewX = interpolate(seatProgress, [0, 1], [588, 480]);
  const crewHandL = pose(
    frame,
    [
      [0, { x: -138, y: -365 }],
      [fMenuntunnya, { x: -96, y: -340 }],
      [fDepan, { x: 112, y: -340 }],
    ],
    20
  );
  const tarnoHandR = pose(
    frame,
    [
      [0, REST_R],
      [fDepan, { x: 98, y: -232 }],
    ],
    20
  );

  const landAt = SCENE.namedMoves[0].at + Math.round(SCENE.namedMoves[0].seconds * 30);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.0}>
        {/* Plane 1 (k=40): Golden sunlit morning sky */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s05-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.sky} />
              <stop offset="55%" stopColor={t.horizon} />
              <stop offset="100%" stopColor={t.text} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s05-gold)" />
          {/* Morning sun disc glowing softly through windshield */}
          <circle cx={290} cy={520} r={115} fill={t.lampGlow} opacity={0.62} />
        </DepthPlane>

        {/* Plane 2 (k=5.2): Sunlit terminal trees & morning canopy */}
        <DepthPlane k={5.2}>
          <TexOver
            layers={["stucco"]}
            shape={<rect x={-320} y={620} width={1740} height={220} fill={mixHex(t.terminalWall, t.accent, 0.28)} stroke={t.outline} strokeWidth={4} />}
          />
          <Sway x={150} y={840} amp={2.2} period={105} seed={5}>
            <Foliage cx={150} cy={730} r={130} fill={mixHex(t.foliageGreen, t.accent, 0.22)} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={950} y={840} amp={2.4} period={115} seed={8}>
            <Foliage cx={950} cy={735} r={132} fill={mixHex(t.foliageGreen, t.accent, 0.22)} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=1.8): Bright new bus cabin wall, wide windshield, wooden dash trim & open cream curtains */}
        <DepthPlane k={1.8}>
          {/* Upper cabin ceiling & lower wall */}
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-260} y={320} width={1620} height={230} fill={t.newBusWall} stroke={t.outline} strokeWidth={4} />}
          />
          <TexOver
            layers={["plaster"]}
            shape={<rect x={-260} y={845} width={1620} height={440} fill={t.newBusWall} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Wide windshield & side window pillars */}
          {[-120, 440, 960].map((px) => (
            <rect key={px} x={px} y={548} width={22} height={304} fill={t.busBodyBlue} stroke={t.outline} strokeWidth={4} />
          ))}
          <rect x={-260} y={540} width={1620} height={22} fill={t.busBodyBlue} stroke={t.outline} strokeWidth={3.5} />
          {/* Wooden dash trim below wide front window */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={-260} y={838} width={1620} height={32} fill={t.woodRack} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Open golden-lit cream curtains */}
          {[462, 910].map((cx, i) => (
            <Sway key={cx} x={cx} y={562} amp={2.4} period={90 + i * 12} seed={i + 6}>
              <TexOver
                layers={["fabric"]}
                shape={<path d={`M${cx} 562 L${cx + 46} 562 Q${cx + 38} 700 ${cx + 26} 836 L${cx} 836 Z`} fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
              />
            </Sway>
          ))}
        </DepthPlane>

        {/* Plane 4 (k=1.25): Front seat with clean neatly folded plaid sarung waiting in golden sunlight */}
        <DepthPlane k={1.25}>
          {/* Front seat facing right so Pak Tarno sits naturally against backrest */}
          <BusSeat t={t} x={678} y={1046} w={196} h={214} clean />
          {/* Clean neatly folded plaid sarung resting squarely on front seat cushion / beside Pak Tarno */}
          <g transform={`translate(${interpolate(seatProgress, [0, 1], [696, 728]).toFixed(1)} ${interpolate(seatProgress, [0, 1], [984, 968]).toFixed(1)})`}>
            <PlaidSarungFolded t={t} x={0} y={0} w={96} h={40} clean rotate={-2} />
          </g>
          {/* Warm memory flashback cloud (untextured, crisp nostalgic glow) */}
          {memOpacity > 0.02 && (
            <g opacity={memOpacity} transform="translate(650 676)">
              <rect x={-180} y={-114} width={360} height={228} rx={36} fill={t.panel} stroke={t.accent} strokeWidth={5} />
              <rect x={-166} y={-100} width={332} height={200} rx={26} fill={mixHex(t.sky, t.panel, 0.45)} />
              {/* Mini mother & small boy sleeping warmly wrapped in plaid sarung */}
              <g transform="translate(-44 88) scale(0.32)">
                <Figure t={memMotherTheme} kind="wife" x={0} y={0} scale={1} sit={0.95} tilt={6} handL={{ x: -30, y: -250 }} handR={{ x: 60, y: -260 }} />
              </g>
              <g transform="translate(26 78) scale(0.24)">
                <Figure t={memChildTheme} kind="mas" x={0} y={0} scale={1} sit={0.95} tilt={-14} handL={{ x: -40, y: -240 }} handR={{ x: 40, y: -240 }} />
              </g>
              <g transform="translate(8 26) scale(0.74)">
                <PlaidSarungFolded t={t} x={0} y={0} w={140} h={64} />
              </g>
            </g>
          )}
        </DepthPlane>

        {/* Plane 5 (k=1.0): Young conductor welcoming gray-haired Pak Tarno & guiding him to the front seat */}
        <DepthPlane k={1.0}>
          {/* Young conductor in neat uniform holding Pak Tarno's cloth bag & gesturing warmly to front seat */}
          <Figure
            t={youngCrewTheme}
            kind="mas"
            x={crewX}
            y={1074}
            scale={0.55}
            tilt={interpolate(seatProgress, [0, 1], [-5, 5])}
            look={interpolate(seatProgress, [0, 1], [-0.35, 0.35])}
            handL={crewHandL}
            handR={REST_R}
            holdR={<ClothBag t={t} x={6} y={24} scale={0.9} />}
            pin={<TicketPouchPin t={t} />}
          />
          {/* Gray-haired Pak Tarno welcomed & seated calmly on front seat */}
          <Figure
            t={oldTarnoTheme}
            kind="mas"
            x={tarnoX}
            y={tarnoY}
            scale={0.55}
            sit={tarnoSit}
            tilt={-4}
            look={-0.3}
            handL={REST_L}
            handR={tarnoHandR}
          />
          <GrayHairOverlay t={t} x={tarnoX} y={tarnoY} scale={0.55} tilt={-4} look={-0.3} sit={tarnoSit} />
          {/* Golden dust motes sparkling in morning sunbeams */}
          <Motes x={140} y={480} w={820} h={520} count={26} color={t.lampGlow} size={4.2} seed={31} opacity={0.85} />
        </DepthPlane>

        {/* Plane 6 (k=0.64): Foreground sunlit bus floor & corner props filling lower third */}
        <DepthPlane k={0.64} blur={2.0}>
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-320} y={1142} width={1740} height={860} fill={mixHex(t.curbStone, t.horizon, 0.34)} stroke={t.outline} strokeWidth={5} />}
          />
          {/* Golden sunlight patch cast on clean bus floor */}
          <polygon points="120,1150 560,1150 740,1620 40,1620" fill={t.lampGlow} opacity={0.22} />
          {/* Foreground dark seat edge & cloth bag corner */}
          <rect x={-160} y={1425} width={300} height={470} rx={24} fill={t.frontSeatClean} stroke={t.outline} strokeWidth={5} />
          <TexOver
            layers={["wood"]}
            shape={<rect x={850} y={1445} width={320} height={450} rx={24} fill={t.woodRack} stroke={t.outline} strokeWidth={5} />}
          />
        </DepthPlane>
      </DepthStage>

      {/* Golden bloom landing right on the payoff line, high in windshield so figures stay crisp */}
      <LandBloom at={landAt} length={26} x={560} y={620} color={t.lampGlow} strength={0.52} />
    </CineScene>
  );
};
