import React from "react";
import { mixHex, type Theme } from "../theme";

/** Crisp glowing IGD hospital sign in world coordinates (no texture). */
export const IgdSign: React.FC<{ t: Theme; x: number; y: number; scale?: number; pulse?: number }> = ({
  t,
  x,
  y,
  scale = 1,
  pulse = 0.5,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect
      x={-84}
      y={-32}
      width={168}
      height={64}
      rx={12}
      fill={t.igdSignRed}
      opacity={0.22 + pulse * 0.14}
    />
    <rect
      x={-72}
      y={-24}
      width={144}
      height={48}
      rx={10}
      fill={t.igdSignRed}
      stroke={t.outline}
      strokeWidth={4}
    />
    {/* Small white medical cross beside IGD text */}
    <rect x={-54} y={-5} width={22} height={10} rx={2} fill={t.text} />
    <rect x={-48} y={-11} width={10} height={22} rx={2} fill={t.text} />
    <text
      x={14}
      y={11}
      textAnchor="middle"
      fontFamily={t.fontDisplay}
      fontWeight={900}
      fontSize={30}
      fill={t.text}
      letterSpacing={2}
    >
      IGD
    </text>
  </g>
);

/** Clean parking booth sign (POS 1 / POS 2), untextured. */
export const PosSign: React.FC<{ t: Theme; x: number; y: number; text: string; highlight?: boolean }> = ({
  t,
  x,
  y,
  text,
  highlight = false,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      x={-76}
      y={-24}
      width={152}
      height={48}
      rx={10}
      fill={highlight ? t.accent : t.panel}
      stroke={t.outline}
      strokeWidth={4}
    />
    <text
      x={0}
      y={9}
      textAnchor="middle"
      fontFamily={t.fontDisplay}
      fontWeight={800}
      fontSize={24}
      fill={highlight ? t.panel : t.text}
      letterSpacing={1}
    >
      {text}
    </text>
  </g>
);

/** Striped red-and-white parking barrier gate pivoting smoothly from its post. */
export const BarrierGate: React.FC<{ t: Theme; x: number; y: number; angleDeg?: number; length?: number }> = ({
  t,
  x,
  y,
  angleDeg = 0,
  length = 220,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Gate post housing */}
    <rect x={-22} y={-14} width={44} height={116} rx={8} fill={t.accent} stroke={t.outline} strokeWidth={4} />
    <rect x={-16} y={24} width={32} height={14} rx={3} fill={t.panel} />
    {/* Rotating arm */}
    <g transform={`rotate(${angleDeg})`}>
      <rect x={-8} y={-10} width={length} height={20} rx={6} fill={t.barrierWhite} stroke={t.outline} strokeWidth={3.5} />
      {[18, 68, 118, 168].map((sx) =>
        sx + 26 <= length ? (
          <path
            key={sx}
            d={`M${sx} -8 H${sx + 26} L${sx + 16} 8 H${sx - 10} Z`}
            fill={t.barrierRed}
          />
        ) : null,
      )}
      <circle cx={0} cy={0} r={11} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
    </g>
  </g>
);

/** Iconic Indonesian monoblock red plastic chair, with optional crack for Scene 3. */
export const RedPlasticChair: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  cracked?: boolean;
}> = ({ t, x, y, scale = 1, rotate = 0, cracked = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* Ground shadow */}
    <ellipse cx={0} cy={4} rx={44} ry={9} fill={t.panel} opacity={0.32} />
    {/* Back legs */}
    <path d="M-26 -54 L-32 0" stroke={t.outline} strokeWidth={11} strokeLinecap="round" />
    <path d="M-26 -54 L-32 0" stroke={t.chairRedDark} strokeWidth={6} strokeLinecap="round" />
    <path d="M26 -54 L32 0" stroke={t.outline} strokeWidth={11} strokeLinecap="round" />
    <path d="M26 -54 L32 0" stroke={t.chairRedDark} strokeWidth={6} strokeLinecap="round" />
    {/* Backrest */}
    <path
      d="M-30 -58 Q-34 -102 -26 -116 Q0 -124 26 -116 Q34 -102 30 -58 Z"
      fill={t.chairRed}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Ventilation slots in backrest */}
    <rect x={-18} y={-104} width={10} height={32} rx={5} fill={t.chairRedDark} />
    <rect x={8} y={-104} width={10} height={32} rx={5} fill={t.chairRedDark} />
    {/* Optional visible crack on backrest */}
    {cracked ? (
      <path
        d="M-4 -118 L4 -98 L-6 -84 L7 -68 L2 -56"
        fill="none"
        stroke={t.chairCrack}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : null}
    {/* Seat pan */}
    <path
      d="M-36 -56 Q0 -64 36 -56 L38 -42 Q0 -48 -38 -42 Z"
      fill={mixHex(t.chairRed, t.text, 0.12)}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Front legs */}
    <path d="M-30 -44 L-36 2" stroke={t.outline} strokeWidth={12} strokeLinecap="round" />
    <path d="M-30 -44 L-36 2" stroke={t.chairRed} strokeWidth={7} strokeLinecap="round" />
    <path d="M30 -44 L36 2" stroke={t.outline} strokeWidth={12} strokeLinecap="round" />
    <path d="M30 -44 L36 2" stroke={t.chairRed} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Classic Indonesian insulated hot-water thermos flask. */
export const ThermosFlask: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  pouring?: number;
}> = ({ t, x, y, scale = 1, rotate = 0, pouring = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* Handle */}
    <path
      d="M16 -52 Q36 -50 36 -28 Q36 -10 16 -10"
      fill="none"
      stroke={t.outline}
      strokeWidth={9}
      strokeLinecap="round"
    />
    <path
      d="M16 -52 Q36 -50 36 -28 Q36 -10 16 -10"
      fill="none"
      stroke={t.thermosCap}
      strokeWidth={4.5}
      strokeLinecap="round"
    />
    {/* Body */}
    <rect x={-18} y={-60} width={36} height={60} rx={8} fill={t.thermosBody} stroke={t.outline} strokeWidth={3.8} />
    {/* Decorative warm band */}
    <rect x={-16} y={-38} width={32} height={10} fill={t.thermosCap} opacity={0.85} />
    {/* Neck & cap */}
    <path d="M-14 -60 L-10 -76 H10 L14 -60 Z" fill={t.thermosCap} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
    {/* Highlight strip */}
    <line x1={-9} y1={-52} x2={-9} y2={-10} stroke={t.text} strokeWidth={3} strokeLinecap="round" opacity={0.45} />
    {/* Optional pouring water stream */}
    {pouring > 0.05 ? (
      <path
        d={`M-4 -76 Q${-18 - pouring * 12} ${-40} ${-26 - pouring * 18} ${12 + pouring * 28}`}
        fill="none"
        stroke={t.steamSoft}
        strokeWidth={5 * pouring}
        strokeLinecap="round"
        opacity={0.85}
      />
    ) : null}
  </g>
);

