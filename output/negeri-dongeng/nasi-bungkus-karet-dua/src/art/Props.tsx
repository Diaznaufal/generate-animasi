import React from "react";
import { interpolate } from "remotion";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Simple warm cloth apron pinned onto Bu Marni's torso in local Figure coordinates. */
export const MarniApron: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <path
      d="M-46 -438 L46 -438 L58 -248 Q0 -234 -58 -248 Z"
      fill={t.marniApron}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M-56 -392 L56 -392" stroke={t.outline} strokeWidth={4} strokeLinecap="round" />
    <rect
      x={-26}
      y={-348}
      width={52}
      height={38}
      rx={8}
      fill={mixHex(t.marniApron, t.woodWarm, 0.16)}
      stroke={t.outline}
      strokeWidth={3.5}
    />
  </g>
);

/** Backpack straps for young migrant worker/student. */
export const MigrantBackpackPin: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <path d="M-44 -470 L-36 -310" stroke={t.migrantBag} strokeWidth={14} strokeLinecap="round" />
    <path d="M44 -470 L36 -310" stroke={t.migrantBag} strokeWidth={14} strokeLinecap="round" />
    <path d="M-44 -470 L-36 -310" stroke={t.outline} strokeWidth={3} strokeLinecap="round" fill="none" />
    <path d="M44 -470 L36 -310" stroke={t.outline} strokeWidth={3} strokeLinecap="round" fill="none" />
  </g>
);

