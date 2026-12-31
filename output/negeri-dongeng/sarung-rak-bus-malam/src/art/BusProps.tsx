import React from "react";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Neatly folded Indonesian plaid sarung (sarung kotak-kotak) with fabric texture. */
export const PlaidSarungFolded: React.FC<{
  t: Theme;
  x: number;
  y: number;
  w?: number;
  h?: number;
  clean?: boolean;
  rotate?: number;
}> = ({ t, x, y, w = 84, h = 34, clean = false, rotate = 0 }) => {
  const base = clean ? t.sarungClean : t.sarungBase;
  const stripe = clean ? t.sarungCleanStripe : t.sarungStripe;
  const accent = clean ? mixHex(t.sarungClean, t.accent, 0.25) : t.sarungAccent;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <TexOver
        layers={["fabric"]}
        shape={
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx={8}
            fill={base}
            stroke={t.outline}
            strokeWidth={3.5}
          />
        }
      />
      <line x1={-w * 0.26} y1={-h / 2 + 2} x2={-w * 0.26} y2={h / 2 - 2} stroke={stripe} strokeWidth={5} />
      <line x1={w * 0.22} y1={-h / 2 + 2} x2={w * 0.22} y2={h / 2 - 2} stroke={stripe} strokeWidth={4} />
      <line x1={-w / 2 + 3} y1={0} x2={w / 2 - 3} y2={0} stroke={accent} strokeWidth={5} />
      <line x1={-w / 2 + 3} y1={h * 0.26} x2={w / 2 - 3} y2={h * 0.26} stroke={stripe} strokeWidth={2.5} opacity={0.85} />
    </g>
  );
};

/** Torn plaid sarung resting on empty bus seat in S03. */
export const TornSarung: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <TexOver
      layers={["fabric"]}
      shape={
        <path
          d="M-76 -22 L66 -22 Q74 -22 74 -12 L74 16 L44 20 L34 6 L20 22 L8 12 L-10 24 L-72 20 Q-78 18 -78 10 L-78 -14 Q-78 -22 -76 -22 Z"
          fill={t.sarungBase}
          stroke={t.outline}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      }
    />
    <line x1={-40} y1={-20} x2={-40} y2={20} stroke={t.sarungStripe} strokeWidth={6} />
    <line x1={18} y1={-20} x2={18} y2={16} stroke={t.sarungStripe} strokeWidth={5} />
    <line x1={-74} y1={-2} x2={70} y2={-2} stroke={t.sarungAccent} strokeWidth={6} />
    {/* Jagged frayed tear edge */}
    <path
      d="M44 20 L34 6 L20 22 L8 12 L-10 24"
      fill="none"
      stroke={t.sarungTear}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M36 10 L42 28 M22 20 L25 32 M6 14 L2 28" stroke={t.sarungStripe} strokeWidth={2.5} strokeLinecap="round" />
  </g>
);

/** Wooden-slat overhead bus luggage rack holding folded plaid sarungs. */
export const OverheadRack: React.FC<{
  t: Theme;
  x: number;
  y: number;
  width: number;
  sarungCount?: number;
  clean?: boolean;
}> = ({ t, x, y, width, sarungCount = 4, clean = false }) => {
  const step = Math.min(98, (width - 60) / Math.max(1, sarungCount));
  const startX = x + 48;
  return (
    <g>
      <TexOver
        layers={["wood"]}
        shape={
          <rect
            x={x}
            y={y}
            width={width}
            height={22}
            rx={6}
            fill={t.woodRack}
            stroke={t.outline}
            strokeWidth={4}
          />
        }
      />
      <rect x={x + 8} y={y - 12} width={width - 16} height={8} rx={4} fill={t.metalRail} stroke={t.outline} strokeWidth={2.5} />
      {[0.12, 0.5, 0.88].map((u) => (
        <path
          key={u}
          d={`M${x + width * u} ${y + 22} L${x + width * u} ${y + 44} L${x + width * u - 14} ${y + 52}`}
          fill="none"
          stroke={t.outline}
          strokeWidth={5}
          strokeLinecap="round"
        />
      ))}
      {Array.from({ length: sarungCount }, (_, i) => (
        <PlaidSarungFolded
          key={i}
          t={t}
          x={startX + i * step}
          y={y - 24}
          w={78}
          h={30}
          clean={clean}
          rotate={i % 2 === 0 ? -1.5 : 1.5}
        />
      ))}
    </g>
  );
};

