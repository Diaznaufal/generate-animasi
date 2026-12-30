import React from "react";
import { interpolate } from "remotion";
import { type Theme, mixHex } from "../theme";

/** Village sky supporting night, dawn, dusk, and golden morning moods with drifting clouds. */
export const VillageSky: React.FC<{
  t: Theme;
  frame: number;
  mode?: "night" | "dawn" | "dusk" | "gold";
  celestialX?: number;
  celestialY?: number;
}> = ({ t, frame, mode = "night", celestialX = 240, celestialY = 390 }) => {
  const drift = (frame * 0.22) % 240;
  const topColor =
    mode === "gold"
      ? mixHex(t.sky, t.accent, 0.22)
      : mode === "dawn"
        ? mixHex(t.panel, t.sky, 0.45)
        : mode === "dusk"
          ? mixHex(t.panel, t.sky, 0.35)
          : mixHex(t.panel, t.sky, 0.22);
  const botColor =
    mode === "gold"
      ? t.horizon
      : mode === "dawn"
        ? mixHex(t.horizon, t.rainDrop, 0.45)
        : mode === "dusk"
          ? mixHex(t.panel, t.horizon, 0.32)
          : mixHex(t.panel, t.rainDrop, 0.24);

  const gradId = `vsky-${mode}`;
  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={botColor} />
        </linearGradient>
      </defs>
      <rect x={-320} y={-220} width={1720} height={2320} fill={`url(#${gradId})`} />

      {mode === "night" && (
        <g opacity={0.55}>
          {[
            [140, 290, 3],
            [360, 250, 2.5],
            [640, 310, 3],
            [860, 260, 2.5],
            [980, 370, 2],
            [490, 380, 2],
          ].map(([sx, sy, r], idx) => (
            <circle key={idx} cx={sx} cy={sy} r={r} fill={t.text} opacity={0.5 + 0.35 * Math.sin(frame * 0.08 + idx)} />
          ))}
          <circle cx={celestialX} cy={celestialY} r={44} fill={t.lampGlow} opacity={0.22} />
          <path
            d={`M${celestialX + 10} ${celestialY - 26} A28 28 0 1 0 ${celestialX + 10} ${celestialY + 26} A20 20 0 1 1 ${celestialX + 10} ${celestialY - 26} Z`}
            fill={t.lampGlow}
            opacity={0.85}
          />
        </g>
      )}

      {mode === "gold" && (
        <g>
          <circle cx={celestialX} cy={celestialY} r={140} fill={t.accent} opacity={0.24} />
          <circle cx={celestialX} cy={celestialY} r={74} fill={t.lampGlow} opacity={0.78} />
        </g>
      )}

      <g opacity={mode === "night" ? 0.18 : 0.35}>
        <ellipse cx={160 + drift} cy={430} rx={170} ry={34} fill={t.text} />
        <ellipse cx={740 - drift * 0.6} cy={490} rx={210} ry={40} fill={t.text} />
      </g>
    </g>
  );
};

/** Distant hillside village roofs and trees along the horizon. */
export const FarVillageHills: React.FC<{ t: Theme; y?: number; night?: boolean }> = ({ t, y = 780, night = false }) => {
  const hillBack = night ? mixHex(t.panel, t.foliageGreen, 0.34) : mixHex(t.foliageGreen, t.sky, 0.38);
  const hillFront = night ? mixHex(t.panel, t.foliageGreen, 0.48) : mixHex(t.foliageGreen, t.horizon, 0.2);
  const roofCol = night ? mixHex(t.panel, t.roof, 0.55) : t.roof;
  return (
    <g>
      <path d={`M-280 ${y + 340} Q120 ${y - 190} 540 ${y - 50} T1380 ${y - 90} L1380 ${y + 520} L-280 ${y + 520} Z`} fill={hillBack} />
      <path d={`M-280 ${y + 390} Q260 ${y - 70} 720 ${y + 10} T1380 ${y + 20} L1380 ${y + 560} L-280 ${y + 560} Z`} fill={hillFront} />
      {[80, 290, 790, 980].map((rx, i) => (
        <g key={i} transform={`translate(${rx}, ${y + (i % 2) * 18})`} opacity={0.85}>
          <polygon points="0,34 62,-10 124,34" fill={roofCol} stroke={t.outline} strokeWidth={3} strokeLinejoin="round" />
          <rect x={14} y={34} width={96} height={62} fill={mixHex(t.villageWall, t.panel, night ? 0.55 : 0.12)} stroke={t.outline} strokeWidth={3} />
          <rect x={48} y={50} width={22} height={24} rx={3} fill={night ? t.panel : t.lampGlow} opacity={night ? 0.7 : 0.55} />
        </g>
      ))}
    </g>
  );
};