/** Single iconic Indonesian brown kraft paper nasi bungkus with yellow or double-red rubber band(s). */
export const NasiBungkus: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  variant: "yellow" | "double-red";
  openPeek?: boolean;
}> = ({ t, x, y, scale = 1, rotate = 0, variant, openPeek = false }) => {
  const isRed = variant === "double-red";
  const bandColor = isRed ? t.rubberRed : t.rubberYellow;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Shadow on table */}
      <ellipse cx={4} cy={30} rx={68} ry={16} fill={t.outline} opacity={0.2} />
      {/* Folded brown kraft paper body */}
      <path
        d="M-66 18 L-48 -28 Q0 -44 48 -28 L66 18 Q0 34 -66 18 Z"
        fill={t.wrapPaper}
        stroke={t.outline}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      {/* Fold creases */}
      <path
        d="M-48 -28 L0 -6 L48 -28 M-66 18 L-18 -2 M66 18 L18 -2"
        fill="none"
        stroke={t.wrapPaperFold}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      {/* Optional open peek showing steaming rice and boiled/halved egg */}
      {openPeek ? (
        <g>
          <path
            d="M-38 -20 Q0 -52 38 -20 Q22 4 0 6 Q-22 4 -38 -20 Z"
            fill={t.riceWhite}
            stroke={t.outline}
            strokeWidth={3.5}
          />
          <ellipse
            cx={12}
            cy={-22}
            rx={18}
            ry={14}
            fill={t.eggWhite}
            stroke={t.outline}
            strokeWidth={3}
          />
          <circle cx={14} cy={-22} r={8.5} fill={t.eggYolk} stroke={t.outline} strokeWidth={2.5} />
          <path
            d="M-54 -26 L-36 -46 L-12 -32"
            fill={t.wrapPaperFold}
            stroke={t.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>
      ) : null}
      {/* Rubber band(s) */}
      {isRed ? (
        <>
          <path
            d="M-14 -36 Q-10 0 -16 26"
            fill="none"
            stroke={t.outline}
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d="M-14 -36 Q-10 0 -16 26"
            fill="none"
            stroke={bandColor}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M12 -36 Q16 0 10 26"
            fill="none"
            stroke={t.outline}
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d="M12 -36 Q16 0 10 26"
            fill="none"
            stroke={bandColor}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d="M0 -36 Q3 0 -2 26"
            fill="none"
            stroke={t.outline}
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d="M0 -36 Q3 0 -2 26"
            fill="none"
            stroke={bandColor}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
};

/** Neat stack of nasi bungkus packets on the warung counter. */
export const NasiBungkusStack: React.FC<{
  t: Theme;
  x: number;
  y: number;
  variant: "yellow" | "double-red";
  count?: number;
  topOpen?: boolean;
  scale?: number;
}> = ({ t, x, y, variant, count = 4, topOpen = false, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {Array.from({ length: count }, (_, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const dx = (col - 0.5) * 92 + (row % 2 ? 12 : 0);
      const dy = -row * 42;
      const isTop = i === count - 1;
      return (
        <NasiBungkus
          key={i}
          t={t}
          x={dx}
          y={dy}
          rotate={(col === 0 ? -3 : 3) + row * 1.5}
          variant={variant}
          openPeek={topOpen && isTop}
        />
      );
    })}
  </g>
);

/** Two iconic red rubber bands displayed close-up (in hand or resting on the renewed counter). */
export const TwoRedBandsClose: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  pulse?: number;
}> = ({ t, x, y, scale = 1, pulse = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * (1 + pulse * 0.06)})`}>
    <ellipse cx={-12} cy={4} rx={36} ry={18} fill="none" stroke={t.outline} strokeWidth={13} transform="rotate(-14)" />
    <ellipse cx={-12} cy={4} rx={36} ry={18} fill="none" stroke={t.rubberRed} strokeWidth={7} transform="rotate(-14)" />
    <ellipse cx={14} cy={-2} rx={36} ry={18} fill="none" stroke={t.outline} strokeWidth={13} transform="rotate(16)" />
    <ellipse cx={14} cy={-2} rx={36} ry={18} fill="none" stroke={t.rubberRed} strokeWidth={7} transform="rotate(16)" />
  </g>
);

/** Kitchen wall clock reading 04.00 with ticking second hand (untextured crisp world prop). */
export const WallClock0400: React.FC<{ t: Theme; x: number; y: number; frame: number; scale?: number }> = ({
  t,
  x,
  y,
  frame,
  scale = 1,
}) => {
  const secAngle = Math.floor(frame / 15) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r={62} fill={t.panel} stroke={t.outline} strokeWidth={5} />
      <circle r={50} fill={t.text} stroke={t.outline} strokeWidth={3.5} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={Math.sin(a) * 38}
            y1={-Math.cos(a) * 38}
            x2={Math.sin(a) * 44}
            y2={-Math.cos(a) * 44}
            stroke={t.panel}
            strokeWidth={i % 3 === 0 ? 4 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {/* Hour hand at 4 (120 deg), minute hand at 12 (0 deg) */}
      <line x1={0} y1={0} x2={23} y2={13} stroke={t.panel} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-34} stroke={t.panel} strokeWidth={4.5} strokeLinecap="round" />
      <line
        x1={0}
        y1={0}
        x2={Math.sin((secAngle * Math.PI) / 180) * 36}
        y2={-Math.cos((secAngle * Math.PI) / 180) * 36}
        stroke={t.rubberRed}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <circle r={5} fill={t.accent} stroke={t.outline} strokeWidth={2} />
      {/* Crisp untextured world time tag below clock */}
      <rect x={-52} y={70} width={104} height={36} rx={18} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
      <text
        x={0}
        y={96}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={26}
        fill={t.accent}
      >
        04.00
      </text>
    </g>
  );
};

/** Steaming aluminum rice pot on a simple kitchen stove. */
export const SteamingRicePot: React.FC<{ t: Theme; x: number; y: number; frame: number; scale?: number }> = ({
  t,
  x,
  y,
  frame,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Stove base */}
    <rect x={-78} y={42} width={156} height={32} rx={8} fill={t.panel} stroke={t.outline} strokeWidth={4} />
    {/* Subtle blue-warm burner glow */}
    <ellipse cx={0} cy={42} rx={44} ry={8} fill={t.accent} opacity={0.75 + 0.15 * Math.sin(frame * 0.4)} />
    {/* Aluminum dandang pot */}
    <rect x={-64} y={-44} width={128} height={86} rx={12} fill={t.metalPot} stroke={t.outline} strokeWidth={4.5} />
    <rect x={-56} y={-36} width={22} height={70} rx={6} fill={t.text} opacity={0.28} />
    {/* Side handles */}
    <path d="M-64 -16 C-84 -16 -84 10 -64 10" fill="none" stroke={t.outline} strokeWidth={5} />
    <path d="M64 -16 C84 -16 84 10 64 10" fill="none" stroke={t.outline} strokeWidth={5} />
    {/* Slightly tilted lid letting steam escape */}
    <g transform={`translate(0 -48) rotate(${-5 + Math.sin(frame * 0.35) * 1.6})`}>
      <path d="M-70 4 Q0 -26 70 4 Z" fill={mixHex(t.metalPot, t.text, 0.2)} stroke={t.outline} strokeWidth={4.5} />
      <circle cx={0} cy={-16} r={9} fill={t.woodDark} stroke={t.outline} strokeWidth={3} />
    </g>
    {/* Animated curling steam wisps */}
    {[0, 1, 2].map((i) => {
      const p = ((frame * 0.018 + i * 0.33) % 1);
      const sy = -62 - p * 110;
      const sx = (i - 1) * 30 + Math.sin(p * Math.PI * 2 + i) * 14;
      const op = Math.sin(p * Math.PI) * 0.65;
      return (
        <path
          key={i}
          d={`M ${sx} ${sy + 26} Q ${sx - 12} ${sy + 10} ${sx + 6} ${sy - 10}`}
          fill="none"
          stroke={t.steamGlow}
          strokeWidth={10 - p * 4}
          strokeLinecap="round"
          opacity={op}
        />
      );
    })}
  </g>
);

/** Hanging bulb with motivated cone glow. */
export const HangingBulb: React.FC<{
  t: Theme;
  x: number;
  y: number;
  cordH?: number;
  dim?: boolean;
  flickerMul?: number;
}> = ({ t, x, y, cordH = 140, dim = false, flickerMul = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={0} y1={-cordH} x2={0} y2={-18} stroke={t.outline} strokeWidth={5} />
    <path d="M-34 -18 Q0 -34 34 -18 L22 -4 L-22 -4 Z" fill={t.panel} stroke={t.outline} strokeWidth={4} />
    <circle
      cx={0}
      cy={10}
      r={18}
      fill={dim ? mixHex(t.accent, t.text, 0.2) : t.accent}
      stroke={t.outline}
      strokeWidth={3.5}
      opacity={flickerMul}
    />
    <circle cx={0} cy={14} r={dim ? 54 : 72} fill={t.accent} opacity={(dim ? 0.14 : 0.24) * flickerMul} />
  </g>
);

/** Small pile of silver coins on palm or inside thin wooden cash drawer. */
export const CoinsCluster: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {[
      [-18, 4],
      [0, -4],
      [18, 6],
      [-6, 12],
      [12, -10],
    ].map(([cx, cy], i) => (
      <g key={i} transform={`translate(${cx} ${cy})`}>
        <ellipse cx={0} cy={0} rx={13} ry={9} fill={t.coinSilver} stroke={t.outline} strokeWidth={3} />
        <ellipse cx={-2} cy={-2} rx={5} ry={3} fill={t.text} opacity={0.5} />
      </g>
    ))}
  </g>
);

/** Pinned paper note on dim kitchen wall reading BERAS NAIK. */
export const PriceNoteBoard: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(-2) scale(${scale})`}>
    <rect x={-96} y={-58} width={192} height={116} rx={10} fill={t.priceNote} stroke={t.outline} strokeWidth={4.5} />
    <circle cx={0} cy={-44} r={7} fill={t.rubberRed} stroke={t.outline} strokeWidth={2.5} />
    <text
      x={0}
      y={-6}
      textAnchor="middle"
      fontFamily={t.fontDisplay}
      fontWeight={900}
      fontSize={28}
      fill={t.panel}
    >
      BERAS
    </text>
    <text
      x={-14}
      y={32}
      textAnchor="middle"
      fontFamily={t.fontDisplay}
      fontWeight={900}
      fontSize={30}
      fill={t.rubberRed}
    >
      NAIK
    </text>
    {/* Crisp upward arrow */}
    <path
      d="M42 32 L42 2 M30 14 L42 0 L54 14"
      fill="none"
      stroke={t.rubberRed}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

/** Woven basket containing only 2 brown eggs left + untextured '2' badge. */
export const EggBasketTwo: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={38} rx={78} ry={16} fill={t.outline} opacity={0.22} />
    {/* Back rim */}
    <ellipse cx={0} cy={-16} rx={76} ry={22} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />
    {/* Only TWO eggs left inside */}
    <ellipse cx={-20} cy={-14} rx={19} ry={24} fill={t.eggShell} stroke={t.outline} strokeWidth={4} transform="rotate(-14 -20 -14)" />
    <ellipse cx={20} cy={-12} rx={19} ry={24} fill={t.eggShell} stroke={t.outline} strokeWidth={4} transform="rotate(12 20 -12)" />
    <ellipse cx={-25} cy={-22} rx={5} ry={8} fill={t.text} opacity={0.35} />
    <ellipse cx={15} cy={-20} rx={5} ry={8} fill={t.text} opacity={0.35} />
    {/* Front basket body */}
    <path
      d="M-76 -14 L-60 34 Q0 48 60 34 L76 -14 Q0 4 -76 -14 Z"
      fill={t.basketWeave}
      stroke={t.outline}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <path d="M-68 6 Q0 22 68 6 M-64 22 Q0 36 64 22" fill="none" stroke={t.woodDark} strokeWidth={3} opacity={0.6} />
    {/* Crisp world counter '2' */}
    <circle cx={72} cy={-44} r={24} fill={t.panel} stroke={t.outline} strokeWidth={4} />
    <text
      x={72}
      y={-34}
      textAnchor="middle"
      fontFamily={t.fontDisplay}
      fontWeight={900}
      fontSize={30}
      fill={t.accent}
    >
      2
    </text>
  </g>
);