/** Paper cup with optional animated rising steam wisps. */
export const PaperCup: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  steaming?: boolean;
}> = ({ t, x, y, scale = 1, frame = 0, steaming = true }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-13 -28 H13 L10 0 H-10 Z" fill={t.paperCup} stroke={t.outline} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-15} y={-32} width={30} height={6} rx={3} fill={t.paperCup} stroke={t.outline} strokeWidth={2.5} />
    <rect x={-11} y={-18} width={22} height={6} fill={t.accent} opacity={0.75} />
    {steaming ? (
      <g opacity={0.62}>
        {[-5, 4].map((sx, idx) => {
          const shift = ((frame * 0.6 + idx * 14) % 28) / 28;
          return (
            <path
              key={sx}
              d={`M${sx} ${-36 - shift * 18} Q${sx + 5} ${-46 - shift * 18} ${sx - 2} ${-56 - shift * 18}`}
              fill="none"
              stroke={t.steamSoft}
              strokeWidth={2.8}
              strokeLinecap="round"
              opacity={Math.sin(shift * Math.PI)}
            />
          );
        })}
      </g>
    ) : null}
  </g>
);

/** Reflective orange parking vest overlay pinned onto Pak Soleh's chest (local RIG torso y = -380). */
export const ParkingVestPin: React.FC<{ t: Theme }> = ({ t }) => (
  <g transform="translate(0 -380)">
    {/* Reflective horizontal & vertical safety stripes */}
    <rect x={-56} y={-22} width={112} height={13} rx={3} fill={t.lampGlow} stroke={t.outline} strokeWidth={2.5} opacity={0.92} />
    <rect x={-56} y={12} width={112} height={13} rx={3} fill={t.lampGlow} stroke={t.outline} strokeWidth={2.5} opacity={0.92} />
    <rect x={-34} y={-68} width={12} height={92} rx={3} fill={t.lampGlow} stroke={t.outline} strokeWidth={2} opacity={0.88} />
    <rect x={22} y={-68} width={12} height={92} rx={3} fill={t.lampGlow} stroke={t.outline} strokeWidth={2} opacity={0.88} />
  </g>
);

