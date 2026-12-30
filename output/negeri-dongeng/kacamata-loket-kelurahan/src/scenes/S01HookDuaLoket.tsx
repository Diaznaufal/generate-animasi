import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import { Figure, REST_L } from "../art/Kit";
import { FormSheet, LoketSign, PenCup, ReadingGlasses } from "../art/Props";
import { CineScene, type CineKey, type SceneLighting } from "../kit/cinema/Cinema";
import { DepthPlane, DepthStage, Motes, Sway, depthCameraAt } from "../kit/cinema/DepthStage";
import { Foliage, TexOver } from "../kit/cinema/Texture";
import { makeFigureTheme, mixHex, themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

const SCENE = spec.scenes[0];
const KEYS = SCENE.cameraKeys as CineKey[];
const LIGHTING = SCENE.lighting as SceneLighting;
const ANCHOR = SCENE.anchor;

export const S01HookDuaLoket: React.FC = () => {
  const frame = useCurrentFrame();
  const clock = sceneClock(SCENE.id);
  const absFrame = clock.start + frame;
  const t = themeAt(absFrame);
  const cam = depthCameraAt(KEYS, frame, { drift: SCENE.drift, impacts: SCENE.impacts });

  const slideFrame = clock.word("menggeser");
  const glassesFrame = clock.word("dua");
  const leapFrame = clock.word("Lima");

  const formSlide = ramp(frame, slideFrame - 6, 18);
  const glassesSet = ramp(frame, glassesFrame - 8, 20);
  const glint = Math.sin(frame * 0.14) * 0.5 + 0.5;
  const futureGlow = ramp(frame, leapFrame - 4, 24);

  const clerkOneTheme = makeFigureTheme(t, { shirt: t.clerkOther, trousers: t.darkTrousers });
  const harisTheme = makeFigureTheme(t, { shirt: t.harisUniform, trousers: t.darkTrousers });

  // Clerk 1 quick hand pushing form forward
  const clerkHandR = { x: 80 + formSlide * 46, y: -292 - formSlide * 10 };
  // Pak Haris gently placing the two pairs of reading glasses in front of the glass slot
  const harisHandL = { x: -72 - glassesSet * 18, y: -290 - Math.sin(glassesSet * Math.PI) * 26 };
  const harisHandR = { x: 74 + glassesSet * 14, y: -286 - Math.sin(glassesSet * Math.PI) * 22 };

  return (
    <CineScene keys={KEYS} lighting={LIGHTING} camera={{ drift: SCENE.drift, impacts: SCENE.impacts }}>
      <DepthStage keys={KEYS} anchor={ANCHOR} cam={cam} dof={1.15}>
        {/* Plane 1: Outside morning sky (k=40) */}
        <DepthPlane k={40}>
          <defs>
            <linearGradient id="s01-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={t.sky} />
              <stop offset="0.65" stopColor={t.horizon} />
              <stop offset="1" stopColor={t.wallOld} />
            </linearGradient>
          </defs>
          <rect x={-500} y={-400} width={2200} height={2600} fill="url(#s01-sky)" />
          {/* soft morning clouds drifting past window */}
          <g opacity={0.55} transform={`translate(${(frame * 0.4) % 420 - 120} 0)`}>
            <ellipse cx={260} cy={430} rx={130} ry={34} fill={t.text} />
            <ellipse cx={790} cy={380} rx={160} ry={38} fill={t.text} />
          </g>
        </DepthPlane>

        {/* Plane 2: Outside kelurahan courtyard trees & gate roof (k=5.0) */}
        <DepthPlane k={5.0}>
          <path d="M-200 660 L1280 660 L1280 1120 L-200 1120 Z" fill={mixHex(t.ground, t.sky, 0.35)} />
          <Sway x={190} y={760} amp={2.2} period={110} seed={1}>
            <Foliage cx={190} cy={610} r={115} fill={t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={1} />
          </Sway>
          <Sway x={920} y={760} amp={2.4} period={125} seed={4}>
            <Foliage cx={920} cy={590} r={130} fill={mixHex(t.foliageGreen, t.sky, 0.15)} stroke={t.outline} strokeWidth={4} seed={4} />
          </Sway>
        </DepthPlane>

        {/* Plane 3: Old kelurahan interior back wall, window & curtains (k=2.0) */}
        <DepthPlane k={2.0}>
          {/* Back plaster wall with real window cutout on left & right */}
          <TexOver
            shape={
              <path
                d="M-300 -100 H1380 V1420 H-300 Z M60 320 H340 V680 H60 Z M760 320 H1020 V680 H760 Z"
                fillRule="evenodd"
                fill={t.wallOld}
                stroke={t.outline}
                strokeWidth={t.strokeEnvironment}
              />
            }
            layers={["plaster", "stucco"]}
            seed={10}
          />
          {/* Window frames */}
          {[60, 760].map((wx, idx) => (
            <g key={wx}>
              <TexOver
                shape={<rect x={wx} y={320} width={idx === 0 ? 280 : 260} height={360} fill="none" stroke={t.woodDark} strokeWidth={14} />}
                layers={["woodV"]}
                seed={12 + idx}
              />
              <line x1={wx + (idx === 0 ? 140 : 130)} y1={320} x2={wx + (idx === 0 ? 140 : 130)} y2={680} stroke={t.woodDark} strokeWidth={8} />
              <line x1={wx} y1={500} x2={wx + (idx === 0 ? 280 : 260)} y2={500} stroke={t.woodDark} strokeWidth={8} />
              {/* Swaying office curtains */}
              <Sway x={wx + 12} y={326} amp={2} period={95} seed={idx + 3}>
                <TexOver
                  shape={<path d={`M${wx + 4} 326 H${wx + 66} Q${wx + 44} 510 ${wx + 58} 674 H${wx + 4} Z`} fill={t.curtainCloth} stroke={t.outline} strokeWidth={3} />}
                  layers={["fabric"]}
                  seed={20 + idx}
                />
              </Sway>
            </g>
          ))}
          {/* Hanging lamps above counters */}
          {[370, 700].map((lx, idx) => (
            <g key={lx}>
              <line x1={lx} y1={140} x2={lx} y2={490} stroke={t.outline} strokeWidth={4} />
              <path d={`M${lx - 46} 525 Q${lx} 475 ${lx + 46} 525 Z`} fill={idx === 1 ? t.accent : t.panel} stroke={t.outline} strokeWidth={4} />
              <circle cx={lx} cy={530} r={14} fill={t.lampGlow} opacity={idx === 1 ? 0.95 : 0.6} />
            </g>
          ))}
          {/* Untagged crisp counter signs */}
          <LoketSign t={t} x={355} y={625} text="LOKET 1" />
          <LoketSign t={t} x={720} y={625} text="LOKET 2" highlight />
          {/* Service hall tiled back floor behind counters */}
          <TexOver
            shape={<rect x={-300} y={1080} width={1680} height={500} fill={t.tileFloor} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={31}
          />
          <Motes x={120} y={360} w={840} h={520} count={26} color={t.lampGlow} size={3.6} opacity={0.65} seed={2} />
        </DepthPlane>

        {/* Plane 4: Actors standing behind the glass loket partitions (k=1.05 slightly behind glass, k=1.0) */}
        <DepthPlane k={1.0}>
          {/* Clerk 1 on left behind Loket 1 */}
          <Figure
            t={clerkOneTheme}
            kind="mas"
            x={355}
            y={1145}
            scale={0.62}
            tilt={-3}
            lean={2}
            handL={REST_L}
            handR={clerkHandR}
            holdR={<FormSheet t={t} x={24} y={8} scale={0.65} rotate={-6} stamped />}
          />
          {/* Pak Haris on right behind Loket 2 */}
          <Figure
            t={harisTheme}
            kind="mas"
            x={715}
            y={1145}
            scale={0.64}
            tilt={interpolate(glassesSet, [0, 1], [4, -4])}
            lean={-3}
            handL={harisHandL}
            handR={harisHandR}
          />
        </DepthPlane>

        {/* Plane 5: Dual Loket Counters, Glass Partitions & Key Props (k=1.25) */}
        <DepthPlane k={1.25}>
          {/* Glass partitions with open bottom slots */}
          <rect x={140} y={670} width={410} height={240} rx={8} fill={t.glassPane} fillOpacity={0.34} stroke={t.woodDark} strokeWidth={10} />
          <rect x={555} y={670} width={400} height={240} rx={8} fill={t.glassPane} fillOpacity={0.34} stroke={t.woodDark} strokeWidth={10} />
          {/* Glass reflection streaks */}
          <path d="M190 700 L250 870 M610 700 L665 870 M860 700 L900 830" stroke={t.glassShine} strokeWidth={8} opacity={0.45} strokeLinecap="round" />
          {/* Service pass-through arch slots */}
          <path d="M290 910 Q355 855 420 910 Z" fill={t.panel} opacity={0.28} stroke={t.woodDark} strokeWidth={5} />
          <path d="M645 910 Q715 855 785 910 Z" fill={t.panel} opacity={0.28} stroke={t.woodDark} strokeWidth={5} />
          {/* Wooden counter tabletop */}
          <TexOver
            shape={<rect x={110} y={908} width={865} height={38} rx={6} fill={t.woodCounter} stroke={t.outline} strokeWidth={4.5} />}
            layers={["wood"]}
            seed={35}
          />
          {/* Wooden lower counter cabinet */}
          <TexOver
            shape={<rect x={125} y={946} width={835} height={230} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />}
            layers={["woodV"]}
            seed={36}
          />
          {/* Center vertical divider pillar */}
          <TexOver
            shape={<rect x={538} y={655} width={28} height={520} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
            layers={["woodV"]}
            seed={37}
          />

          {/* LOKET 1 Props: stack of blank forms + sliding form + red stamp */}
          <FormSheet t={t} x={235} y={885} scale={0.55} rotate={-4} />
          <FormSheet t={t} x={355 + formSlide * 24} y={908 + formSlide * 14} scale={0.62} rotate={8 - formSlide * 5} stamped />
          <rect x={445} y={886} width={44} height={22} rx={5} fill={t.stampRed} stroke={t.outline} strokeWidth={3.5} />

          {/* LOKET 2 Props (Pak Haris): 2 pairs of reading glasses + blue pen cup */}
          <PenCup t={t} x={845} y={908} scale={0.85} />
          <ReadingGlasses
            t={t}
            x={658}
            y={900 - (1 - glassesSet) * 18}
            scale={0.78}
            rotate={-4}
            glint={glint}
          />
          <ReadingGlasses
            t={t}
            x={758}
            y={902 - (1 - glassesSet) * 14}
            scale={0.78}
            rotate={5}
            warmFrame
            glint={glint}
          />

          {/* Subtle golden future echo halo over counter row at "Lima belas tahun kemudian..." */}
          {futureGlow > 0.01 && (
            <g opacity={futureGlow * 0.85} transform={`scale(${0.92 + pop(frame, leapFrame) * 0.08})`}>
              <rect x={600} y={860} width={215} height={74} rx={18} fill="none" stroke={t.accent} strokeWidth={5} strokeDasharray="12 8" />
            </g>
          )}
        </DepthPlane>

        {/* Plane 6: Foreground waiting bench & hall floor filling lower third (k=0.62) */}
        <DepthPlane k={0.62} blur={2.2}>
          <TexOver
            shape={<rect x={-300} y={1340} width={1680} height={680} fill={mixHex(t.tileFloor, t.woodDark, 0.22)} stroke={t.outline} strokeWidth={4} />}
            layers={["patches", "stone"]}
            seed={40}
          />
          {/* Waiting bench backrest & seat in bottom-left and bottom-right corners (outside caption band) */}
          <TexOver
            shape={<rect x={-40} y={1330} width={350} height={240} rx={18} fill={t.benchSeat} stroke={t.outline} strokeWidth={5} />}
            layers={["wood"]}
            seed={42}
          />
          <TexOver
            shape={<rect x={770} y={1345} width={350} height={225} rx={18} fill={t.benchSeat} stroke={t.outline} strokeWidth={5} />}
            layers={["wood"]}
            seed={43}
          />
          {/* Citizen plastic folder resting on left bench */}
          <rect x={60} y={1308} width={135} height={26} rx={6} fill={t.accent2} stroke={t.outline} strokeWidth={4} />
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
