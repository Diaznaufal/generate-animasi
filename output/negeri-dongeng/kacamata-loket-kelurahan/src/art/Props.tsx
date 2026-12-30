import React from "react";
import { mixHex, type Theme } from "../theme";

/** Pair of reading glasses, optionally cracked with tape wrap and animated lens glint. */
export const ReadingGlasses: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  warmFrame?: boolean;
  cracked?: boolean;
  glint?: number;
}> = ({ t, x, y, scale = 1, rotate = 0, warmFrame = false, cracked = false, glint = 0 }) => {
  const frameCol = warmFrame ? t.glassesFrameWarm : t.glassesFrame;
  const sw = t.strokeEnvironment;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* temples / arms */}
      <path d="M-46 -6 L-64 -26 L-76 -22" fill="none" stroke={frameCol} strokeWidth={sw * 1.15} strokeLinecap="round" strokeLinejoin="round" />
      {cracked ? (
        <>
          <path d="M46 -6 L58 -19" fill="none" stroke={frameCol} strokeWidth={sw * 1.15} strokeLinecap="round" />
          <path d="M60 -17 L74 -9" fill="none" stroke={frameCol} strokeWidth={sw * 1.15} strokeLinecap="round" />
          {/* tape wrap holding cracked temple */}
          <rect x={51} y={-23} width={16} height={11} rx={3} transform="rotate(24 59 -17)" fill={t.tapeFix} stroke={t.outline} strokeWidth={2.2} />
        </>
      ) : (
        <path d="M46 -6 L64 -26 L76 -22" fill="none" stroke={frameCol} strokeWidth={sw * 1.15} strokeLinecap="round" strokeLinejoin="round" />
      )}
      {/* left and right lenses */}
      <rect x={-48} y={-14} width={40} height={28} rx={12} fill={t.glassesLens} fillOpacity={0.86} stroke={frameCol} strokeWidth={sw * 1.25} />
      <rect x={8} y={-14} width={40} height={28} rx={12} fill={t.glassesLens} fillOpacity={0.86} stroke={frameCol} strokeWidth={sw * 1.25} />
      {/* bridge */}
      <path d="M-8 -4 Q0 -12 8 -4" fill="none" stroke={frameCol} strokeWidth={sw * 1.2} strokeLinecap="round" />
      {/* specular lens glints */}
      <path d="M-38 -6 L-28 6" stroke={t.glassShine} strokeWidth={3.5} strokeLinecap="round" opacity={0.65 + glint * 0.35} />
      <path d="M18 -6 L28 6" stroke={t.glassShine} strokeWidth={3.5} strokeLinecap="round" opacity={0.65 + glint * 0.35} />
      {glint > 0.15 && (
        <g transform="translate(-32 -8)" opacity={glint}>
          <line x1={-10} y1={0} x2={10} y2={0} stroke={t.lampGlow} strokeWidth={3} strokeLinecap="round" />
          <line x1={0} y1={-10} x2={0} y2={10} stroke={t.lampGlow} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Small pair of reading glasses worn on a faceless Figure's head (no eyes, just bridge + lenses). */
export const WornGlasses: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-36} y={-11} width={30} height={22} rx={9} fill={t.glassesLens} fillOpacity={0.75} stroke={t.glassesFrame} strokeWidth={4} />
    <rect x={6} y={-11} width={30} height={22} rx={9} fill={t.glassesLens} fillOpacity={0.75} stroke={t.glassesFrame} strokeWidth={4} />
    <path d="M-6 -2 Q0 -8 6 -2" fill="none" stroke={t.glassesFrame} strokeWidth={4} />
  </g>
);

/** Clean hair cap for aged Pak Haris (white/gray) drawn over top of Figure's round head. */
export const WhiteHairCap: React.FC<{ t: Theme; x: number; y: number; scale?: number; tilt?: number }> = ({ t, x, y, scale = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}>
    <path
      d="M-56 -8 Q-54 -68 0 -64 Q54 -68 56 -8 Q36 -38 0 -40 Q-36 -38 -56 -8 Z"
      fill={t.harisHairGray}
      stroke={t.outline}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </g>
);