/** Wet parking vest hanging on a wall hook inside the booth in Scene 3. */
export const HangingWetVest: React.FC<{ t: Theme; x: number; y: number; frame: number }> = ({ t, x, y, frame }) => {
  const dropPhase = (frame % 36) / 36;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-4} r={6} fill={t.panel} stroke={t.outline} strokeWidth={3} />
      <path
        d="M-14 0 L-44 26 L-36 124 Q0 132 36 124 L44 26 L14 0 Q0 14 -14 0 Z"
        fill={mixHex(t.solehVest, t.panel, 0.25)}
        stroke={t.outline}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect x={-36} y={64} width={72} height={11} rx={3} fill={t.lampGlow} opacity={0.7} />
      <rect x={-35} y={92} width={70} height={11} rx={3} fill={t.lampGlow} opacity={0.7} />
      {/* Slow water drop falling from vest hem */}
      <ellipse
        cx={-18}
        cy={132 + dropPhase * 68}
        rx={3.5}
        ry={6.5}
        fill={t.rainDrop}
        opacity={Math.sin(dropPhase * Math.PI) * 0.9}
      />
    </g>
  );
};

/** Wall clock pointing to 02.00 inside the wooden parking booth (untextured). */
export const WallClock0200: React.FC<{ t: Theme; x: number; y: number; frame: number; r?: number }> = ({
  t,
  x,
  y,
  frame,
  r = 52,
}) => {
  const secAngle = Math.floor(frame / 15) * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={0} r={r} fill={t.clockFace} stroke={t.woodDark} strokeWidth={9} />
      <circle cx={0} cy={0} r={r + 4} fill="none" stroke={t.outline} strokeWidth={3.5} />
      {/* 12 hour markers */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1={0}
          y1={-(r - 10)}
          x2={0}
          y2={-(r - 18)}
          stroke={t.outline}
          strokeWidth={deg % 90 === 0 ? 4 : 2.5}
          transform={`rotate(${deg})`}
        />
      ))}
      {/* Minute hand at 12 (00) */}
      <line x1={0} y1={4} x2={0} y2={-(r - 16)} stroke={t.outline} strokeWidth={4.5} strokeLinecap="round" />
      {/* Hour hand at 2 (60 deg) */}
      <line x1={0} y1={4} x2={0} y2={-(r - 24)} stroke={t.outline} strokeWidth={6} strokeLinecap="round" transform="rotate(60)" />
      {/* Ticking second hand */}
      <line x1={0} y1={8} x2={0} y2={-(r - 14)} stroke={t.chairRed} strokeWidth={2.2} strokeLinecap="round" transform={`rotate(${secAngle})`} />
      <circle cx={0} cy={0} r={4.5} fill={t.outline} />
      {/* Crisp digital helper pill below clock */}
      <rect x={-44} y={r + 12} width={88} height={30} rx={8} fill={t.panel} stroke={t.outline} strokeWidth={3} />
      <text
        x={0}
        y={r + 34}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={800}
        fontSize={20}
        fill={t.accent}
      >
        02.00
      </text>
    </g>
  );
};

