import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { BusSeat, OverheadRack, TicketPouchPin } from "../art/BusProps";
import { Figure, pose, REST_L } from "../art/Kit";
import { CineScene, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt, type DepthKey } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { ramp, sceneClock, sceneKeys } from "../timing";

const SCENE_ID = "S01_Hook_DuaBus";
const SCENE = spec.scenes[0];
const KEYS = sceneKeys(SCENE_ID) as DepthKey[];
const CLOCK = sceneClock(SCENE_ID);
const ANCHOR = SCENE.anchor;
const LIGHTING = SCENE.lighting as unknown as SceneLighting;

export const S01HookDuaBus: React.FC = () => {
  const frame = useCurrentFrame();
  const absFrame = SCENE.startFrame + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const tarnoTheme = makeFigureTheme(t, { shirt: t.tarnoShirt, trousers: t.darkTrousers });
  const crewOneTheme = makeFigureTheme(t, { shirt: t.crewOther, trousers: t.darkTrousers });

  const fEmpat = CLOCK.word("empat");
  const fDua = CLOCK.word("dua");
  const fDepan = CLOCK.word("depan");

  // Pak Tarno gently lifts his right hand to tidy the folded sarungs on the upper rack, then gestures to the 2 open seats
  const tarnoHandR = pose(
    frame,
    [
      [0, { x: 112, y: -545 }],
      [fEmpat, { x: 108, y: -565 }],
      [fDua, { x: 122, y: -335 }],
      [fDepan, { x: 98, y: -315 }],
    ],
    18
  );
  const tarnoHandL = pose(
    frame,
    [
      [0, REST_L],
      [fEmpat, { x: -84, y: -460 }],
      [fDua, { x: -90, y: -310 }],
    ],
    18
  );

  // Bus 1 conductor waves passengers on gently
  const waveAngle = Math.sin(frame * 0.14) * 20;
  const crewHandR = { x: 132 + waveAngle * 0.45, y: -485 - Math.abs(waveAngle) * 0.4 };

  // Blinking amber turn signal & subtle exhaust drift
  const blinkerOn = Math.sin(frame * 0.28) > 0 ? 0.95 : 0.22;
  const rackGlow = 0.5 + 0.45 * ramp(frame, fEmpat - 10, 22);
  const frontHighlight = ramp(frame, fDepan - 8, 22);

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.1}>
        {/* Plane 1 (k=40): Night sky */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s01-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={mixHex(t.panel, t.sky, 0.35)} />
              <stop offset="55%" stopColor={t.sky} />
              <stop offset="100%" stopColor={mixHex(t.sky, t.horizon, 0.42)} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s01-sky)" />
          {/* Soft drifting night clouds */}
          <g opacity={0.18}>
            <ellipse cx={160 + (frame * 0.35) % 600} cy={360} rx={240} ry={46} fill={t.horizon} />
            <ellipse cx={820 + (frame * 0.25) % 500} cy={430} rx={210} ry={38} fill={t.horizon} />
          </g>
        </DepthPlane>

        {/* Plane 2 (k=5.0): Far terminal canopy, departure board & edge trees */}
        <DepthPlane k={5.0}>
          <TexOver
            layers={["stucco", "slab"]}
            shape={<rect x={-320} y={520} width={1740} height={260} fill={t.canopyRoof} stroke={t.outline} strokeWidth={4} />}
          />
          <rect x={-320} y={500} width={1740} height={36} fill={mixHex(t.canopyRoof, t.text, 0.16)} stroke={t.outline} strokeWidth={4} />
          {/* Distant illuminated terminal sign */}
          <rect x={370} y={562} width={340} height={58} rx={12} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
          <text x={540} y={601} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={28} fill={t.accent}>
            TERMINAL MALAM
          </text>
          {/* Trees along far terminal fence */}
          <Sway x={-60} y={810} amp={2.2} period={110} seed={1}>
            <Foliage cx={-60} cy={720} r={115} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
          <Sway x={1120} y={810} amp={2.4} period={120} seed={4}>
            <Foliage cx={1120} cy={715} r={120} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3 (k=2.0): Terminal concrete pillars, distant wooden bench & lamps */}
        <DepthPlane k={2.0}>
          {/* Ground platform */}
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-380} y={960} width={1860} height={640} fill={t.asphaltNight} />}
          />
          {/* Concrete pillars (positioned clear of centered TERMINAL MALAM sign) */}
          {[40, 290, 790, 1040].map((px) => (
            <g key={px}>
              <TexOver
                layers={["plaster"]}
                shape={<rect x={px - 28} y={480} width={56} height={540} fill={t.terminalWall} stroke={t.outline} strokeWidth={4} />}
              />
              {/* Overhead terminal lamp fixture */}
              <rect x={px - 52} y={536} width={104} height={16} rx={6} fill={t.lampGlow} stroke={t.outline} strokeWidth={3} opacity={0.85} />
            </g>
          ))}
          {/* Wooden waiting bench between pillars */}
          <TexOver
            layers={["wood"]}
            shape={<rect x={440} y={920} width={200} height={24} rx={6} fill={t.woodRack} stroke={t.outline} strokeWidth={3.5} />}
          />
          <rect x={456} y={944} width={14} height={44} fill={t.woodDark} stroke={t.outline} strokeWidth={3} />
          <rect x={610} y={944} width={14} height={44} fill={t.woodDark} stroke={t.outline} strokeWidth={3} />
        </DepthPlane>

        {/* Plane 4 (k=1.25): Two side-by-side intercity night buses */}
        <DepthPlane k={1.25}>
          {/* LEFT: BUS 1 — crowded up to the aisle (neutral, working normally) */}
          <g transform="translate(80 650)">
            {/* Bus 1 body */}
            <TexOver
              layers={["plaster"]}
              shape={<rect x={-160} y={0} width={520} height={356} rx={28} fill={t.busBodyOther} stroke={t.outline} strokeWidth={5} />}
            />
            <rect x={-160} y={226} width={520} height={32} fill={mixHex(t.busBodyOther, t.text, 0.25)} stroke={t.outline} strokeWidth={3} />
            {/* Crowded windows */}
            {[-125, 22, 168].map((wx, idx) => (
              <g key={wx}>
                <rect x={wx} y={48} width={132} height={148} rx={12} fill={mixHex(t.panel, t.horizon, 0.22)} stroke={t.outline} strokeWidth={4} />
                {/* Silhouettes of passengers packed in seats & standing aisle */}
                {[28, 66, 102].map((sx, sIdx) => (
                  <g key={sx} opacity={0.82}>
                    <circle cx={wx + sx} cy={104 + ((idx + sIdx) % 2) * 10} r={16} fill={t.passengerMuted} stroke={t.outline} strokeWidth={2.5} />
                    <rect x={wx + sx - 17} y={122 + ((idx + sIdx) % 2) * 8} width={34} height={68} rx={12} fill={mixHex(t.passengerMuted, t.panel, 0.35)} stroke={t.outline} strokeWidth={2.5} />
                  </g>
                ))}
              </g>
            ))}
            {/* Bus 1 label sign (untextured) */}
            <rect x={28} y={-44} width={144} height={42} rx={10} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
            <text x={100} y={-14} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.text}>
              BUS 1
            </text>
            {/* Wheels */}
            <circle cx={-30} cy={356} r={46} fill={t.panel} stroke={t.outline} strokeWidth={5} />
            <circle cx={-30} cy={356} r={18} fill={t.metalRail} stroke={t.outline} strokeWidth={3} />
            <circle cx={260} cy={356} r={46} fill={t.panel} stroke={t.outline} strokeWidth={5} />
            <circle cx={260} cy={356} r={18} fill={t.metalRail} stroke={t.outline} strokeWidth={3} />
            {/* Blinking turn signal */}
            <circle cx={344} cy={292} r={12} fill={t.accent} opacity={blinkerOn} stroke={t.outline} strokeWidth={2.5} />
          </g>

          {/* RIGHT: BUS 2 (Pak Tarno's bus) — warm yellow cabin with 4 sarungs on overhead rack + 2 empty seats near door */}
          <g transform="translate(565 650)">
            {/* Bus 2 body */}
            <TexOver
              layers={["plaster"]}
              shape={<rect x={0} y={0} width={560} height={356} rx={28} fill={t.busBodyBlue} stroke={t.outline} strokeWidth={5} />}
            />
            <rect x={0} y={232} width={560} height={30} fill={t.busStripeAmber} stroke={t.outline} strokeWidth={3} />
            {/* Large cutaway cabin window revealing warm yellow interior */}
            <rect x={28} y={34} width={412} height={182} rx={16} fill={mixHex(t.busInteriorWall, t.lampGlow, 0.45)} stroke={t.outline} strokeWidth={4.5} />
            {/* Warm cabin interior ceiling glow */}
            <rect x={140} y={40} width={180} height={14} rx={6} fill={t.lampGlow} opacity={0.9 * rackGlow} />
            {/* Fabric curtain at window edge */}
            <TexOver
              layers={["fabric"]}
              shape={<path d="M32 38 L70 38 Q62 126 52 212 L32 212 Z" fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
            />
            {/* Overhead wooden rack with 4 neatly folded plaid sarungs */}
            <g transform="translate(52 88) scale(0.84)">
              <OverheadRack t={t} x={0} y={0} width={410} sarungCount={4} clean={frontHighlight > 0.5} />
            </g>
            {/* 2 empty reserved vinyl seats near the bus door */}
            <g transform="translate(158 210) scale(0.58)">
              <BusSeat t={t} x={0} y={0} />
              <BusSeat t={t} x={152} y={0} />
            </g>
            {/* Open bus door frame */}
            <rect x={452} y={46} width={84} height={290} rx={10} fill={mixHex(t.panel, t.lampGlow, 0.28)} stroke={t.outline} strokeWidth={4.5} />
            <line x1={494} y1={52} x2={494} y2={330} stroke={t.metalRail} strokeWidth={6} />
            {/* Bus 2 label sign (untextured) */}
            <rect x={156} y={-44} width={156} height={42} rx={10} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
            <text x={234} y={-14} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.accent}>
              BUS 2
            </text>
            {/* Wheels */}
            <circle cx={116} cy={356} r={46} fill={t.panel} stroke={t.outline} strokeWidth={5} />
            <circle cx={116} cy={356} r={18} fill={t.metalRail} stroke={t.outline} strokeWidth={3} />
            <circle cx={402} cy={356} r={46} fill={t.panel} stroke={t.outline} strokeWidth={5} />
            <circle cx={402} cy={356} r={18} fill={t.metalRail} stroke={t.outline} strokeWidth={3} />
            {/* Subtle warm highlight badge on reserved seat when narrating future */}
            {frontHighlight > 0.02 && (
              <circle cx={206} cy={176} r={42 * frontHighlight} fill={t.lampGlow} opacity={0.35 * frontHighlight} />
            )}
          </g>
        </DepthPlane>

        {/* Plane 5 (k=1.0): Characters — Bus 1 conductor on left, Pak Tarno on right */}
        <DepthPlane k={1.0}>
          {/* Bus 1 conductor beside left bus door */}
          <Figure
            t={crewOneTheme}
            kind="mas"
            x={392}
            y={1048}
            scale={0.44}
            tilt={-3}
            look={-0.3}
            handL={REST_L}
            handR={crewHandR}
            pin={<TicketPouchPin t={t} />}
          />
          {/* Pak Tarno beside Bus 2 open door / window */}
          <Figure
            t={tarnoTheme}
            kind="mas"
            x={728}
            y={1048}
            scale={0.46}
            tilt={interpolate(frame, [fEmpat - 10, fEmpat + 18], [0, -6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            look={-0.25}
            handL={tarnoHandL}
            handR={tarnoHandR}
            pin={<TicketPouchPin t={t} />}
          />
          {/* Ambient moths & night air dust around lamps */}
          <Motes x={120} y={480} w={860} h={420} count={18} color={t.lampGlow} size={3.2} seed={11} opacity={0.55} />
        </DepthPlane>

        {/* Plane 6 (k=0.62): Foreground tarmac, curb & terminal waiting bench edge filling lower third */}
        <DepthPlane k={0.62} blur={2.0}>
          <TexOver
            layers={["patches", "stone"]}
            shape={<rect x={-320} y={1145} width={1740} height={860} fill={mixHex(t.asphaltNight, t.panel, 0.28)} stroke={t.outline} strokeWidth={4} />}
          />
          {/* Yellow terminal lane stripe */}
          <rect x={-220} y={1205} width={1520} height={18} fill={t.busStripeAmber} opacity={0.55} />
          {/* Concrete sidewalk curb at bottom */}
          <TexOver
            layers={["stone"]}
            shape={<rect x={-300} y={1490} width={1700} height={460} fill={t.curbStone} stroke={t.outline} strokeWidth={5} />}
          />
          {/* Foreground terminal grass tuft & bench corner */}
          <GrassTuft x={-40} y={1515} fill={t.foliageGreen} stroke={t.outline} blades={5} width={180} height={130} seed={3} />
          <TexOver
            layers={["wood"]}
            shape={<rect x={820} y={1440} width={340} height={58} rx={12} fill={t.woodRack} stroke={t.outline} strokeWidth={4.5} />}
          />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
