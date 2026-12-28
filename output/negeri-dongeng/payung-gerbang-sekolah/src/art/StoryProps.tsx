import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { Birds, Sway, flicker } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Atmospheric sky plane for all 5 scenes (rain overcast, dusk, storm night, golden morning). */
export const StorySky: React.FC<{
  t: Theme;
  mode: "rain" | "dusk" | "night" | "morning";
  sunX?: number;
  sunY?: number;
  birds?: boolean;
}> = ({ t, mode, sunX = 240, sunY = 440, birds = false }) => {
  const frame = useCurrentFrame();
  const gid = useId().replace(/:/g, "");
  const topCol =
    mode === "night"
      ? mixHex(t.panel, t.sky, 0.35)
      : mode === "dusk"
        ? mixHex(t.panel, t.sky, 0.55)
        : mode === "rain"
          ? mixHex(t.sky, t.panel, 0.32)
          : mixHex(t.sky, t.horizon, 0.25);
  const botCol =
    mode === "night"
      ? mixHex(t.sky, t.panel, 0.4)
      : mode === "dusk"
        ? mixHex(t.horizon, t.panel, 0.45)
        : mode === "rain"
          ? mixHex(t.horizon, t.rainStreak, 0.42)
          : t.horizon;

  const cloudColor = mode === "morning" ? t.text : mode === "rain" ? mixHex(t.rainStreak, t.panel, 0.35) : mixHex(t.sky, t.panel, 0.45);
  const drift = (frame * 0.45) % 1400;

  return (
    <g>
      <defs>
        <linearGradient id={`sky-${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topCol} />
          <stop offset="100%" stopColor={botCol} />
        </linearGradient>
        <radialGradient id={`sun-${gid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={t.accent} stopOpacity={mode === "morning" ? 0.92 : 0.35} />
          <stop offset="100%" stopColor={t.accent} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-200} width={1680} height={2320} fill={`url(#sky-${gid})`} />
      {mode === "morning" && (
        <>
          <circle cx={sunX} cy={sunY} r={240} fill={`url(#sun-${gid})`} />
          <circle cx={sunX} cy={sunY} r={54} fill={t.text} opacity={0.85} />
        </>
      )}
      {[0, 1, 2, 3].map((i) => {
        const cx = ((i * 390 + drift) % 1560) - 220;
        const cy = 220 + (i % 3) * 115;
        const s = 0.8 + (i % 2) * 0.35;
        return (
          <g key={i} transform={`translate(${cx.toFixed(1)} ${cy}) scale(${s})`} opacity={mode === "morning" ? 0.52 : 0.42}>
            <ellipse cx={0} cy={0} rx={120} ry={34} fill={cloudColor} />
            <ellipse cx={-56} cy={8} rx={72} ry={26} fill={cloudColor} />
            <ellipse cx={64} cy={10} rx={82} ry={24} fill={cloudColor} />
          </g>
        );
      })}
      {birds && <Birds x={80} y={240} w={920} h={240} count={5} size={13} color={t.panel} speed={1.3} seed={7} />}
    </g>
  );
};

/** Deterministic slanted rain or shimmering golden morning drizzle. */
export const RainCurtain: React.FC<{
  t: Theme;
  count?: number;
  slant?: number;
  speed?: number;
  opacity?: number;
  golden?: boolean;
  boundsY?: [number, number];
}> = ({ t, count = 48, slant = -14, speed = 26, opacity = 0.52, golden = false, boundsY = [-100, 1960] }) => {
  const frame = useCurrentFrame();
  const [y0, y1] = boundsY;
  const span = y1 - y0;
  const col = golden ? t.accent : t.rainStreak;
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const seedX = ((i * 197 + 73) % 1340) - 130;
        const seedY = (i * 311) % span;
        const len = golden ? 20 + (i % 4) * 7 : 38 + (i % 5) * 12;
        const y = y0 + ((seedY + frame * speed * (0.8 + (i % 3) * 0.16)) % span);
        const x = seedX + ((y - y0) / span) * slant * 5;
        return (
          <line
            key={i}
            x1={x.toFixed(1)}
            y1={y.toFixed(1)}
            x2={(x + slant * 0.45).toFixed(1)}
            y2={(y + len).toFixed(1)}
            stroke={col}
            strokeWidth={golden ? 2.4 : 2.8}
            strokeLinecap="round"
            opacity={0.35 + (i % 4) * 0.16}
          />
        );
      })}
    </g>
  );
};