/** Office pen cup holding blue ballpoint pens. */
export const PenCup: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* three blue pens */}
    <g transform="rotate(-14 -8 -36)">
      <rect x={-12} y={-66} width={7} height={46} rx={3} fill={t.penBlue} stroke={t.outline} strokeWidth={2.5} />
    </g>
    <g transform="rotate(4 2 -36)">
      <rect x={-2} y={-72} width={7} height={52} rx={3} fill={t.penBlue} stroke={t.outline} strokeWidth={2.5} />
    </g>
    <g transform="rotate(18 12 -36)">
      <rect x={8} y={-64} width={7} height={44} rx={3} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
    </g>
    {/* cup body */}
    <path d="M-20 -36 L20 -36 L16 0 L-16 0 Z" fill={t.penCup} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
    <ellipse cx={0} cy={-36} rx={20} ry={5} fill={mixHex(t.penCup, t.text, 0.25)} stroke={t.outline} strokeWidth={3} />
  </g>
);

/** Administrative form sheet with crisp lines and optional red stamp. */
export const FormSheet: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  stamped?: boolean;
  filled?: number;
}> = ({ t, x, y, scale = 1, rotate = 0, stamped = false, filled = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <rect x={-44} y={-56} width={88} height={112} rx={6} fill={t.paperForm} stroke={t.outline} strokeWidth={3.5} />
    <rect x={-30} y={-42} width={60} height={8} rx={3} fill={t.panel} opacity={0.35} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <line x1={-30} y1={-22 + i * 16} x2={30} y2={-22 + i * 16} stroke={t.panel} strokeWidth={2.4} opacity={0.28} />
        {filled > i / 5 && (
          <line
            x1={-28}
            y1={-24 + i * 16}
            x2={-28 + Math.min(1, filled * 5 - i) * 48}
            y2={-24 + i * 16}
            stroke={t.penBlue}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        )}
      </g>
    ))}
    {stamped && <circle cx={18} cy={36} r={11} fill="none" stroke={t.stampRed} strokeWidth={3} opacity={0.85} />}
  </g>
);