/** Pharmacy medicine paper bag carried by the patient's father. */
export const MedicineBag: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-12 -38 Q0 -52 12 -38" fill="none" stroke={t.outline} strokeWidth={3.5} />
    <rect x={-22} y={-38} width={44} height={46} rx={5} fill={t.medicineBag} stroke={t.outline} strokeWidth={3.5} />
    <rect x={-8} y={-20} width={16} height={6} rx={2} fill={t.foliageGreen} />
    <rect x={-3} y={-25} width={6} height={16} rx={2} fill={t.foliageGreen} />
  </g>
);

/** Open wooden booth drawer with only a few coins and thin bills (Scene 3). */
export const CoinDrawer: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Drawer box */}
    <path d="M-92 -22 L92 -22 L106 38 L-106 38 Z" fill={t.woodDark} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-82 -14 L82 -14 L92 26 L-92 26 Z" fill={mixHex(t.woodDark, t.panel, 0.35)} />
    {/* Front lip & metal handle */}
    <rect x={-106} y={32} width={212} height={24} rx={4} fill={t.woodBooth} stroke={t.outline} strokeWidth={4} />
    <rect x={-22} y={40} width={44} height={8} rx={4} fill={t.coinSilver} stroke={t.outline} strokeWidth={2.5} />
    {/* Sparse thin small notes */}
    <rect x={-64} y={-4} width={46} height={22} rx={3} fill={t.smallNote} stroke={t.outline} strokeWidth={2.5} transform="rotate(-6 -41 7)" />
    <rect x={-52} y={0} width={44} height={20} rx={3} fill={mixHex(t.smallNote, t.ticketPaper, 0.4)} stroke={t.outline} strokeWidth={2.5} transform="rotate(4 -30 10)" />
    {/* A few silver coins */}
    {[24, 42, 58, 36].map((cx, i) => (
      <circle
        key={i}
        cx={cx}
        cy={6 + (i % 2) * 10}
        r={7.5}
        fill={t.coinSilver}
        stroke={t.outline}
        strokeWidth={2.2}
      />
    ))}
  </g>
);

/** Large untextured 15 TAHUN time-leap card with spinning clock and night-to-day icon. */
export const TimeLeapCard15Y: React.FC<{ t: Theme; x: number; y: number; frame: number; progress: number }> = ({
  t,
  x,
  y,
  frame,
  progress,
}) => {
  const spinDeg = frame * 11;
  const sunLift = Math.sin(progress * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.86 + progress * 0.14})`}>
      <rect x={-268} y={-92} width={536} height={184} rx={26} fill={t.panel} stroke={t.accent} strokeWidth={6} />
      {/* Spinning clock dial on left with clear margin */}
      <g transform="translate(-194 0)">
        <circle cx={0} cy={0} r={38} fill={t.clockFace} stroke={t.accent} strokeWidth={5} />
        <line x1={0} y1={0} x2={0} y2={-26} stroke={t.panel} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${spinDeg})`} />
        <line x1={0} y1={0} x2={0} y2={-17} stroke={t.accent2} strokeWidth={5} strokeLinecap="round" transform={`rotate(${spinDeg * 0.18})`} />
        <circle cx={0} cy={0} r={4.5} fill={t.panel} />
      </g>
      {/* Crisp 15 TAHUN label */}
      <text
        x={44}
        y={-6}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={62}
        fill={t.accent}
        letterSpacing={2}
      >
        15 TAHUN
      </text>
      <text
        x={44}
        y={42}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={700}
        fontSize={24}
        fill={t.text}
        letterSpacing={3}
      >
        BERLALU
      </text>
      {/* Small moon-to-sun accent on top right */}
      <g transform="translate(226 -50)">
        <circle cx={0} cy={0} r={12} fill={t.lampGlow} opacity={0.4 + sunLift * 0.6} />
      </g>
    </g>
  );
};