/** Warm hanging porch lamp with metal cone shade. */
export const PorchBulb: React.FC<{
  t: Theme;
  x: number;
  y: number;
  cordLen?: number;
  glow?: number;
}> = ({ t, x, y, cordLen = 68, glow = 1 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <line x1={0} y1={-cordLen} x2={0} y2={0} stroke={t.outline} strokeWidth={5} />
    {glow > 0 && (
      <>
        <circle cx={0} cy={22} r={86} fill={t.lampGlow} opacity={0.22 * glow} />
        <circle cx={0} cy={22} r={44} fill={t.lampGlow} opacity={0.38 * glow} />
      </>
    )}
    <path d="M-28 6 Q0 -12 28 6 L20 14 L-20 14 Z" fill={t.panel} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={0} cy={20} r={11} fill={glow > 0 ? t.lampGlow : t.textSoft} stroke={t.outline} strokeWidth={3.5} />
  </g>
);

/** Heavy iron padlock hanging on a closed neighbor gate. */
export const PadlockIron: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M-14 0 L-14 -16 A14 14 0 0 1 14 -16 L14 0" fill="none" stroke={t.padlockIron} strokeWidth={8} strokeLinecap="round" />
    <path d="M-14 0 L-14 -16 A14 14 0 0 1 14 -16 L14 0" fill="none" stroke={t.outline} strokeWidth={3} strokeLinecap="round" />
    <rect x={-22} y={-2} width={44} height={40} rx={7} fill={t.padlockIron} stroke={t.outline} strokeWidth={4} />
    <circle cx={0} cy={14} r={5} fill={t.outline} />
    <path d="M-2 17 L2 17 L4 28 L-4 28 Z" fill={t.outline} />
  </g>
);