/** Large untextured 15 TAHUN time-leap card with spinning clock and orbiting sun/moon. */
export const TimeLeapCard15Y: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  popScale: number;
}> = ({ t, x, y, frame, popScale }) => {
  if (popScale <= 0.01) return null;
  const hourAngle = frame * 11;
  const minAngle = frame * 44;
  const orbitAngle = (frame * 5 * Math.PI) / 180;
  return (
    <g transform={`translate(${x} ${y}) scale(${popScale})`}>
      {/* Outer panel */}
      <rect x={-230} y={-110} width={460} height={220} rx={28} fill={t.panel} stroke={t.outline} strokeWidth={6} />
      <rect
        x={-214}
        y={-94}
        width={428}
        height={188}
        rx={20}
        fill="none"
        stroke={t.accent}
        strokeWidth={3}
        opacity={0.45}
      />
      {/* Spinning clock on left */}
      <g transform="translate(-142 0)">
        <circle r={50} fill={t.text} stroke={t.outline} strokeWidth={4} />
        <line
          x1={0}
          y1={0}
          x2={Math.sin((hourAngle * Math.PI) / 180) * 24}
          y2={-Math.cos((hourAngle * Math.PI) / 180) * 24}
          stroke={t.panel}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={0}
          x2={Math.sin((minAngle * Math.PI) / 180) * 36}
          y2={-Math.cos((minAngle * Math.PI) / 180) * 36}
          stroke={t.rubberRed}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle r={5} fill={t.accent} stroke={t.outline} strokeWidth={2} />
        {/* Orbiting sun & moon */}
        <circle cx={Math.cos(orbitAngle) * 66} cy={Math.sin(orbitAngle) * 66} r={11} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
        <circle cx={-Math.cos(orbitAngle) * 66} cy={-Math.sin(orbitAngle) * 66} r={9} fill={t.textSoft} stroke={t.outline} strokeWidth={2.5} />
      </g>
      {/* Big 15 TAHUN title */}
      <text
        x={58}
        y={-2}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={86}
        fill={t.accent}
      >
        15
      </text>
      <text
        x={58}
        y={52}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={42}
        fill={t.text}
        letterSpacing={4}
      >
        TAHUN
      </text>
    </g>
  );
};