/** Economy intercity bus vinyl seat with backrest, cushion, and top grab bar. */
export const BusSeat: React.FC<{
  t: Theme;
  x: number;
  y: number;
  w?: number;
  h?: number;
  clean?: boolean;
  facingLeft?: boolean;
}> = ({ t, x, y, w = 136, h = 190, clean = false, facingLeft = false }) => {
  const main = clean ? t.frontSeatClean : t.seatVinyl;
  const dark = clean ? mixHex(t.frontSeatClean, t.outline, 0.28) : t.seatVinylDark;
  return (
    <g transform={`translate(${x} ${y}) scale(${facingLeft ? -1 : 1} 1)`}>
      {/* Legs */}
      <rect x={-w * 0.35} y={-24} width={14} height={66} rx={4} fill={t.metalRail} stroke={t.outline} strokeWidth={3.5} />
      <rect x={w * 0.22} y={-24} width={14} height={66} rx={4} fill={t.metalRail} stroke={t.outline} strokeWidth={3.5} />
      {/* Backrest */}
      <rect
        x={-w * 0.44}
        y={-h}
        width={w * 0.42}
        height={h - 24}
        rx={18}
        fill={main}
        stroke={t.outline}
        strokeWidth={4}
      />
      <rect
        x={-w * 0.38}
        y={-h + 16}
        width={w * 0.30}
        height={42}
        rx={10}
        fill={clean ? t.text : mixHex(main, t.text, 0.24)}
        opacity={clean ? 0.85 : 0.45}
      />
      {/* Top metal grab bar */}
      <rect x={-w * 0.46} y={-h - 10} width={w * 0.46} height={12} rx={6} fill={t.metalRail} stroke={t.outline} strokeWidth={3} />
      {/* Seat cushion */}
      <rect
        x={-w * 0.42}
        y={-48}
        width={w * 0.92}
        height={38}
        rx={14}
        fill={dark}
        stroke={t.outline}
        strokeWidth={4}
      />
      {/* Armrest */}
      <rect x={-w * 0.22} y={-86} width={w * 0.64} height={14} rx={7} fill={dark} stroke={t.outline} strokeWidth={3} />
    </g>
  );
};

/** Small leather waist ticket pouch worn by bus conductors (passed as `pin` prop on Figure). */
export const TicketPouchPin: React.FC<{ t: Theme; thinTickets?: boolean }> = ({ t, thinTickets = false }) => (
  <g transform="translate(0 -266)">
    {/* Waist strap */}
    <rect x={-66} y={-10} width={132} height={14} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={3} />
    {/* Pouch */}
    <rect x={-26} y={-14} width={52} height={36} rx={10} fill={t.ticketPouch} stroke={t.outline} strokeWidth={3.5} />
    <path d="M-24 -2 L0 10 L24 -2" fill="none" stroke={t.outline} strokeWidth={3} />
    {/* Peeking paper ticket stubs */}
    <rect x={-16} y={-24} width={thinTickets ? 14 : 26} height={14} rx={3} fill={t.ticketPaper} stroke={t.outline} strokeWidth={2.5} />
  </g>
);