/** Iconic brass gate bell hanging on a bracket with long hemp rope dangling outside the gate. */
export const BrassGateBell: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  swing?: number;
  rusted?: boolean;
  ringing?: number;
  ropeLen?: number;
}> = ({ t, x, y, scale = 1, swing = 0, rusted = false, ringing = 0, ropeLen = 170 }) => {
  const bellFill = rusted ? t.brassRust : t.brassBell;
  const shineFill = rusted ? mixHex(t.brassRust, t.textSoft, 0.25) : t.brassShine;
  const ropeEndX = Math.sin((swing * Math.PI) / 180) * 28;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Iron bracket mounted to wooden gate post */}
      <path d="M-44 -14 L10 -14 L10 0" fill="none" stroke={t.outline} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(10, 0) rotate(${swing})`}>
        {/* Hanging bell body */}
        <path
          d="M-6 0 L6 0 C18 8 24 28 30 48 L-30 48 C-24 28 -18 8 -6 0 Z"
          fill={bellFill}
          stroke={t.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <ellipse cx={0} cy={48} rx={31} ry={8} fill={mixHex(bellFill, t.woodDark, 0.25)} stroke={t.outline} strokeWidth={4} />
        {/* Brass highlight stripe */}
        <path d="M-10 10 C-14 20 -16 32 -18 42" fill="none" stroke={shineFill} strokeWidth={5} strokeLinecap="round" opacity={rusted ? 0.4 : 0.9} />
        {/* Clapper */}
        <circle cx={0} cy={54} r={7} fill={rusted ? t.woodDark : t.brassShine} stroke={t.outline} strokeWidth={3.5} />
        {/* Long hemp rope extending down outside the gate */}
        <path
          d={`M0 60 Q${ropeEndX * 0.5} ${60 + ropeLen * 0.5} ${ropeEndX} ${60 + ropeLen}`}
          fill="none"
          stroke={t.outline}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d={`M0 60 Q${ropeEndX * 0.5} ${60 + ropeLen * 0.5} ${ropeEndX} ${60 + ropeLen}`}
          fill="none"
          stroke={rusted ? mixHex(t.hempRope, t.woodDark, 0.35) : t.hempRope}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Wooden handle knot at end of rope */}
        <circle cx={ropeEndX} cy={60 + ropeLen} r={10} fill={t.woodWarm} stroke={t.outline} strokeWidth={3.5} />
      </g>

      {/* Sound ripple arcs when ringing */}
      {ringing > 0.05 && (
        <g transform="translate(10, 34)" opacity={ringing}>
          <path d="M40 -14 Q56 0 40 16" fill="none" stroke={t.lampGlow} strokeWidth={5} strokeLinecap="round" />
          <path d="M56 -24 Q78 0 56 26" fill="none" stroke={t.accent} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          <path d="M-40 -14 Q-56 0 -40 16" fill="none" stroke={t.lampGlow} strokeWidth={5} strokeLinecap="round" />
          <path d="M-56 -24 Q-78 0 -56 26" fill="none" stroke={t.accent} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

/** Crisp wall clock showing 02.00 for the 2 AM rain routine. */
export const WallClock0200: React.FC<{ t: Theme; x: number; y: number; frame: number; scale?: number }> = ({
  t,
  x,
  y,
  frame,
  scale = 1,
}) => {
  const secAngle = (frame * 6) % 360;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx={0} cy={0} r={54} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />
      <circle cx={0} cy={0} r={44} fill={t.text} stroke={t.outline} strokeWidth={3} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * 33}
            y1={Math.sin(rad) * 33}
            x2={Math.cos(rad) * 39}
            y2={Math.sin(rad) * 39}
            stroke={t.panel}
            strokeWidth={deg % 90 === 0 ? 4 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {/* Minute hand at 12 (00) */}
      <line x1={0} y1={0} x2={0} y2={-30} stroke={t.panel} strokeWidth={4.5} strokeLinecap="round" />
      {/* Hour hand at 2 (60 deg) */}
      <line x1={0} y1={0} x2={20} y2={-11} stroke={t.panel} strokeWidth={5.5} strokeLinecap="round" />
      {/* Subtle ticking second hand */}
      <line
        x1={0}
        y1={0}
        x2={Math.sin((secAngle * Math.PI) / 180) * 30}
        y2={-Math.cos((secAngle * Math.PI) / 180) * 30}
        stroke={t.accent2}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={4.5} fill={t.accent} stroke={t.outline} strokeWidth={2} />
      {/* World digital badge 02.00 cleanly below */}
      <rect x={-44} y={62} width={88} height={34} rx={10} fill={t.panel} stroke={t.outline} strokeWidth={3} />
      <text
        x={0}
        y={86}
        textAnchor="middle"
        fill={t.accent}
        fontFamily={t.fontDisplay}
        fontWeight={800}
        fontSize={24}
      >
        02.00
      </text>
    </g>
  );
};

/** Midwife brown leather medical bag — supports standard, torn (S03), and gleaming new (S05). */
export const LeatherMedicalBag: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  torn?: boolean;
  isNew?: boolean;
}> = ({ t, x, y, scale = 1, torn = false, isNew = false }) => {
  const bodyFill = isNew ? t.leatherNew : t.leatherBag;
  const flapFill = mixHex(bodyFill, t.woodDark, 0.22);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Handle */}
      <path d="M-24 -30 C-24 -52 24 -52 24 -30" fill="none" stroke={t.outline} strokeWidth={11} strokeLinecap="round" />
      <path d="M-24 -30 C-24 -52 24 -52 24 -30" fill="none" stroke={bodyFill} strokeWidth={6} strokeLinecap="round" />
      {/* Main body */}
      <rect x={-58} y={-30} width={116} height={74} rx={12} fill={bodyFill} stroke={t.outline} strokeWidth={4.5} />
      {/* Flap */}
      <path d="M-58 -18 Q0 4 58 -18 L58 -30 L-58 -30 Z" fill={flapFill} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
      {/* Brass clasp */}
      <rect x={-11} y={-10} width={22} height={18} rx={4} fill={isNew ? t.brassShine : t.brassBell} stroke={t.outline} strokeWidth={3} />
      {/* Small white medical badge */}
      <circle cx={0} cy={22} r={14} fill={t.cottonWhite} stroke={t.outline} strokeWidth={3} />
      <rect x={-3} y={14} width={6} height={16} rx={1.5} fill={t.accent2} />
      <rect x={-8} y={19} width={16} height={6} rx={1.5} fill={t.accent2} />
      {/* Torn seam corner in S03 */}
      {torn && (
        <g>
          <path d="M36 22 L48 30 L42 38 L55 43" fill="none" stroke={t.outline} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 24 L52 32 L45 40" fill="none" stroke={t.hempRope} strokeWidth={2.5} strokeDasharray="4 4" />
        </g>
      )}
      {/* Fresh shine marks in S05 */}
      {isNew && (
        <g stroke={t.lampGlow} strokeWidth={3.5} strokeLinecap="round">
          <line x1={-44} y1={-42} x2={-36} y2={-34} />
          <line x1={46} y1={-44} x2={38} y2={-36} />
        </g>
      )}
    </g>
  );
};

/** Woven village basket holding 3 brown eggs and bundled cassava roots. */
export const EggsCassavaBasket: React.FC<{ t: Theme; x: number; y: number; scale?: number; showBadge?: boolean }> = ({
  t,
  x,
  y,
  scale = 1,
  showBadge = true,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Cassava roots sticking out on right */}
    <ellipse cx={30} cy={-16} rx={28} ry={11} transform="rotate(-18 30 -16)" fill={t.cassavaBrown} stroke={t.outline} strokeWidth={3.5} />
    <ellipse cx={22} cy={-6} rx={26} ry={10} transform="rotate(-6 22 -6)" fill={mixHex(t.cassavaBrown, t.woodWarm, 0.25)} stroke={t.outline} strokeWidth={3.5} />
    {/* Three eggs nestled on left */}
    <ellipse cx={-26} cy={-12} rx={12} ry={15} fill={t.eggShell} stroke={t.outline} strokeWidth={3.5} />
    <ellipse cx={-6} cy={-16} rx={12} ry={15} fill={mixHex(t.eggShell, t.text, 0.16)} stroke={t.outline} strokeWidth={3.5} />
    <ellipse cx={10} cy={-10} rx={12} ry={15} fill={t.eggShell} stroke={t.outline} strokeWidth={3.5} />
    {/* Woven basket body */}
    <path d="M-54 -4 L54 -4 L42 36 Q0 44 -42 36 Z" fill={t.basketWeave} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
    <line x1={-49} y1={10} x2={49} y2={10} stroke={t.woodDark} strokeWidth={3} opacity={0.6} />
    <line x1={-45} y1={24} x2={45} y2={24} stroke={t.woodDark} strokeWidth={3} opacity={0.6} />
    {showBadge && (
      <g transform="translate(-52, -38)">
        <circle cx={0} cy={0} r={20} fill={t.panel} stroke={t.accent} strokeWidth={3} />
        <text x={0} y={8} textAnchor="middle" fill={t.accent} fontFamily={t.fontDisplay} fontWeight={800} fontSize={24}>
          3
        </text>
      </g>
    )}
  </g>
);

/** Medicine bottles and white cotton rolls on Bidan Sri's wooden desk. */
export const MedicineBottlesShelf: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({ t, x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Bottle 1 */}
    <rect x={-48} y={-28} width={28} height={48} rx={6} fill={t.medicineBottle} stroke={t.outline} strokeWidth={3.5} />
    <rect x={-42} y={-38} width={16} height={10} rx={3} fill={t.cottonWhite} stroke={t.outline} strokeWidth={3} />
    <rect x={-44} y={-12} width={20} height={16} rx={2} fill={t.cottonWhite} />
    {/* Bottle 2 */}
    <rect x={-10} y={-20} width={24} height={40} rx={5} fill={mixHex(t.medicineBottle, t.accent, 0.35)} stroke={t.outline} strokeWidth={3.5} />
    <rect x={-5} y={-29} width={14} height={9} rx={2} fill={t.panel} stroke={t.outline} strokeWidth={3} />
    {/* Cotton roll & gauze box */}
    <rect x={24} y={-16} width={44} height={36} rx={7} fill={t.cottonWhite} stroke={t.outline} strokeWidth={3.5} />
    <rect x={42} y={-6} width={8} height={16} rx={1.5} fill={t.accent2} />
    <rect x={38} y={-2} width={16} height={8} rx={1.5} fill={t.accent2} />
  </g>
);

/** Large untextured 20 TAHUN time-leap card with spinning clock hands & sun-moon sweep. */
export const TimeLeapCard20Y: React.FC<{ t: Theme; x: number; y: number; frame: number; progress: number }> = ({
  t,
  x,
  y,
  frame,
  progress,
}) => {
  const spin = frame * 18;
  const s = interpolate(progress, [0, 1], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={progress}>
      <rect x={-235} y={-92} width={470} height={184} rx={28} fill={t.panel} stroke={t.accent} strokeWidth={5} />
      {/* Mini spinning clock on left */}
      <g transform="translate(-145, 0)">
        <circle cx={0} cy={0} r={44} fill={mixHex(t.panel, t.sky, 0.25)} stroke={t.accent} strokeWidth={4} />
        <line
          x1={0}
          y1={0}
          x2={Math.sin((spin * Math.PI) / 180) * 28}
          y2={-Math.cos((spin * Math.PI) / 180) * 28}
          stroke={t.text}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={0}
          x2={Math.sin(((spin * 0.25) * Math.PI) / 180) * 18}
          y2={-Math.cos(((spin * 0.25) * Math.PI) / 180) * 18}
          stroke={t.accent}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <circle cx={0} cy={0} r={4} fill={t.accent} />
      </g>
      {/* 20 TAHUN crisp display text */}
      <text
        x={48}
        y={-4}
        textAnchor="middle"
        fill={t.accent}
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={64}
      >
        20 TAHUN
      </text>
      <text
        x={48}
        y={42}
        textAnchor="middle"
        fill={t.textSoft}
        fontFamily={t.fontDisplay}
        fontWeight={700}
        fontSize={26}
        letterSpacing={3}
      >
        BERLALU
      </text>
    </g>
  );
};

/** Slanted rain streaks driven purely by frame number. */
export const RainStreaks: React.FC<{
  t: Theme;
  frame: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  count?: number;
  opacity?: number;
}> = ({ t, frame, x = -80, y = 180, width = 1240, height = 1350, count = 28, opacity = 0.45 }) => (
  <g opacity={opacity} stroke={t.rainDrop} strokeWidth={3} strokeLinecap="round">
    {Array.from({ length: count }).map((_, i) => {
      const seed = (i * 197 + 43) % 1000;
      const baseX = x + ((seed * 1.24) % width);
      const speed = 22 + (i % 4) * 5;
      const dy = ((frame * speed + seed * 3) % height);
      const rx = baseX - dy * 0.16;
      const ry = y + dy;
      const len = 34 + (i % 3) * 14;
      return <line key={i} x1={rx} y1={ry} x2={rx - len * 0.18} y2={ry + len} />;
    })}
  </g>
);
