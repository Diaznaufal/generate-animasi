import React from "react";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Sky gradient with gentle drifting clouds, night stars, or Lebaran sunrise glow. */
export const AlleySky: React.FC<{
  t: Theme;
  frame: number;
  mode?: "night" | "morning" | "gold";
}> = ({ t, frame, mode = "night" }) => {
  const drift = (frame * 0.32) % 360;
  const topColor =
    mode === "night"
      ? mixHex(t.panel, t.sky, 0.38)
      : mode === "gold"
        ? mixHex(t.sky, t.accent, 0.28)
        : mixHex(t.sky, t.horizon, 0.2);
  const botColor =
    mode === "night"
      ? mixHex(t.sky, t.horizon, 0.28)
      : mode === "gold"
        ? mixHex(t.horizon, t.bulbGlow, 0.42)
        : t.horizon;

  return (
    <g>
      <defs>
        <linearGradient id={`alley-sky-${mode}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={botColor} />
        </linearGradient>
      </defs>
      <rect x={-480} y={-240} width={2040} height={1520} fill={`url(#alley-sky-${mode})`} />
      {mode === "gold" ? (
        <g opacity={0.62}>
          <circle cx={260} cy={430} r={190} fill={t.bulbGlow} opacity={0.32} />
          <circle cx={260} cy={430} r={88} fill={t.text} opacity={0.55} />
        </g>
      ) : null}
      {mode === "night" ? (
        <g opacity={0.34}>
          {[
            [180, 260, 4],
            [420, 220, 3],
            [690, 250, 4],
            [890, 210, 3],
            [970, 310, 3.5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={t.text} />
          ))}
        </g>
      ) : null}
      <g opacity={mode === "night" ? 0.16 : 0.42}>
        <ellipse cx={220 + drift * 0.4} cy={310} rx={170} ry={34} fill={t.text} />
        <ellipse cx={820 - drift * 0.3} cy={385} rx={195} ry={38} fill={t.text} />
      </g>
    </g>
  );
};

/** Distant silhouettes of campus-area kampung roofs, power poles, and trees. */
export const FarKampungRoofs: React.FC<{ t: Theme; night?: boolean }> = ({ t, night = false }) => {
  const roofFill = night ? mixHex(t.panel, t.horizon, 0.25) : mixHex(t.roof, t.horizon, 0.28);
  const poleFill = mixHex(t.outline, t.panel, 0.3);
  return (
    <g>
      <path
        d="M -420 790 L -220 705 L -40 765 L 140 680 L 340 745 L 540 695 L 740 760 L 940 675 L 1160 735 L 1480 690 L 1480 1120 L -420 1120 Z"
        fill={roofFill}
        stroke={t.outline}
        strokeWidth={3}
        opacity={0.78}
      />
      {/* Utility pole offset cleanly to left of kampung skyline */}
      <rect x={145} y={485} width={11} height={335} fill={poleFill} />
      <rect x={122} y={518} width={58} height={8} fill={poleFill} />
      <path d="M -320 540 Q -90 590 145 522 Q 620 595 1380 512" fill="none" stroke={poleFill} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/** Slanted night rain streaks animated smoothly by frame. */
export const RainStreaks: React.FC<{
  t: Theme;
  frame: number;
  heavy?: boolean;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
}> = ({ t, frame, heavy = false, xMin = -180, xMax = 1260, yMin = 120, yMax = 1520 }) => {
  const count = heavy ? 42 : 24;
  const spanX = xMax - xMin;
  const spanY = yMax - yMin;
  return (
    <g opacity={heavy ? 0.52 : 0.34}>
      {Array.from({ length: count }).map((_, i) => {
        const seedX = ((i * 197 + 43) % 997) / 997;
        const seedY = ((i * 353 + 109) % 991) / 991;
        const speed = heavy ? 26 + (i % 5) * 3 : 18 + (i % 4) * 2.5;
        const y = yMin + ((seedY * spanY + frame * speed) % spanY);
        const x = xMin + ((seedX * spanX - frame * (speed * 0.24) + spanX * 4) % spanX);
        const len = heavy ? 34 + (i % 3) * 10 : 22 + (i % 3) * 6;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - len * 0.24}
            y2={y + len}
            stroke={t.rainDrop}
            strokeWidth={heavy ? 2.8 : 2}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/** Iconic Indonesian red vacuum thermos with optional fading and gentle rising ginger steam. */
export const RedThermos: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  faded?: boolean;
  steam?: boolean;
}> = ({ t, x, y, scale = 1, frame = 0, faded = false, steam = true }) => {
  const bodyColor = faded ? t.thermosRedFaded : t.thermosRed;
  const hiColor = mixHex(bodyColor, t.text, 0.22);
  const darkColor = mixHex(bodyColor, t.outline, 0.25);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Curved handle */}
      <path
        d="M 18 -64 C 36 -62 36 -24 18 -20"
        fill="none"
        stroke={t.thermosCap}
        strokeWidth={6.5}
        strokeLinecap="round"
      />
      <path
        d="M 18 -64 C 36 -62 36 -24 18 -20"
        fill="none"
        stroke={t.outline}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      {/* Cylindrical red body */}
      <rect x={-19} y={-76} width={38} height={76} rx={7} fill={bodyColor} stroke={t.outline} strokeWidth={3.5} />
      {/* Vertical highlight & shadow band */}
      <rect x={-13} y={-70} width={8} height={64} rx={3} fill={hiColor} opacity={faded ? 0.28 : 0.55} />
      <rect x={10} y={-70} width={6} height={64} rx={2} fill={darkColor} opacity={0.35} />
      {/* Chrome collar & base ring */}
      <rect x={-19} y={-68} width={38} height={8} fill={t.thermosChrome} stroke={t.outline} strokeWidth={2.5} />
      <rect x={-20} y={-9} width={40} height={9} rx={3} fill={t.thermosChrome} stroke={t.outline} strokeWidth={2.5} />
      {/* Faded paint scuff marks if worn */}
      {faded ? (
        <g opacity={0.45}>
          <path d="M -8 -44 L 4 -38 M -10 -26 L 2 -28" stroke={t.thermosCap} strokeWidth={3} strokeLinecap="round" />
        </g>
      ) : null}
      {/* Cream screw-cup cap */}
      <path
        d="M -15 -76 L -12 -96 Q 0 -100 12 -96 L 15 -76 Z"
        fill={t.thermosCap}
        stroke={t.outline}
        strokeWidth={3.2}
      />
      {/* Gentle animated ginger steam wisps */}
      {steam ? (
        <g opacity={0.62}>
          {[0, 1].map((idx) => {
            const p = ((frame * 0.025 + idx * 0.5) % 1);
            const sy = -104 - p * 44;
            const sx = Math.sin(p * Math.PI * 2 + idx) * 7 + (idx === 0 ? -4 : 5);
            const op = Math.sin(p * Math.PI) * 0.72;
            return (
              <path
                key={idx}
                d={`M ${sx} ${sy + 14} Q ${sx - 6} ${sy + 4} ${sx + 3} ${sy - 8}`}
                fill="none"
                stroke={t.gingerSteam}
                strokeWidth={3.2}
                strokeLinecap="round"
                opacity={op}
              />
            );
          })}
        </g>
      ) : null}
    </g>
  );
};

/** Wooden terrace bench holding 1 to 3 iconic red thermoses. */
export const ThreeThermosesBench: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  count?: number;
  faded?: boolean;
  steam?: boolean;
  showRantang?: boolean;
  wide?: boolean;
  thermosShiftX?: number;
}> = ({ t, x, y, frame, count = 3, faded = false, steam = true, showRantang = false, wide = false, thermosShiftX = 0 }) => {
  const offsets = count === 1 ? [0] : [-58, 0, 58];
  const halfW = wide ? 186 : 132;
  const legX = halfW - 18;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Wooden bench legs */}
      <rect x={-legX} y={14} width={18} height={68} fill={t.kosWoodDark} stroke={t.outline} strokeWidth={4} />
      <rect x={legX - 18} y={14} width={18} height={68} fill={t.kosWoodDark} stroke={t.outline} strokeWidth={4} />
      <rect x={-legX + 8} y={48} width={(legX - 8) * 2} height={11} fill={t.kosWoodDark} stroke={t.outline} strokeWidth={3} />
      {/* Textured wooden bench top */}
      <TexOver
        shape={<rect x={-halfW} y={-8} width={halfW * 2} height={26} rx={6} fill={t.kosWood} stroke={t.outline} strokeWidth={4.5} />}
        layers={["wood", "under"]}
      />
      {offsets.map((ox, i) => (
        <RedThermos
          key={i}
          t={t}
          x={(showRantang ? ox - 28 : ox) + thermosShiftX}
          y={-6}
          scale={0.86}
          frame={frame + i * 11}
          faded={faded}
          steam={steam}
        />
      ))}
      {showRantang ? <RantangStack t={t} x={92 + thermosShiftX} y={-6} scale={0.84} /> : null}
    </g>
  );
};

/** Left-side modern glass kos building with blue card-key reader. */
export const ModernKosFacade: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  cardBeep?: number;
}> = ({ t, x, y, frame, cardBeep = 0 }) => {
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.12);
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Clean modern building facade */}
      <TexOver
        shape={<rect x={-215} y={-360} width={430} height={565} rx={6} fill={t.modernKosWall} stroke={t.outline} strokeWidth={5} />}
        layers={["stucco", "slab"]}
      />
      {/* Upper dark modern cornice */}
      <rect x={-224} y={-368} width={448} height={46} rx={4} fill={t.modernKosFrame} stroke={t.outline} strokeWidth={4.5} />
      {/* Bright glass double doors */}
      <rect x={-130} y={-230} width={220} height={430} fill={t.modernKosGlass} stroke={t.modernKosFrame} strokeWidth={7} />
      <line x1={-20} y1={-230} x2={-20} y2={200} stroke={t.modernKosFrame} strokeWidth={5} />
      {/* Diagonal glass sheen */}
      <path d="M -112 -210 L -60 -210 L -112 -70 Z" fill={t.text} opacity={0.34} />
      <path d="M 8 -140 L 66 -140 L -10 80 L -18 80 Z" fill={t.text} opacity={0.22} />
      {/* Electronic keycard reader panel beside glass door */}
      <rect x={112} y={-46} width={46} height={74} rx={8} fill={t.modernKosFrame} stroke={t.outline} strokeWidth={3.5} />
      <rect x={122} y={-32} width={26} height={24} rx={4} fill={t.keycardBlue} opacity={0.75 + 0.25 * pulse} />
      <circle cx={135} cy={10} r={6 + cardBeep * 4} fill={cardBeep > 0.2 ? t.accent : t.keycardBlue} />
      {cardBeep > 0.1 ? (
        <circle cx={135} cy={-20} r={22 + cardBeep * 28} fill="none" stroke={t.keycardBlue} strokeWidth={4} opacity={1 - cardBeep * 0.8} />
      ) : null}
    </g>
  );
};