/** New gleaming glass display cabinet (etalase baru) with subtle animated sheen. */
export const GlassDisplayCase: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  scale?: number;
}> = ({ t, x, y, frame, scale = 1 }) => {
  const glintX = interpolate((frame % 90) / 90, [0, 1], [-120, 140]);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Cabinet outer frame */}
      <rect x={-135} y={-110} width={270} height={190} rx={10} fill={t.glassFrame} stroke={t.outline} strokeWidth={5} />
      {/* Interior glass panes */}
      <rect x={-122} y={-96} width={244} height={162} rx={6} fill={t.glassCase} stroke={t.outline} strokeWidth={3.5} />
      {/* Two shelves inside */}
      <line x1={-122} y1={-14} x2={122} y2={-14} stroke={t.glassFrame} strokeWidth={6} />
      <line x1={-122} y1={-14} x2={122} y2={-14} stroke={t.outline} strokeWidth={2} />
      {/* Warm food trays inside top & bottom shelves */}
      <rect x={-100} y={-44} width={76} height={26} rx={6} fill={t.metalPot} stroke={t.outline} strokeWidth={3} />
      <ellipse cx={-62} cy={-44} rx={30} ry={10} fill={t.eggYolk} stroke={t.outline} strokeWidth={2.5} />
      <rect x={12} y={-44} width={86} height={26} rx={6} fill={t.metalPot} stroke={t.outline} strokeWidth={3} />
      <ellipse cx={55} cy={-44} rx={34} ry={11} fill={t.accent2} stroke={t.outline} strokeWidth={2.5} />
      {/* Bottom shelf warm rice & packets */}
      <NasiBungkus t={t} x={-56} y={32} scale={0.62} variant="yellow" />
      <NasiBungkus t={t} x={48} y={32} scale={0.62} variant="double-red" />
      {/* Diagonal glass shine */}
      <clipPath id="etalase-clip">
        <rect x={-120} y={-94} width={240} height={158} rx={4} />
      </clipPath>
      <g clipPath="url(#etalase-clip)">
        <polygon
          points={`${glintX - 24},-98 ${glintX + 12},-98 ${glintX - 38},70 ${glintX - 74},70`}
          fill={t.text}
          opacity={0.34}
        />
        <polygon
          points={`${glintX + 26},-98 ${glintX + 40},-98 ${glintX - 10},70 ${glintX - 24},70`}
          fill={t.text}
          opacity={0.22}
        />
      </g>
    </g>
  );
};