/** Tall office file stack on desk. */
export const FileStack: React.FC<{ t: Theme; x: number; y: number; count?: number; scale?: number }> = ({
  t,
  x,
  y,
  count = 6,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {Array.from({ length: count }, (_, i) => {
      const yy = -i * 15;
      const dx = (i % 2 === 0 ? -1 : 1) * (2 + (i % 3));
      const fill = i % 3 === 0 ? t.paperStack : i % 3 === 1 ? t.paperForm : mixHex(t.envelopeBrown, t.paperForm, 0.55);
      return (
        <g key={i} transform={`translate(${dx} ${yy})`}>
          <rect x={-56} y={-14} width={112} height={14} rx={3} fill={fill} stroke={t.outline} strokeWidth={3} />
          <line x1={-46} y1={-7} x2={46} y2={-7} stroke={t.outline} strokeWidth={1.6} opacity={0.25} />
        </g>
      );
    })}
  </g>
);

/** Round office wall clock showing 07.00 (or custom hour/min) + crisp digital readout below. */
export const WallClock: React.FC<{
  t: Theme;
  x: number;
  y: number;
  hour?: number;
  minute?: number;
  tickFrame?: number;
  label?: string;
  scale?: number;
}> = ({ t, x, y, hour = 7, minute = 0, tickFrame = 0, label = "07.00", scale = 1 }) => {
  const hAngle = ((hour % 12) + minute / 60) * 30 - 90;
  const mAngle = minute * 6 - 90;
  const sAngle = Math.floor(tickFrame / 15) * 12 - 90;
  const hand = (deg: number, len: number) => ({
    x: Math.cos((deg * Math.PI) / 180) * len,
    y: Math.sin((deg * Math.PI) / 180) * len,
  });
  const hh = hand(hAngle, 26);
  const mm = hand(mAngle, 38);
  const ss = hand(sAngle, 42);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r={56} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />
      <circle r={47} fill={t.paperForm} stroke={t.outline} strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 37}
            y1={Math.sin(a) * 37}
            x2={Math.cos(a) * 43}
            y2={Math.sin(a) * 43}
            stroke={t.panel}
            strokeWidth={i % 3 === 0 ? 3.5 : 2}
            strokeLinecap="round"
          />
        );
      })}
      <line x1={0} y1={0} x2={hh.x} y2={hh.y} stroke={t.outline} strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={mm.x} y2={mm.y} stroke={t.outline} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={ss.x} y2={ss.y} stroke={t.stampRed} strokeWidth={2} strokeLinecap="round" />
      <circle r={4.5} fill={t.outline} />
      {label ? (
        <g transform="translate(0 78)">
          <rect x={-52} y={-20} width={104} height={36} rx={12} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
          <text y={6} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.accent}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Compact corner photocopier with animated scanning light bar. */
export const Photocopier: React.FC<{ t: Theme; x: number; y: number; scan?: number; scale?: number }> = ({
  t,
  x,
  y,
  scan = 0,
  scale = 1,
}) => {
  const beamX = -46 + ((scan % 1) * 92);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-64} y={-110} width={128} height={110} rx={10} fill={t.photocopier} stroke={t.outline} strokeWidth={4} />
      <rect x={-54} y={-50} width={108} height={36} rx={5} fill={mixHex(t.photocopier, t.panel, 0.35)} stroke={t.outline} strokeWidth={3} />
      {/* top scanner bed */}
      <rect x={-58} y={-122} width={116} height={16} rx={4} fill={t.paperStack} stroke={t.outline} strokeWidth={3.5} />
      <line x1={beamX} y1={-120} x2={beamX} y2={-108} stroke={t.lampGlow} strokeWidth={6} opacity={0.85} />
      {/* output paper tray */}
      <path d="M64 -76 L96 -68 L94 -58 L64 -64 Z" fill={t.paperForm} stroke={t.outline} strokeWidth={3} />
      <circle cx={42} cy={-94} r={5} fill={t.accent} />
    </g>
  );
};

/** Untouched closed lunch box sitting on desk corner. */
export const LunchBox: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-38} y={-26} width={76} height={26} rx={8} fill={t.lunchBox} stroke={t.outline} strokeWidth={3.5} />
    <rect x={-41} y={-34} width={82} height={12} rx={6} fill={mixHex(t.lunchBox, t.text, 0.25)} stroke={t.outline} strokeWidth={3.5} />
    <rect x={-10} y={-28} width={20} height={12} rx={4} fill={t.paperForm} stroke={t.outline} strokeWidth={2.5} />
  </g>
);

/** Thin brown kraft honorarium envelope. */
export const HonorEnvelope: React.FC<{ t: Theme; x: number; y: number; rotate?: number; scale?: number }> = ({
  t,
  x,
  y,
  rotate = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <rect x={-52} y={-26} width={104} height={52} rx={5} fill={t.envelopeBrown} stroke={t.outline} strokeWidth={3.5} />
    <path d="M-52 -24 L0 4 L52 -24" fill="none" stroke={t.outline} strokeWidth={3} strokeLinejoin="round" />
    <line x1={-32} y1={14} x2={24} y2={14} stroke={t.woodDark} strokeWidth={3} opacity={0.5} strokeLinecap="round" />
  </g>
);

/** Clear glass reading-glasses display case with gold plaque "Kacamata Loket Pak Haris". */
export const GlassGlassesBox: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  open?: number;
  showPlaque?: boolean;
  glint?: number;
}> = ({ t, x, y, scale = 1, open = 0, showPlaque = true, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* warm wood base */}
    <rect x={-78} y={-14} width={156} height={18} rx={5} fill={t.woodNew} stroke={t.outline} strokeWidth={3.5} />
    {/* glass enclosure */}
    <rect x={-72} y={-78} width={144} height={64} rx={8} fill={t.glassPane} fillOpacity={0.42} stroke={t.outline} strokeWidth={3.5} />
    {/* lid lifting when opened */}
    <g transform={`translate(-72 -78) rotate(${-open * 42})`}>
      <rect x={0} y={-8} width={144} height={10} rx={4} fill={t.glassShine} fillOpacity={0.78} stroke={t.outline} strokeWidth={3} />
    </g>
    {/* two neat pairs of reading glasses inside */}
    <ReadingGlasses t={t} x={-28} y={-34} scale={0.48} glint={glint} />
    <ReadingGlasses t={t} x={28} y={-34} scale={0.48} warmFrame glint={glint} />
    {/* glass highlight streaks */}
    <path d="M-58 -68 L-34 -24" stroke={t.glassShine} strokeWidth={6} opacity={0.55 + glint * 0.3} strokeLinecap="round" />
    <path d="M22 -68 L40 -34" stroke={t.glassShine} strokeWidth={4} opacity={0.45 + glint * 0.3} strokeLinecap="round" />
    {/* gold name plaque (untextured, crisp) */}
    {showPlaque && (
      <g transform="translate(0 20)">
        <rect x={-98} y={-16} width={196} height={32} rx={7} fill={t.labelGold} stroke={t.outline} strokeWidth={3} />
        <text y={5} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={13.5} fill={t.panel}>
          Kacamata Loket Pak Haris
        </text>
      </g>
    )}
  </g>
);