/** Clean, peaceful hospital ward bed (no blood or intimidating medical devices). */
export const HospitalBed: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Floor shadow */}
    <ellipse cx={0} cy={14} rx={210} ry={22} fill={t.panel} opacity={0.2} />
    {/* Metal headboard & footboard */}
    <path d="M-196 -140 V12 M-180 -140 V12 M-196 -126 H-180" stroke={t.outline} strokeWidth={8} strokeLinecap="round" />
    <rect x={-196} y={-136} width={18} height={148} rx={6} fill={t.coinSilver} stroke={t.outline} strokeWidth={4} />
    <rect x={176} y={-76} width={18} height={88} rx={6} fill={t.coinSilver} stroke={t.outline} strokeWidth={4} />
    {/* Mattress & clean white sheet */}
    <rect x={-182} y={-68} width={362} height={46} rx={12} fill={t.bedSheet} stroke={t.outline} strokeWidth={4} />
    {/* Soft pillow */}
    <ellipse cx={-136} cy={-78} rx={42} ry={18} fill={t.text} stroke={t.outline} strokeWidth={3.5} />
    {/* Metal frame rail */}
    <rect x={-188} y={-24} width={376} height={16} rx={6} fill={t.coinSilver} stroke={t.outline} strokeWidth={3.5} />
    {/* Wheels */}
    <circle cx={-168} cy={12} r={10} fill={t.panel} stroke={t.outline} strokeWidth={3} />
    <circle cx={166} cy={12} r={10} fill={t.panel} stroke={t.outline} strokeWidth={3} />
  </g>
);

/** Soft blanket drawn over Pak Soleh's lower body on the hospital bed. */
export const BedBlanket: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M-86 -74 Q40 -86 178 -68 L182 -18 H-88 Z"
      fill={t.blanketSoft}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M-86 -74 Q40 -86 178 -68 L178 -54 Q40 -70 -86 -58 Z" fill={t.text} opacity={0.85} />
  </g>
);

/** Warm wooden bedside visitor chair (empty in Scene 4, occupied in Scene 5). */
export const VisitorChair: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={6} rx={48} ry={10} fill={t.panel} opacity={0.22} />
    {/* Legs */}
    <line x1={-32} y1={-60} x2={-36} y2={4} stroke={t.outline} strokeWidth={12} strokeLinecap="round" />
    <line x1={-32} y1={-60} x2={-36} y2={4} stroke={t.woodDark} strokeWidth={6.5} strokeLinecap="round" />
    <line x1={32} y1={-60} x2={36} y2={4} stroke={t.outline} strokeWidth={12} strokeLinecap="round" />
    <line x1={32} y1={-60} x2={36} y2={4} stroke={t.woodDark} strokeWidth={6.5} strokeLinecap="round" />
    {/* Backrest */}
    <rect x={-36} y={-142} width={72} height={74} rx={12} fill={t.visitorChair} stroke={t.outline} strokeWidth={4} />
    {/* Seat cushion */}
    <rect x={-42} y={-68} width={84} height={20} rx={8} fill={mixHex(t.visitorChair, t.text, 0.14)} stroke={t.outline} strokeWidth={4} />
  </g>
);

/** Warm fruit gift basket brought by visitors in Scene 5. */
export const FruitBasket: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-24 -22 Q0 -58 24 -22" fill="none" stroke={t.woodDark} strokeWidth={5} />
    <circle cx={-12} cy={-26} r={11} fill={t.accent} stroke={t.outline} strokeWidth={3} />
    <circle cx={6} cy={-30} r={11} fill={t.chairRed} stroke={t.outline} strokeWidth={3} />
    <circle cx={16} cy={-22} r={10} fill={t.foliageGreen} stroke={t.outline} strokeWidth={3} />
    <path d="M-30 -22 H30 L22 0 H-22 Z" fill={t.woodNightstand} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);

/** Soft silver-white hair crown for elder Pak Soleh (Scenes 4 & 5). */
export const GrayHairCrown: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M-54 -8 Q-52 -58 0 -62 Q52 -58 54 -8 Q34 -30 0 -28 Q-34 -30 -54 -8 Z"
      fill={t.solehHairGray}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </g>
);