/** Expanding rain puddle ripples on wet schoolyard or alley pavement. */
export const PuddleRipples: React.FC<{ t: Theme; points: [number, number][]; golden?: boolean }> = ({ t, points, golden = false }) => {
  const frame = useCurrentFrame();
  const col = golden ? t.accent : t.rainStreak;
  return (
    <g>
      {points.map(([x, y], i) => {
        const p = ((frame + i * 17) % 42) / 42;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={10 + p * 54}
            ry={3 + p * 14}
            fill="none"
            stroke={col}
            strokeWidth={2.5}
            opacity={(1 - p) * 0.65}
          />
        );
      })}
    </g>
  );
};

/** Signature prop: colorful patched umbrella wrapped with black duct tape (open, closed, or torn). */
export const TapedUmbrella: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  color: string;
  open?: boolean;
  torn?: boolean;
}> = ({ t, x, y, scale = 1, rotate = 0, color, open = true, torn = false }) => {
  const sw = t.strokeEnvironment;
  const shade = mixHex(color, t.outline, 0.22);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {open ? (
        <>
          {/* Wooden shaft & curved J-handle */}
          <path d="M0 -86 L0 94 Q0 116 18 116 Q32 116 32 100" fill="none" stroke={t.outline} strokeWidth={11} strokeLinecap="round" />
          <path d="M0 -86 L0 94 Q0 116 18 116 Q32 116 32 100" fill="none" stroke={t.shedWood} strokeWidth={5.5} strokeLinecap="round" />
          {/* Black duct-tape patch wrapping shaft */}
          <rect x={-7} y={12} width={14} height={24} rx={3} fill={t.ductTape} stroke={t.outline} strokeWidth={2.5} />
          <line x1={-6} y1={20} x2={6} y2={23} stroke={t.textSoft} strokeWidth={1.6} opacity={0.4} />
          {/* Canopy dome */}
          {torn ? (
            <>
              <path
                d="M-112 -4 Q-82 -88 0 -86 Q62 -86 96 -34 L72 -18 L86 4 Q48 -14 26 -4 Q0 -18 -26 -4 Q-68 -20 -112 -4 Z"
                fill={color}
                stroke={t.outline}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              {/* Torn dangling fabric flap */}
              <path
                d="M72 -18 L108 16 L84 26 L68 -4 Z"
                fill={shade}
                stroke={t.outline}
                strokeWidth={sw * 0.85}
                strokeLinejoin="round"
              />
              {/* Bent exposed rib */}
              <path d="M20 -70 L84 -16 L112 22" fill="none" stroke={t.outline} strokeWidth={3.5} strokeLinecap="round" />
            </>
          ) : (
            <>
              <path
                d="M-118 -4 Q-88 -90 0 -88 Q88 -90 118 -4 Q80 -22 44 -4 Q0 -24 -44 -4 Q-80 -22 -118 -4 Z"
                fill={color}
                stroke={t.outline}
                strokeWidth={sw}
                strokeLinejoin="round"
              />
              <path d="M-44 -4 Q-26 -72 0 -88 Q26 -72 44 -4" fill="none" stroke={shade} strokeWidth={3.2} />
            </>
          )}
          {/* Duct tape patches on canopy */}
          <g transform="translate(-44 -48) rotate(-18)">
            <rect x={-20} y={-8} width={40} height={16} rx={3} fill={t.ductTape} stroke={t.outline} strokeWidth={2.2} />
            <line x1={-15} y1={0} x2={15} y2={0} stroke={t.textSoft} strokeWidth={1.6} opacity={0.35} />
          </g>
          <g transform="translate(36 -38) rotate(22)">
            <rect x={-16} y={-7} width={32} height={14} rx={3} fill={t.ductTape} stroke={t.outline} strokeWidth={2.2} />
          </g>
          {/* Top tip */}
          <line x1={0} y1={-88} x2={0} y2={-106} stroke={t.outline} strokeWidth={5.5} strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* Closed rolled umbrella standing vertically */}
          <line x1={0} y1={-110} x2={0} y2={106} stroke={t.outline} strokeWidth={8} strokeLinecap="round" />
          <path d="M-12 -84 L12 -84 L18 54 L-18 54 Z" fill={color} stroke={t.outline} strokeWidth={sw * 0.9} strokeLinejoin="round" />
          <rect x={-16} y={-14} width={32} height={15} rx={3} fill={t.ductTape} stroke={t.outline} strokeWidth={2.2} />
          <path d="M0 78 Q0 108 16 108 Q26 108 26 94" fill="none" stroke={t.outline} strokeWidth={9} strokeLinecap="round" />
          <path d="M0 78 Q0 108 16 108 Q26 108 26 94" fill="none" stroke={t.shedWood} strokeWidth={4.5} strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

/** Big bucket overflowing with 20 colorful duct-taped umbrellas + clean untextured "20" label. */
export const UmbrellaBucket: React.FC<{ t: Theme; x: number; y: number; scale?: number; showNumber?: boolean }> = ({
  t,
  x,
  y,
  scale = 1,
  showNumber = true,
}) => {
  const palette = [t.umbrellaRed, t.umbrellaTeal, t.umbrellaOchre, t.umbrellaSage, t.accent2];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Cluster of 11 visible umbrellas packed in bucket representing the 20 patched umbrellas */}
      {[-44, -34, -24, -15, -6, 3, 12, 22, 32, 42].map((ox, i) => (
        <TapedUmbrella
          key={i}
          t={t}
          x={ox}
          y={-64 - (i % 3) * 12}
          scale={0.72}
          rotate={-18 + i * 4.1}
          color={palette[i % palette.length]}
          open={false}
        />
      ))}
      {/* Plastic tub / bucket body */}
      <path
        d="M-64 -24 L64 -24 L50 86 Q0 96 -50 86 Z"
        fill={t.bucketBlue}
        stroke={t.outline}
        strokeWidth={t.strokeEnvironment}
        strokeLinejoin="round"
      />
      <ellipse cx={0} cy={-24} rx={66} ry={14} fill={mixHex(t.bucketBlue, t.outline, 0.25)} stroke={t.outline} strokeWidth={t.strokeEnvironment} />
      {/* Untextured clean number tag "20" */}
      {showNumber && (
        <g>
          <rect x={-32} y={10} width={64} height={46} rx={12} fill={t.panel} stroke={t.accent} strokeWidth={3} />
          <text x={0} y={44} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={32}>
            20
          </text>
        </g>
      )}
    </g>
  );
};