/** Crisp untextured loket number sign hanging above service counters. */
export const LoketSign: React.FC<{ t: Theme; x: number; y: number; text: string; highlight?: boolean; scale?: number }> = ({
  t,
  x,
  y,
  text,
  highlight = false,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-76} y={-24} width={152} height={48} rx={12} fill={highlight ? t.accent : t.panel} stroke={t.outline} strokeWidth={4} />
    <text y={9} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={highlight ? t.panel : t.text}>
      {text}
    </text>
  </g>
);

/** Big 15 TAHUN time-leap card with rotating clock and sun/moon cycle (untextured). */
export const TimeLeapCard: React.FC<{ t: Theme; x: number; y: number; spin: number; pop: number }> = ({ t, x, y, spin, pop }) => {
  if (pop <= 0.01) return null;
  const handA = (spin * 360 * Math.PI) / 180;
  const orbitA = spin * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <rect x={-230} y={-92} width={460} height={184} rx={28} fill={t.panel} stroke={t.accent} strokeWidth={6} />
      {/* spinning clock dial on left */}
      <g transform="translate(-140 0)">
        <circle r={50} fill={t.paperForm} stroke={t.outline} strokeWidth={4} />
        <line x1={0} y1={0} x2={Math.cos(handA) * 34} y2={Math.sin(handA) * 34} stroke={t.outline} strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.cos(handA * 0.25) * 22} y2={Math.sin(handA * 0.25) * 22} stroke={t.accent2} strokeWidth={5} strokeLinecap="round" />
        <circle r={5} fill={t.outline} />
        {/* tiny sun & moon orbiting rim */}
        <circle cx={Math.cos(orbitA) * 58} cy={Math.sin(orbitA) * 58} r={9} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
        <circle cx={Math.cos(orbitA + Math.PI) * 58} cy={Math.sin(orbitA + Math.PI) * 58} r={7} fill={t.glassesLens} stroke={t.outline} strokeWidth={2.5} />
      </g>
      <text x={45} y={-4} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={74} fill={t.accent}>
        15
      </text>
      <text x={45} y={48} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={40} letterSpacing={4} fill={t.text}>
        TAHUN
      </text>
    </g>
  );
};

/** Small crisp speech bubble for Pak Haris's 3-word spoken line (untextured). */
export const SpeechChip: React.FC<{ t: Theme; x: number; y: number; text: string; pop: number }> = ({ t, x, y, text, pop }) => {
  if (pop <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <rect x={-130} y={-34} width={260} height={68} rx={34} fill={t.text} stroke={t.outline} strokeWidth={4.5} />
      <path d="M-24 32 L-40 54 L2 32 Z" fill={t.text} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
      <text y={10} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={30} fill={t.panel}>
        {text}
      </text>
    </g>
  );
};