/** Clean untextured kitchen wall clock displaying 22.00. */
export const WallClock2200: React.FC<{ t: Theme; x: number; y: number; frame: number }> = ({ t, x, y, frame }) => {
  const secAngle = (frame / 30) * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={0} r={62} fill={t.text} stroke={t.outline} strokeWidth={5} />
      <circle cx={0} cy={0} r={52} fill="none" stroke={t.kosWood} strokeWidth={3} opacity={0.5} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1={0}
          y1={-46}
          x2={0}
          y2={deg % 90 === 0 ? -36 : -41}
          stroke={t.outline}
          strokeWidth={deg % 90 === 0 ? 4 : 2.5}
          transform={`rotate(${deg})`}
        />
      ))}
      {/* Hour hand pointing at 10 (300 deg), minute hand at 12 (0 deg) */}
      <line x1={0} y1={4} x2={0} y2={-28} stroke={t.outline} strokeWidth={6} strokeLinecap="round" transform="rotate(300)" />
      <line x1={0} y1={6} x2={0} y2={-40} stroke={t.outline} strokeWidth={4.2} strokeLinecap="round" />
      <line x1={0} y1={8} x2={0} y2={-42} stroke={t.thermosRed} strokeWidth={2} strokeLinecap="round" transform={`rotate(${secAngle})`} />
      <circle cx={0} cy={0} r={5.5} fill={t.outline} />
      {/* Digital clarity chip below clock */}
      <rect x={-52} y={72} width={104} height={36} rx={10} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
      <text
        x={0}
        y={97}
        textAnchor="middle"
        fill={t.accent}
        fontFamily={t.fontDisplay}
        fontWeight={800}
        fontSize={24}
      >
        22.00
      </text>
    </g>
  );
};