/** Far kampung houses + schoolyard trees (Set A & C background plane). */
export const FarKampungPlane: React.FC<{ t: Theme; yBase?: number; dark?: boolean }> = ({ t, yBase = 1040, dark = false }) => {
  const houseCol = dark ? mixHex(t.panel, t.alleyWall, 0.28) : mixHex(t.alleyWall, t.sky, 0.25);
  const roofCol = dark ? mixHex(t.panel, t.roofTile, 0.32) : mixHex(t.roofTile, t.sky, 0.2);
  const treeCol = dark ? mixHex(t.panel, t.foliageGreen, 0.45) : t.foliageGreen;
  return (
    <g>
      {/* Far trees with storybook Foliage */}
      <Sway x={150} y={yBase} amp={1.8} period={110} seed={1}>
        <Foliage cx={150} cy={yBase - 140} r={118} fill={treeCol} />
      </Sway>
      <Sway x={920} y={yBase} amp={2.2} period={95} seed={4}>
        <Foliage cx={920} cy={yBase - 165} r={130} fill={mixHex(treeCol, t.outline, 0.12)} />
      </Sway>
      {/* Distant neighborhood roofs */}
      {[
        { x: -120, w: 260, h: 165 },
        { x: 180, w: 240, h: 145 },
        { x: 460, w: 280, h: 160 },
        { x: 780, w: 260, h: 155 },
        { x: 1020, w: 220, h: 170 },
      ].map((b, i) => (
        <g key={i}>
          <TexOver
            shape={<rect x={b.x} y={yBase - b.h} width={b.w} height={b.h + 180} fill={houseCol} stroke={t.outline} strokeWidth={3} />}
            layers={["stucco"]}
          />
          <polygon
            points={`${b.x - 16},${yBase - b.h} ${b.x + b.w / 2},${yBase - b.h - 72} ${b.x + b.w + 16},${yBase - b.h}`}
            fill={roofCol}
            stroke={t.outline}
            strokeWidth={3}
          />
        </g>
      ))}
    </g>
  );
};