/** Gray hair cap rendered cleanly on Pak Tarno after the 15-year time jump (S04-S05). */
export const GrayHairOverlay: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale: number;
  tilt?: number;
  look?: number;
  sit?: number;
}> = ({ t, x, y, scale, tilt = 0, look = 0, sit = 0 }) => {
  const hipDrop = sit * 118;
  const headCx = look * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(0 ${hipDrop}) translate(${headCx} ${-566 + 52}) rotate(${tilt}) translate(0 -52)`}>
      <path
        d="M-54 -10 Q-50 -70 0 -64 Q50 -70 54 -10 Q38 -38 0 -42 Q-38 -38 -54 -10 Z"
        fill={t.tarnoHairGray}
        stroke={t.outline}
        strokeWidth={3.5}
      />
    </g>
  );
};

/** Small bundle of paper bus tickets held in hand. */
export const TicketBundle: React.FC<{ t: Theme; thin?: boolean }> = ({ t, thin = false }) => (
  <g transform="translate(0 -12) rotate(-14)">
    {!thin && (
      <rect x={-22} y={-28} width={44} height={54} rx={5} fill={mixHex(t.ticketPaper, t.woodRack, 0.25)} stroke={t.outline} strokeWidth={3} transform="translate(5 5)" />
    )}
    <rect x={-22} y={-28} width={44} height={54} rx={5} fill={t.ticketPaper} stroke={t.outline} strokeWidth={3.5} />
    <line x1={-14} y1={-12} x2={14} y2={-12} stroke={t.outline} strokeWidth={2.5} opacity={0.6} />
    <line x1={-14} y1={2} x2={10} y2={2} stroke={t.outline} strokeWidth={2.5} opacity={0.5} />
    <rect x={-22} y={-28} width={44} height={11} rx={3} fill={t.sarungAccent} stroke={t.outline} strokeWidth={2.5} />
  </g>
);

/** Humble worn cloth travel bag carried by older Pak Tarno (S04-S05). */
export const ClothBag: React.FC<{ t: Theme; x?: number; y?: number; scale?: number }> = ({
  t,
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-24 -8 Q0 -42 24 -8" fill="none" stroke={t.woodDark} strokeWidth={7} strokeLinecap="round" />
    <TexOver
      layers={["fabric"]}
      shape={
        <path
          d="M-46 -6 L46 -6 L54 58 Q54 70 40 70 L-40 70 Q-54 70 -54 58 Z"
          fill={t.clothBag}
          stroke={t.outline}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      }
    />
    <line x1={-46} y1={14} x2={46} y2={14} stroke={t.woodDark} strokeWidth={4} opacity={0.65} />
    <rect x={-12} y={8} width={24} height={14} rx={4} fill={t.sarungStripe} stroke={t.outline} strokeWidth={2.5} />
  </g>
);

/** Round terminal wall clock showing 22.00 with gently ticking second hand (untextured numbers). */
export const TerminalClock: React.FC<{ t: Theme; x: number; y: number; r?: number; frame: number }> = ({
  t,
  x,
  y,
  r = 58,
  frame,
}) => {
  const secAngle = ((Math.floor(frame / 15) * 6) % 360) - 90;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 8} fill={t.panel} stroke={t.outline} strokeWidth={4} />
      <circle r={r} fill={t.clockFace} stroke={t.outline} strokeWidth={3} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = deg % 90 === 0 ? r * 0.72 : r * 0.82;
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * r1}
            y1={Math.sin(rad) * r1}
            x2={Math.cos(rad) * (r * 0.92)}
            y2={Math.sin(rad) * (r * 0.92)}
            stroke={t.outline}
            strokeWidth={deg % 90 === 0 ? 4 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {/* 10:00 (22.00) hour & minute hands */}
      <line x1={0} y1={0} x2={-r * 0.44} y2={-r * 0.26} stroke={t.outline} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.68} stroke={t.outline} strokeWidth={4.5} strokeLinecap="round" />
      <line
        x1={0}
        y1={0}
        x2={Math.cos((secAngle * Math.PI) / 180) * (r * 0.74)}
        y2={Math.sin((secAngle * Math.PI) / 180) * (r * 0.74)}
        stroke={t.sarungAccent}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <circle r={5} fill={t.outline} />
      <rect x={-52} y={r + 14} width={104} height={34} rx={10} fill={t.panel} stroke={t.outline} strokeWidth={3} />
      <text
        x={0}
        y={r + 38}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={24}
        fill={t.accent}
      >
        22.00
      </text>
    </g>
  );
};

/** Animated diagonal night rain streaks (purely frame-driven). */
export const RainStreaks: React.FC<{
  t: Theme;
  frame: number;
  x: number;
  y: number;
  w: number;
  h: number;
  count?: number;
  speed?: number;
  opacity?: number;
}> = ({ t, frame, x, y, w, h, count = 28, speed = 26, opacity = 0.52 }) => (
  <g opacity={opacity}>
    {Array.from({ length: count }, (_, i) => {
      const seedX = ((i * 197 + 43) % 1000) / 1000;
      const seedY = ((i * 353 + 71) % 1000) / 1000;
      const len = 34 + (i % 4) * 14;
      const rx = x + ((seedX * w - frame * speed * 0.25) % w + w) % w;
      const ry = y + ((seedY * h + frame * speed) % h + h) % h;
      return (
        <line
          key={i}
          x1={rx}
          y1={ry}
          x2={rx - len * 0.24}
          y2={ry + len}
          stroke={t.rainDrop}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/** Untextured 15 TAHUN time-leap card with spinning clock & moon-to-sun cycle (S04). */
export const TimeLeapCard15Y: React.FC<{ t: Theme; x: number; y: number; frame: number; popScale: number }> = ({
  t,
  x,
  y,
  frame,
  popScale,
}) => {
  if (popScale <= 0.01) return null;
  const spinHour = (frame * 14) % 360;
  const spinMin = (frame * 48) % 360;
  const cycle = Math.min(1, frame / 55);
  return (
    <g transform={`translate(${x} ${y}) scale(${popScale})`}>
      <rect x={-278} y={-96} width={556} height={192} rx={30} fill={t.panel} stroke={t.outline} strokeWidth={5} />
      <rect x={-264} y={-82} width={528} height={164} rx={22} fill="none" stroke={t.accent} strokeWidth={3} opacity={0.55} />
      {/* Mini spinning clock cleanly separated on left */}
      <g transform="translate(-192 0)">
        <circle r={42} fill={t.clockFace} stroke={t.outline} strokeWidth={4} />
        <line
          x1={0}
          y1={0}
          x2={Math.cos(((spinHour - 90) * Math.PI) / 180) * 19}
          y2={Math.sin(((spinHour - 90) * Math.PI) / 180) * 19}
          stroke={t.outline}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={0}
          x2={Math.cos(((spinMin - 90) * Math.PI) / 180) * 30}
          y2={Math.sin(((spinMin - 90) * Math.PI) / 180) * 30}
          stroke={t.sarungAccent}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <circle r={4} fill={t.outline} />
      </g>
      {/* Bold 15 TAHUN text with generous clearance from clock and sun badge */}
      <text
        x={24}
        y={-6}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={60}
        fill={t.accent}
      >
        15 TAHUN
      </text>
      <text
        x={24}
        y={44}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={800}
        fontSize={28}
        fill={t.text}
      >
        BERLALU
      </text>
      {/* Moon-to-sun indicator dot cleanly in top-right corner */}
      <circle cx={226} cy={-46} r={14} fill={mixHex(t.rainDrop, t.accent, cycle)} stroke={t.outline} strokeWidth={3} />
    </g>
  );
};