/** Woven rice sack (karung beras) with fabric texture layer. */
export const RiceSack: React.FC<{ t: Theme; x: number; y: number; scale?: number; rotate?: number }> = ({
  t,
  x,
  y,
  scale = 1,
  rotate = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <ellipse cx={0} cy={62} rx={62} ry={15} fill={t.outline} opacity={0.22} />
    <TexOver
      layers={["fabric", "slab"]}
      shape={
        <path
          d="M-46 -46 Q-62 4 -54 56 Q0 70 54 56 Q62 4 46 -46 Q0 -58 -46 -46 Z"
          fill={t.riceSack}
          stroke={t.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
      }
    />
    {/* Tied neck */}
    <path d="M-24 -52 L-34 -72 L0 -64 L34 -72 L24 -52 Z" fill={t.riceSack} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-26} y={-56} width={52} height={11} rx={5} fill={t.rubberRed} stroke={t.outline} strokeWidth={3} />
    {/* Subtle green stripe */}
    <path d="M-46 6 Q0 14 46 6" fill="none" stroke={t.foliageGreen} strokeWidth={7} opacity={0.75} />
  </g>
);

/** Reusable far sky gradient + drifting clouds for DepthPlane k=40. */
export const KampungSky: React.FC<{
  t: Theme;
  frame: number;
  sunX?: number;
  sunY?: number;
  showSun?: boolean;
  night?: boolean;
}> = ({ t, frame, sunX = 820, sunY = 390, showSun = true, night = false }) => (
  <g>
    <defs>
      <linearGradient id={`sky-${night ? "n" : "d"}-${Math.round(sunX)}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={t.sky} />
        <stop offset="72%" stopColor={t.horizon} />
        <stop offset="100%" stopColor={mixHex(t.horizon, t.ground, 0.35)} />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#sky-${night ? "n" : "d"}-${Math.round(sunX)})`} />
    {showSun ? (
      <g>
        <circle cx={sunX} cy={sunY} r={160} fill={t.accent} opacity={night ? 0.12 : 0.24} />
        <circle cx={sunX} cy={sunY} r={74} fill={night ? t.textSoft : t.accent} opacity={night ? 0.55 : 0.9} />
      </g>
    ) : null}
    {[
      { x: 180, y: 310, s: 1.0, sp: 0.35 },
      { x: 640, y: 260, s: 0.85, sp: 0.25 },
      { x: 960, y: 370, s: 1.1, sp: 0.42 },
    ].map((c, i) => {
      const cx = ((c.x + frame * c.sp) % 1500) - 200;
      return (
        <g key={i} transform={`translate(${cx} ${c.y}) scale(${c.s})`} opacity={night ? 0.18 : 0.52}>
          <ellipse cx={0} cy={0} rx={88} ry={26} fill={t.text} />
          <ellipse cx={-38} cy={-14} rx={44} ry={22} fill={t.text} />
          <ellipse cx={36} cy={-10} rx={52} ry={20} fill={t.text} />
        </g>
      );
    })}
  </g>
);

/** Reusable distant Indonesian kampung rooftops silhouette for DepthPlane k=5.5. */
export const FarKampungRoofs: React.FC<{ t: Theme; y?: number }> = ({ t, y = 760 }) => {
  const roofCol = mixHex(t.structure, t.sky, 0.35);
  const wallCol = mixHex(t.alleyWall, t.horizon, 0.35);
  return (
    <g transform={`translate(0 ${y})`}>
      {[
        { x: -120, w: 260, h: 150 },
        { x: 130, w: 220, h: 125 },
        { x: 340, w: 250, h: 160 },
        { x: 580, w: 230, h: 135 },
        { x: 800, w: 270, h: 155 },
        { x: 1040, w: 220, h: 130 },
      ].map((h, i) => (
        <g key={i} transform={`translate(${h.x} 0)`}>
          <rect x={16} y={-h.h + 44} width={h.w - 32} height={h.h + 200} fill={wallCol} stroke={t.outline} strokeWidth={3} opacity={0.85} />
          <polygon
            points={`0,${-h.h + 48} ${h.w / 2},${-h.h - 14} ${h.w},${-h.h + 48}`}
            fill={roofCol}
            stroke={t.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>
      ))}
      {/* Subtle utility pole & wire */}
      <line x1={260} y1={-250} x2={260} y2={140} stroke={t.outline} strokeWidth={6} opacity={0.5} />
      <path d="M-200 -210 Q260 -170 740 -205 Q1020 -185 1300 -210" fill="none" stroke={t.outline} strokeWidth={2.5} opacity={0.35} />
    </g>
  );
};