/** Set A midground: Indonesian elementary school building, open iron gate, sheltering awning, and janitor shed doorway. */
export const SchoolGateWallPlane: React.FC<{
  t: Theme;
  showClock?: boolean;
  shedDoorOpen?: number;
}> = ({ t, showClock = false, shedDoorOpen = 1 }) => {
  const sw = t.strokeEnvironment;
  return (
    <g transform="translate(0 -125)">
      {/* Left sheltering awning roof over gate corridor */}
      <TexOver
        shape={<polygon points="-140,700 440,700 470,790 -140,790" fill={t.roofTile} stroke={t.outline} strokeWidth={sw} />}
        layers={["stone", "under"]}
      />
      {/* Left school boundary plaster wall */}
      <TexOver
        shape={<rect x={-140} y={790} width={330} height={470} fill={t.schoolWall} stroke={t.outline} strokeWidth={sw} />}
        layers={["plaster"]}
      />
      {/* Support pillars under left awning */}
      <TexOver
        shape={<rect x={160} y={790} width={32} height={470} fill={t.schoolWall} stroke={t.outline} strokeWidth={sw} />}
        layers={["plaster"]}
      />
      <TexOver
        shape={<rect x={410} y={790} width={30} height={470} fill={t.schoolWall} stroke={t.outline} strokeWidth={sw} />}
        layers={["plaster"]}
      />
      {/* Open iron school gate posts & bars (real opening in middle so far sky & trees show through!) */}
      <g>
        {[465, 505, 545, 585].map((gx) => (
          <line key={gx} x1={gx} y1={815} x2={gx} y2={1245} stroke={t.schoolGate} strokeWidth={7} strokeLinecap="round" />
        ))}
        <line x1={442} y1={850} x2={615} y2={850} stroke={t.schoolGate} strokeWidth={9} />
        <line x1={442} y1={1160} x2={615} y2={1160} stroke={t.schoolGate} strokeWidth={9} />
      </g>
      {/* Right janitor shed facade (textured plaster + wooden door + warm doorway lamp) */}
      <TexOver
        shape={<rect x={630} y={670} width={590} height={590} fill={t.schoolWall} stroke={t.outline} strokeWidth={sw} />}
        layers={["plaster", "slab"]}
      />
      <TexOver
        shape={<polygon points="605,672 1240,672 1240,596 635,596" fill={t.roof} stroke={t.outline} strokeWidth={sw} />}
        layers={["stone", "under"]}
      />
      {/* Shed doorway opening & wooden door */}
      <rect x={715} y={810} width={170} height={450} fill={mixHex(t.panel, t.shedWood, 0.35)} stroke={t.outline} strokeWidth={sw} />
      <g transform={`translate(715 810) scale(${(1 - shedDoorOpen * 0.65).toFixed(3)} 1)`}>
        <TexOver
          shape={<rect x={0} y={0} width={170} height={450} fill={t.shedWood} stroke={t.outline} strokeWidth={sw} />}
          layers={["woodV"]}
        />
        <circle cx={142} cy={230} r={8} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
      </g>
      {/* Fabric doormat at shed doorway */}
      <TexOver
        shape={<polygon points="695,1260 905,1260 925,1300 675,1300" fill={t.structure} stroke={t.outline} strokeWidth={3} />}
        layers={["fabric"]}
      />
      {/* Warm lamp above shed doorway */}
      <path d="M780 760 L820 760 L832 782 L768 782 Z" fill={t.panel} stroke={t.outline} strokeWidth={3} />
      <circle cx={800} cy={788} r={14} fill={t.accent} />

      {/* Corridor analog + digital clock 14.00 (untextured prop) */}
      {showClock && (
        <g transform="translate(310 740)">
          <circle cx={0} cy={0} r={54} fill={t.text} stroke={t.outline} strokeWidth={4.5} />
          <line x1={0} y1={0} x2={0} y2={-34} stroke={t.outline} strokeWidth={5} strokeLinecap="round" />
          <line x1={0} y1={0} x2={26} y2={-15} stroke={t.outline} strokeWidth={6} strokeLinecap="round" />
          <circle cx={0} cy={0} r={6} fill={t.accent2} />
          <rect x={-52} y={64} width={104} height={38} rx={10} fill={t.panel} stroke={t.accent} strokeWidth={3} />
          <text x={0} y={91} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={26}>
            14.00
          </text>
        </g>
      )}
    </g>
  );
};