/** Steaming steel ginger tea pot with warm amber pouring stream. */
export const KitchenGingerPot: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  pouring?: number;
}> = ({ t, x, y, frame, pouring = 0 }) => {
  const tilt = -26 * pouring;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${tilt})`}>
        {/* Spout */}
        <path d="M 32 -22 L 66 -38 L 62 -16 L 30 -4 Z" fill={t.kettleSteel} stroke={t.outline} strokeWidth={3.5} />
        {/* Handle */}
        <path d="M -36 -28 C -64 -26 -64 12 -34 10" fill="none" stroke={t.outline} strokeWidth={7} strokeLinecap="round" />
        {/* Pot body */}
        <rect x={-38} y={-40} width={76} height={58} rx={14} fill={t.kettleSteel} stroke={t.outline} strokeWidth={4} />
        <ellipse cx={0} cy={-40} rx={36} ry={10} fill={mixHex(t.kettleSteel, t.text, 0.25)} stroke={t.outline} strokeWidth={3.5} />
        <circle cx={0} cy={-50} r={7} fill={t.kosWoodDark} stroke={t.outline} strokeWidth={3} />
      </g>
      {pouring > 0.15 ? (
        <path
          d={`M 48 -42 Q 64 12 67 ${104 * pouring}`}
          fill="none"
          stroke={t.gingerTea}
          strokeWidth={7}
          strokeLinecap="round"
          opacity={0.88}
        />
      ) : null}
      {/* Steam wisps */}
      {[0, 1, 2].map((idx) => {
        const p = (frame * 0.03 + idx * 0.33) % 1;
        const sy = -62 - p * 48;
        const sx = (idx - 1) * 18 + Math.sin(p * 6 + idx) * 6;
        return (
          <path
            key={idx}
            d={`M ${sx} ${sy + 14} Q ${sx - 6} ${sy} ${sx + 4} ${sy - 12}`}
            fill="none"
            stroke={t.gingerSteam}
            strokeWidth={3.5}
            strokeLinecap="round"
            opacity={Math.sin(p * Math.PI) * 0.65}
          />
        );
      })}
    </g>
  );
};

/** Row of 4 dark padlocked kos rooms for Babak 3 quiet doubt. */
export const PadlockedDoorRow: React.FC<{ t: Theme; x: number; y: number }> = ({ t, x, y }) => {
  const xs = [-255, -85, 85, 255];
  return (
    <g transform={`translate(${x} ${y})`}>
      {xs.map((dx, i) => (
        <g key={i} transform={`translate(${dx} 0)`}>
          <TexOver
            shape={<rect x={-62} y={-195} width={124} height={240} rx={5} fill={t.kosWoodDark} stroke={t.outline} strokeWidth={4.5} />}
            layers={["woodV", "under"]}
          />
          <rect x={-46} y={-172} width={92} height={74} rx={3} fill={mixHex(t.panel, t.kosWoodDark, 0.55)} stroke={t.outline} strokeWidth={3} />
          {/* Room number plate */}
          <rect x={-20} y={-162} width={40} height={26} rx={5} fill={t.panel} stroke={t.outline} strokeWidth={2.5} />
          <text x={0} y={-143} textAnchor="middle" fill={t.textSoft} fontFamily={t.fontDisplay} fontWeight={800} fontSize={18}>
            0{i + 1}
          </text>
          {/* Brass padlock on latch */}
          <path d="M 32 -66 C 32 -84 52 -84 52 -66" fill="none" stroke={t.thermosChrome} strokeWidth={4} />
          <rect x={28} y={-68} width={28} height={26} rx={5} fill={t.padlockBrass} stroke={t.outline} strokeWidth={3} />
          <circle cx={42} cy={-55} r={3.5} fill={t.outline} />
        </g>
      ))}
      {/* Clean untextured count chip */}
      <rect x={-110} y={-258} width={220} height={46} rx={12} fill={t.panel} stroke={t.outline} strokeWidth={4} />
      <text x={0} y={-227} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={800} fontSize={26}>
        4 KAMAR KOSONG
      </text>
    </g>
  );
};

/** Clean untextured 12 TAHUN time-leap card with spinning clock and sun/moon orbit. */
export const TimeLeapCard12Y: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  opacity: number;
  scale: number;
}> = ({ t, x, y, frame, opacity, scale }) => {
  const spin = frame * 16;
  const orbit = frame * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect x={-230} y={-102} width={460} height={204} rx={26} fill={t.panel} stroke={t.accent} strokeWidth={6} />
      {/* Spinning clock on left */}
      <g transform="translate(-142 0)">
        <circle cx={0} cy={0} r={48} fill={t.text} stroke={t.outline} strokeWidth={4.5} />
        <line x1={0} y1={0} x2={0} y2={-34} stroke={t.outline} strokeWidth={5} strokeLinecap="round" transform={`rotate(${spin})`} />
        <line x1={0} y1={0} x2={0} y2={-22} stroke={t.accent2} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${spin * 0.2})`} />
        <circle cx={0} cy={0} r={5} fill={t.outline} />
      </g>
      {/* Sun & moon cycle badge on right */}
      <g transform="translate(152 0)">
        <circle cx={0} cy={0} r={34} fill="none" stroke={t.textSoft} strokeWidth={3} strokeDasharray="6 6" opacity={0.55} />
        <g transform={`rotate(${orbit})`}>
          <circle cx={0} cy={-34} r={13} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
          <path d="M -8 24 A 11 11 0 1 0 8 40 A 9 9 0 1 1 -8 24 Z" fill={t.text} stroke={t.outline} strokeWidth={2} />
        </g>
      </g>
      {/* Bold 12 TAHUN text */}
      <text x={4} y={-8} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={900} fontSize={72}>
        12
      </text>
      <text x={4} y={48} textAnchor="middle" fill={t.text} fontFamily={t.fontDisplay} fontWeight={800} fontSize={38} letterSpacing={3}>
        TAHUN
      </text>
    </g>
  );
};