/** Set A foreground plane (k=0.65): wet schoolyard pavement, curb, grass tufts filling lower third. */
export const WetYardForeground: React.FC<{ t: Theme; golden?: boolean }> = ({ t, golden = false }) => (
  <g>
    <TexOver
      shape={
        <rect
          x={-260}
          y={1125}
          width={1600}
          height={935}
          fill={golden ? mixHex(t.wetPavement, t.accent, 0.25) : t.wetPavement}
          stroke={t.outline}
          strokeWidth={t.strokeEnvironment}
        />
      }
      layers={["stone", "patches"]}
    />
    {/* Wet sheen puddle patches */}
    <ellipse cx={270} cy={1490} rx={170} ry={34} fill={golden ? t.accent : t.rainStreak} opacity={0.22} />
    <ellipse cx={820} cy={1560} rx={195} ry={40} fill={golden ? t.accent : t.rainStreak} opacity={0.2} />
    <PuddleRipples
      t={t}
      golden={golden}
      points={[
        [240, 1490],
        [780, 1555],
        [520, 1630],
      ]}
    />
    {/* Foreground curb & grass tufts filling lower third safely outside caption center */}
    <GrassTuft x={95} y={1760} fill={t.foliageGreen} />
    <GrassTuft x={985} y={1750} fill={t.foliageGreen} />
  </g>
);

/** Set B: Janitor shed back wall with real window opening, wooden umbrella rack, and hanging lamp. */
export const ShedBackWallPlane: React.FC<{ t: Theme; dim?: boolean; rackCount?: number }> = ({
  t,
  dim = false,
  rackCount = 7,
}) => {
  const frame = useCurrentFrame();
  const wallCol = dim ? mixHex(t.schoolWall, t.panel, 0.45) : mixHex(t.schoolWall, t.shedWood, 0.14);
  const fl = dim ? flicker(frame, 3, 0.12) : 1;
  const colors = [t.umbrellaRed, t.umbrellaTeal, t.umbrellaOchre, t.umbrellaSage, t.accent2];
  return (
    <g>
      {/* Back wall with real rectangular cutout for window (x: 110..420, y: 460..810) using 4 surrounding slabs */}
      <TexOver shape={<rect x={-220} y={-80} width={1520} height={540} fill={wallCol} />} layers={["plaster"]} />
      <TexOver shape={<rect x={-220} y={460} width={330} height={920} fill={wallCol} />} layers={["plaster"]} />
      <TexOver shape={<rect x={420} y={460} width={880} height={920} fill={wallCol} />} layers={["plaster"]} />
      <TexOver shape={<rect x={110} y={810} width={310} height={570} fill={wallCol} />} layers={["plaster"]} />

      {/* Wooden window frame with mullions */}
      <rect x={110} y={460} width={310} height={350} fill="none" stroke={t.shedWood} strokeWidth={18} />
      <rect x={110} y={460} width={310} height={350} fill="none" stroke={t.outline} strokeWidth={t.strokeEnvironment} />
      <line x1={265} y1={460} x2={265} y2={810} stroke={t.shedWood} strokeWidth={10} />
      <line x1={110} y1={635} x2={420} y2={635} stroke={t.shedWood} strokeWidth={10} />

      {/* Wooden wall rack holding patched umbrellas */}
      <TexOver
        shape={<rect x={510} y={590} width={450} height={28} rx={6} fill={t.shedWood} stroke={t.outline} strokeWidth={t.strokeEnvironment} />}
        layers={["wood"]}
      />
      {Array.from({ length: rackCount }, (_, i) => (
        <g key={i} transform={`translate(${545 + i * 62} 668)`}>
          <TexOver
            shape={<rect x={-12} y={-44} width={24} height={96} rx={6} fill={colors[i % colors.length]} stroke={t.outline} strokeWidth={3} />}
            layers={["fabric"]}
          />
          <rect x={-13} y={0} width={26} height={14} rx={2} fill={t.ductTape} />
        </g>
      ))}

      {/* Swaying hanging bulb over workbench */}
      <Sway x={540} y={140} amp={dim ? 2.4 : 1.2} period={120} seed={9}>
        <line x1={540} y1={140} x2={540} y2={395} stroke={t.outline} strokeWidth={5} />
        <path d="M500 395 L580 395 L605 432 L475 432 Z" fill={t.panel} stroke={t.outline} strokeWidth={4} />
        <circle cx={540} cy={440} r={20} fill={t.accent} opacity={fl} />
      </Sway>
    </g>
  );
};

/** Set B wooden workbench + cloth rag + foreground bucket rim. */
export const ShedWorkbenchLayer: React.FC<{ t: Theme; children?: React.ReactNode }> = ({ t, children }) => (
  <g transform="translate(0 -95)">
    {/* Workbench tabletop & legs */}
    <TexOver
      shape={<rect x={120} y={1020} width={840} height={58} rx={10} fill={t.shedWood} stroke={t.outline} strokeWidth={t.strokeEnvironment} />}
      layers={["wood"]}
    />
    <TexOver
      shape={<rect x={180} y={1078} width={46} height={360} fill={mixHex(t.shedWood, t.outline, 0.2)} stroke={t.outline} strokeWidth={t.strokeEnvironment} />}
      layers={["woodV"]}
    />
    <TexOver
      shape={<rect x={854} y={1078} width={46} height={360} fill={mixHex(t.shedWood, t.outline, 0.2)} stroke={t.outline} strokeWidth={t.strokeEnvironment} />}
      layers={["woodV"]}
    />
    {/* Woven work cloth draped on left corner of workbench */}
    <TexOver
      shape={<path d="M148 1020 L256 1020 L246 1110 L138 1102 Z" fill={t.accent2} stroke={t.outline} strokeWidth={3.5} />}
      layers={["fabric"]}
    />
    {children}
  </g>
);

/** Untextured 15 TAHUN time-leap card with spinning clock & sun/moon cycle (S04), sized safely for zoom <= 1.3x. */
export const TimeLeapCard15Y: React.FC<{ t: Theme; progress: number; opacity: number }> = ({ t, progress, opacity }) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01) return null;
  const handMin = frame * 18;
  const handHr = frame * 3;
  const orbit = frame * 6;
  const s = (0.78 + 0.22 * progress) * 0.82;
  return (
    <g transform={`translate(540 590) scale(${s.toFixed(3)}) translate(-540 -590)`} opacity={opacity}>
      <rect x={190} y={465} width={700} height={250} rx={28} fill={t.panel} stroke={t.accent} strokeWidth={5} />
      {/* Spinning clock icon on left */}
      <g transform="translate(300 590)">
        <circle cx={0} cy={0} r={58} fill={t.text} stroke={t.accent} strokeWidth={5} />
        <line x1={0} y1={0} x2={0} y2={-38} stroke={t.panel} strokeWidth={5} strokeLinecap="round" transform={`rotate(${handMin})`} />
        <line x1={0} y1={0} x2={0} y2={-24} stroke={t.accent2} strokeWidth={6} strokeLinecap="round" transform={`rotate(${handHr})`} />
        <circle cx={0} cy={0} r={6} fill={t.panel} />
      </g>
      {/* Sun & moon orbit badge on right */}
      <g transform="translate(780 590)">
        <circle cx={0} cy={0} r={46} fill="none" stroke={t.textSoft} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.5} />
        <g transform={`rotate(${orbit})`}>
          <circle cx={0} cy={-46} r={14} fill={t.accent} />
          <circle cx={0} cy={46} r={11} fill={t.rainStreak} />
        </g>
      </g>
      <text x={540} y={596} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={74}>
        15 TAHUN
      </text>
      <text x={540} y={650} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontDisplay} fontWeight={700} fontSize={28}>
        KEMUDIAN
      </text>
    </g>
  );
};