/** Classic Indonesian 3-tier enamel rantang food carrier. */
export const RantangStack: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Metal carry frame */}
    <path d="M -26 0 V -76 Q 0 -98 26 -76 V 0" fill="none" stroke={t.thermosChrome} strokeWidth={5} />
    <path d="M -14 -88 H 14" stroke={t.kosWoodDark} strokeWidth={6} strokeLinecap="round" />
    {/* Three stacked enamel tiers */}
    {[-22, -46, -70].map((ty, i) => (
      <g key={i}>
        <rect x={-23} y={ty} width={46} height={22} rx={5} fill={t.rantangEnamel} stroke={t.outline} strokeWidth={3} />
        <rect x={-23} y={ty} width={46} height={5} fill={t.rantangRim} />
      </g>
    ))}
  </g>
);

/** Simple festive ketupat bunting hanging under the terrace roof for Lebaran morning. */
export const KetupatBunting: React.FC<{ t: Theme; x: number; y: number; frame: number }> = ({ t, x, y, frame }) => {
  const sway = Math.sin(frame * 0.05) * 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -220 0 Q 0 32 220 0" fill="none" stroke={t.outline} strokeWidth={3.5} />
      {[-120, 0, 120].map((kx, i) => (
        <g key={i} transform={`translate(${kx} ${i === 1 ? 16 : 8}) rotate(${sway * (i === 1 ? -1 : 1)})`}>
          <polygon points="0,0 16,18 0,36 -16,18" fill={t.accent} stroke={t.outline} strokeWidth={3} />
          <line x1={-8} y1={18} x2={8} y2={18} stroke={t.foliageGreen} strokeWidth={2.5} />
          <line x1={0} y1={8} x2={0} y2={28} stroke={t.foliageGreen} strokeWidth={2.5} />
          <line x1={-4} y1={36} x2={-8} y2={48} stroke={t.foliageGreen} strokeWidth={3} />
          <line x1={4} y1={36} x2={8} y2={48} stroke={t.foliageGreen} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

/** Foreground lower-third band filling 9:16 outside caption zone (y ≈ 1344). */
export const PorchForegroundFloor: React.FC<{
  t: Theme;
  mode?: "alley" | "interior" | "gold";
}> = ({ t, mode = "alley" }) => {
  const floorColor =
    mode === "gold"
      ? mixHex(t.ground, t.accent, 0.24)
      : mode === "interior"
        ? mixHex(t.floor, t.kosWoodDark, 0.28)
        : t.alleyPaving;
  return (
    <g>
      <TexOver
        shape={<rect x={-360} y={1180} width={1800} height={820} fill={floorColor} stroke={t.outline} strokeWidth={4.5} />}
        layers={["stone", "patches"]}
      />
      {/* Left foreground potted porch plant */}
      <g transform="translate(86 1235)">
        <TexOver
          shape={<path d="M -42 0 L 42 0 L 32 76 L -32 76 Z" fill={t.structure} stroke={t.outline} strokeWidth={4} />}
          layers={["plaster", "under"]}
        />
        <Foliage cx={0} cy={-38} r={58} fill={t.foliageGreen} stroke={t.outline} />
      </g>
      {/* Right foreground grass tuft / doorstep rug */}
      {mode === "interior" ? (
        <TexOver
          shape={<rect x={760} y={1220} width={220} height={74} rx={12} fill={t.kosWood} stroke={t.outline} strokeWidth={4} />}
          layers={["fabric", "under"]}
        />
      ) : (
        <g transform="translate(960 1315)">
          <GrassTuft x={0} y={0} width={160} height={110} depth={48} fill={t.foliageGreen} stroke={t.outline} />
          <GrassTuft x={-72} y={14} width={120} height={82} depth={40} fill={mixHex(t.foliageGreen, t.accent, 0.2)} stroke={t.outline} seed={3} />
        </g>
      )}
    </g>
  );
};
