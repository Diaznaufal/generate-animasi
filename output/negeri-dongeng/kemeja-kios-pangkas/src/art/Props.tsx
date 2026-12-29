import React from "react";
import { interpolate } from "remotion";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";
import { RIG } from "./Kit";

/** Layered sky gradient with drifting clouds and optional sun/moon glow. */
export const SkyBackdrop: React.FC<{
  t: Theme;
  frame: number;
  mode: "day" | "dusk" | "night" | "gold";
}> = ({ t, frame, mode }) => {
  const top =
    mode === "night"
      ? t.sky
      : mode === "dusk"
        ? mixHex(t.sky, t.panel, 0.42)
        : mode === "gold"
          ? mixHex(t.sky, t.accent, 0.24)
          : t.sky;
  const bot =
    mode === "night"
      ? t.horizon
      : mode === "dusk"
        ? mixHex(t.horizon, t.accent2, 0.35)
        : mode === "gold"
          ? t.horizon
          : t.horizon;
  const drift = (frame * 0.45) % 1400;
  const id = `sky-${mode}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect x={-500} y={-400} width={2080} height={2600} fill={`url(#${id})`} />
      {mode === "gold" ? (
        <g opacity={0.9}>
          <circle cx={230} cy={470} r={160} fill={t.accent} opacity={0.28} />
          <circle cx={230} cy={470} r={82} fill={t.text} opacity={0.7} />
        </g>
      ) : null}
      {mode === "night" ? (
        <g opacity={0.85}>
          <circle cx={840} cy={380} r={42} fill={t.textSoft} opacity={0.78} />
          {[
            [180, 320, 4],
            [420, 290, 3],
            [640, 360, 4],
            [920, 450, 3],
            [310, 430, 3],
          ].map(([sx, sy, sr], idx) => (
            <circle
              key={idx}
              cx={sx}
              cy={sy}
              r={sr}
              fill={t.text}
              opacity={0.35 + 0.45 * Math.abs(Math.sin(frame * 0.04 + idx * 1.7))}
            />
          ))}
        </g>
      ) : null}
      {mode !== "night" ? (
        <g opacity={mode === "gold" ? 0.48 : 0.42}>
          {[0, 1, 2].map((i) => {
            const cx = ((i * 460 + drift) % 1500) - 220;
            const cy = 320 + (i % 2) * 110;
            return (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                <ellipse rx={110} ry={34} fill={t.text} />
                <ellipse cx={-56} cy={12} rx={68} ry={24} fill={t.text} />
                <ellipse cx={60} cy={14} rx={72} ry={24} fill={t.text} />
              </g>
            );
          })}
        </g>
      ) : null}
    </g>
  );
};

/** Far alley rooftops and utility poles (depth plane k = 5.5). */
export const FarCityRoofs: React.FC<{ t: Theme; baseY?: number; night?: boolean }> = ({
  t,
  baseY = 920,
  night = false,
}) => {
  const sil = night ? mixHex(t.panel, t.sky, 0.35) : mixHex(t.roof, t.sky, 0.35);
  const roofCol = night ? mixHex(t.structure, t.panel, 0.5) : mixHex(t.structure, t.roof, 0.4);
  return (
    <g>
      {[-120, 120, 340, 560, 790, 1010].map((x, i) => {
        const h = 160 + (i % 3) * 48;
        const w = 215;
        return (
          <g key={i}>
            <rect x={x} y={baseY - h} width={w} height={h + 260} fill={sil} />
            <polygon
              points={`${x - 16},${baseY - h} ${x + w / 2},${baseY - h - 54} ${x + w + 16},${baseY - h}`}
              fill={roofCol}
            />
            {night ? (
              <rect
                x={x + 48}
                y={baseY - h + 46}
                width={34}
                height={40}
                rx={4}
                fill={t.accent}
                opacity={i % 2 === 0 ? 0.55 : 0.22}
              />
            ) : null}
          </g>
        );
      })}
      {/* Utility pole and sagging alley wires */}
      <line x1={160} y1={baseY - 340} x2={160} y2={baseY + 200} stroke={sil} strokeWidth={10} />
      <line x1={126} y1={baseY - 310} x2={194} y2={baseY - 310} stroke={sil} strokeWidth={7} />
      <path
        d={`M -160 ${baseY - 305} Q 20 ${baseY - 265} 160 ${baseY - 310} Q 540 ${baseY - 240} 1220 ${baseY - 295}`}
        fill="none"
        stroke={sil}
        strokeWidth={3.5}
        opacity={0.75}
      />
    </g>
  );
};

/** One crisp (or creased, or empty) wooden hanger + white dress shirt. */
export const HangingShirt: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  empty?: boolean;
  creased?: boolean;
  swayDeg?: number;
  glow?: boolean;
}> = ({ t, x, y, scale = 1, empty = false, creased = false, swayDeg = 0, glow = false }) => {
  const cloth = creased ? t.shirtCreased : t.shirtWhite;
  const stroke = t.strokeEnvironment;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${swayDeg})`}>
      {glow && !empty ? (
        <ellipse cx={0} cy={104} rx={78} ry={102} fill={t.accent} opacity={0.28} />
      ) : null}
      {/* Hook + wooden hanger */}
      <path
        d="M 0 0 C 0 -22 18 -24 18 -10 C 18 -2 4 4 0 12"
        fill="none"
        stroke={t.outline}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path
        d="M 0 12 L -56 42 L 56 42 Z"
        fill="none"
        stroke={t.kioskWoodDark}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      <path
        d="M 0 12 L -56 42 L 56 42 Z"
        fill="none"
        stroke={t.outline}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      {!empty ? (
        <g>
          {/* Sleeves */}
          <path
            d="M -46 38 L -76 116 L -48 126 L -34 74 Z"
            fill={cloth}
            stroke={t.outline}
            strokeWidth={stroke}
            strokeLinejoin="round"
          />
          <path
            d="M 46 38 L 76 116 L 48 126 L 34 74 Z"
            fill={cloth}
            stroke={t.outline}
            strokeWidth={stroke}
            strokeLinejoin="round"
          />
          {/* Shirt torso */}
          <path
            d="M -48 38 L -20 26 L 0 42 L 20 26 L 48 38 L 44 176 Q 0 186 -44 176 Z"
            fill={cloth}
            stroke={t.outline}
            strokeWidth={stroke}
            strokeLinejoin="round"
          />
          {/* Collar + placket + buttons */}
          <path
            d="M -20 26 L 0 48 L -14 58 Z M 20 26 L 0 48 L 14 58 Z"
            fill={t.text}
            stroke={t.outline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <line x1={0} y1={48} x2={0} y2={176} stroke={t.outline} strokeWidth={2.5} opacity={0.55} />
          {[76, 108, 140].map((by) => (
            <circle key={by} cx={0} cy={by} r={3.5} fill={t.outline} opacity={0.65} />
          ))}
          {creased ? (
            <path
              d="M -28 84 L -6 96 L -22 124 M 24 90 L 8 112 L 26 144 M -14 148 L 12 138"
              fill="none"
              stroke={t.outline}
              strokeWidth={3}
              opacity={0.55}
              strokeLinecap="round"
            />
          ) : null}
        </g>
      ) : null}
    </g>
  );
};

/** Corner rail with 3 hangers/shirts and a textured teal fabric curtain that slides open (open: 0..1). */
export const CurtainShirtRack: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  open: number;
  shirtsCount: 0 | 1 | 2 | 3;
  creasedIndex?: number;
  scale?: number;
  glow?: boolean;
}> = ({ t, x, y, frame, open, shirtsCount, creasedIndex = -1, scale = 1, glow = false }) => {
  const railW = 342;
  const curtainW = interpolate(open, [0, 1], [railW - 10, 44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const swayBase = Math.sin(frame * 0.055) * 2.0;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Dark nook behind curtain */}
      <rect
        x={0}
        y={10}
        width={railW}
        height={274}
        rx={12}
        fill={mixHex(t.kioskWoodDark, t.panel, 0.55)}
        stroke={t.outline}
        strokeWidth={4}
      />
      {/* 3 wooden hangers / shirts — all 3 fully visible when curtain opens */}
      {[0, 1, 2].map((i) => {
        const hx = 104 + i * 90;
        const empty = i >= shirtsCount;
        const sway = empty ? Math.sin(frame * 0.075 + i * 1.6) * 5.0 : swayBase * (i === 1 ? -0.8 : 1);
        return (
          <HangingShirt
            key={i}
            t={t}
            x={hx}
            y={30}
            scale={0.68}
            empty={empty}
            creased={i === creasedIndex}
            swayDeg={sway}
            glow={glow}
          />
        );
      })}
      {/* Sliding curtain on left side of rail with storybook fabric texture */}
      <g>
        <TexOver
          shape={
            <rect
              x={6}
              y={14}
              width={curtainW}
              height={266}
              rx={8}
              fill={t.curtainTeal}
              stroke={t.outline}
              strokeWidth={4}
            />
          }
          layers={["fabric", "slab"]}
        />
        {[0.28, 0.62].map((u, idx) => (
          <line
            key={idx}
            x1={6 + curtainW * u}
            y1={18}
            x2={6 + curtainW * u + Math.sin(frame * 0.05 + idx) * 2.5}
            y2={276}
            stroke={t.curtainFold}
            strokeWidth={4.5}
            opacity={0.65}
          />
        ))}
      </g>
      {/* Top wooden curtain rod + rings */}
      <rect
        x={-14}
        y={0}
        width={railW + 28}
        height={18}
        rx={9}
        fill={t.kioskWoodDark}
        stroke={t.outline}
        strokeWidth={4}
      />
      {[0.2, 0.5, 0.8].map((u, idx) => (
        <circle
          key={idx}
          cx={10 + curtainW * u}
          cy={9}
          r={7.5}
          fill={t.accent}
          stroke={t.outline}
          strokeWidth={3}
        />
      ))}
    </g>
  );
};

/** Round wall clock (shows 06.00 cleanly, or spins fast during time leap). */
export const WallClock: React.FC<{
  t: Theme;
  x: number;
  y: number;
  r?: number;
  hourAngle?: number;
  minAngle?: number;
  label?: string;
}> = ({ t, x, y, r = 56, hourAngle = 180, minAngle = 0, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={t.text} stroke={t.outline} strokeWidth={5} />
    <circle r={r - 8} fill="none" stroke={t.kioskWoodDark} strokeWidth={3} opacity={0.35} />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <line
        key={deg}
        x1={0}
        y1={-(r - 12)}
        x2={0}
        y2={-(r - (deg % 90 === 0 ? 22 : 17))}
        stroke={t.outline}
        strokeWidth={deg % 90 === 0 ? 4 : 2.5}
        transform={`rotate(${deg})`}
      />
    ))}
    <line
      x1={0}
      y1={6}
      x2={0}
      y2={-(r * 0.46)}
      stroke={t.outline}
      strokeWidth={6}
      strokeLinecap="round"
      transform={`rotate(${hourAngle})`}
    />
    <line
      x1={0}
      y1={6}
      x2={0}
      y2={-(r * 0.68)}
      stroke={t.rentNoticeStamp}
      strokeWidth={4}
      strokeLinecap="round"
      transform={`rotate(${minAngle})`}
    />
    <circle r={5.5} fill={t.outline} />
    {label ? (
      <g transform={`translate(0 ${r + 36})`}>
        <rect x={-58} y={-22} width={116} height={42} rx={14} fill={t.panel} stroke={t.outline} strokeWidth={4} />
        <text
          y={10}
          textAnchor="middle"
          fontFamily={t.fontDisplay}
          fontWeight={900}
          fontSize={30}
          fill={t.accent}
        >
          {label}
        </text>
      </g>
    ) : null}
  </g>
);

/** Classic household iron with animated steam puffs (steam=0 for cold iron in S03). */
export const SteamIron: React.FC<{
  t: Theme;
  x: number;
  y: number;
  frame: number;
  steam?: number;
  scale?: number;
}> = ({ t, x, y, frame, steam = 1, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {steam > 0.01 ? (
      <g opacity={steam}>
        {[0, 1, 2].map((i) => {
          const p = ((frame * 0.04 + i * 0.33) % 1);
          const sy = -18 - p * 82;
          const sx = 28 + i * 16 + Math.sin(frame * 0.1 + i * 2) * 10;
          return (
            <ellipse
              key={i}
              cx={sx}
              cy={sy}
              rx={12 + p * 18}
              ry={8 + p * 10}
              fill={t.text}
              opacity={(1 - p) * 0.65}
            />
          );
        })}
      </g>
    ) : null}
    {/* Cord tail */}
    <path
      d="M -52 -16 C -86 -16 -94 14 -68 24"
      fill="none"
      stroke={t.outline}
      strokeWidth={5}
      strokeLinecap="round"
    />
    {/* Handle */}
    <path
      d="M -36 -28 C -30 -54 18 -54 34 -26 L 18 -20 C 8 -38 -18 -38 -22 -24 Z"
      fill={t.panel}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Body */}
    <path
      d="M -54 0 L -46 -26 L 26 -26 Q 58 -24 68 0 Z"
      fill={t.ironBody}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Soleplate */}
    <path
      d="M -56 0 L 72 0 L 62 12 L -56 12 Z"
      fill={t.metalSteel}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </g>
);

/** Classic wooden-and-steel barber chair (facing right by default). */
export const BarberChair: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Pedestal base */}
    <ellipse cx={0} cy={0} rx={64} ry={14} fill={t.metalSteel} stroke={t.outline} strokeWidth={4} />
    <rect x={-16} y={-88} width={32} height={86} rx={6} fill={t.metalSteel} stroke={t.outline} strokeWidth={4} />
    {/* Footrest */}
    <path
      d="M 54 -96 L 84 -32 L 116 -32"
      fill="none"
      stroke={t.metalSteel}
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M 54 -96 L 84 -32 L 116 -32"
      fill="none"
      stroke={t.outline}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Seat + backrest */}
    <rect
      x={-68}
      y={-124}
      width={136}
      height={34}
      rx={12}
      fill={t.structure}
      stroke={t.outline}
      strokeWidth={4}
    />
    <rect
      x={-72}
      y={-258}
      width={34}
      height={144}
      rx={12}
      fill={t.structure}
      stroke={t.outline}
      strokeWidth={4}
    />
    {/* Headrest */}
    <rect
      x={-68}
      y={-304}
      width={28}
      height={42}
      rx={10}
      fill={t.kioskWoodDark}
      stroke={t.outline}
      strokeWidth={4}
    />
    {/* Armrest */}
    <rect
      x={-48}
      y={-172}
      width={104}
      height={18}
      rx={9}
      fill={t.kioskWood}
      stroke={t.outline}
      strokeWidth={4}
    />
  </g>
);

/** Barber scissors that open and snip smoothly. */
export const ScissorsProp: React.FC<{ t: Theme; open?: number; scale?: number }> = ({
  t,
  open = 0.25,
  scale = 1,
}) => {
  const ang = 8 + open * 26;
  return (
    <g transform={`scale(${scale})`}>
      <g transform={`rotate(${-ang})`}>
        <path d="M 0 0 L 44 -4 L 4 8 Z" fill={t.metalSteel} stroke={t.outline} strokeWidth={3} />
        <circle cx={-12} cy={-6} r={9} fill="none" stroke={t.outline} strokeWidth={4} />
      </g>
      <g transform={`rotate(${ang})`}>
        <path d="M 0 0 L 44 4 L 4 -8 Z" fill={t.metalSteel} stroke={t.outline} strokeWidth={3} />
        <circle cx={-12} cy={6} r={9} fill="none" stroke={t.outline} strokeWidth={4} />
      </g>
      <circle cx={4} cy={0} r={3.5} fill={t.outline} />
    </g>
  );
};

/** Pin overlay: Pak Karno's barber apron on Figure torso. */
export const BarberApronPin: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <path
      d={`M -44 ${RIG.torsoTop + 42} L 44 ${RIG.torsoTop + 42} L 54 ${RIG.hip + 14} L -54 ${RIG.hip + 14} Z`}
      fill={t.barberApron}
      stroke={t.outline}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <rect
      x={-26}
      y={RIG.hip - 56}
      width={52}
      height={34}
      rx={6}
      fill={mixHex(t.barberApron, t.panel, 0.25)}
      stroke={t.outline}
      strokeWidth={3}
    />
  </g>
);

/** Pin overlay: Graying hair cap aligned with Figure head center (headCx = look * 12). */
export const GrayHairPin: React.FC<{ t: Theme; look?: number; tilt?: number }> = ({ t, look = 0, tilt = 0 }) => (
  <g transform={`translate(${look * 12} ${RIG.head + 52}) rotate(${tilt}) translate(0 -52)`}>
    <path
      d={`M ${-RIG.headR + 3} -10 Q -48 -70 0 -62 Q 48 -70 ${RIG.headR - 3} -10 Q 38 -38 0 -42 Q -38 -38 ${-RIG.headR + 3} -10 Z`}
      fill={t.karnoHairGray}
      stroke={t.outline}
      strokeWidth={3}
    />
  </g>
);

/** Bold untextured time-leap card ("10 TAHUN") with spinning sun/moon dial and clock hands. */
export const TimeLeapCard10Y: React.FC<{ t: Theme; x: number; y: number; frame: number; pop: number }> = ({
  t,
  x,
  y,
  frame,
  pop,
}) => {
  if (pop <= 0.01) return null;
  const dialRot = frame * 11;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <rect
        x={-288}
        y={-118}
        width={576}
        height={236}
        rx={28}
        fill={t.panel}
        stroke={t.accent}
        strokeWidth={6}
      />
      {/* Left spinning sun/moon + clock dial */}
      <g transform="translate(-192 0)">
        <circle r={58} fill={mixHex(t.panel, t.sky, 0.45)} stroke={t.outline} strokeWidth={5} />
        <g transform={`rotate(${dialRot})`}>
          <circle cx={0} cy={-34} r={14} fill={t.accent} stroke={t.outline} strokeWidth={3} />
          <circle cx={0} cy={34} r={12} fill={t.textSoft} stroke={t.outline} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-38} stroke={t.text} strokeWidth={4.5} strokeLinecap="round" />
          <line
            x1={0}
            y1={0}
            x2={24}
            y2={0}
            stroke={t.accent2}
            strokeWidth={4}
            strokeLinecap="round"
            transform={`rotate(${dialRot * 3})`}
          />
        </g>
        <circle r={5.5} fill={t.text} />
      </g>
      {/* Right bold text — well clear of dial */}
      <text
        x={76}
        y={-2}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={72}
        fill={t.accent}
      >
        10 TAHUN
      </text>
      <text
        x={76}
        y={50}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={800}
        fontSize={30}
        fill={t.textSoft}
      >
        BERLALU
      </text>
    </g>
  );
};

/** Rent increase notice paper with red 2x stamp (untextured so text reads cleanly). */
export const RentNotice2x: React.FC<{ t: Theme; x: number; y: number; scale?: number; rotate?: number }> = ({
  t,
  x,
  y,
  scale = 1,
  rotate = -5,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
    <rect
      x={-84}
      y={-104}
      width={168}
      height={208}
      rx={10}
      fill={t.rentNoticePaper}
      stroke={t.outline}
      strokeWidth={4}
    />
    <text
      x={0}
      y={-58}
      textAnchor="middle"
      fontFamily={t.fontDisplay}
      fontWeight={900}
      fontSize={24}
      fill={t.panel}
    >
      SEWA KIOS
    </text>
    {[-30, -12, 6].map((ly) => (
      <line key={ly} x1={-56} y1={ly} x2={56} y2={ly} stroke={t.panel} strokeWidth={4} opacity={0.35} />
    ))}
    {/* Red 2x stamp */}
    <g transform="translate(0 54) rotate(-8)">
      <rect
        x={-54}
        y={-32}
        width={108}
        height={64}
        rx={10}
        fill="none"
        stroke={t.rentNoticeStamp}
        strokeWidth={5}
      />
      <text
        y={16}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={44}
        fill={t.rentNoticeStamp}
      >
        2x
      </text>
    </g>
  </g>
);

/** Open cardboard box on the counter for packing barber tools. */
export const CardboardBox: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  filled?: number;
}> = ({ t, x, y, scale = 1, filled = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Back flap */}
    <polygon
      points="-94,-78 -116,-116 96,-116 94,-78"
      fill={mixHex(t.cardboard, t.kioskWoodDark, 0.25)}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Tools resting inside once packed */}
    {filled > 0.35 ? (
      <g transform={`translate(-18 ${-92 + (1 - Math.min(1, filled)) * -30}) rotate(-18)`}>
        <ScissorsProp t={t} open={0.08} scale={1.1} />
      </g>
    ) : null}
    {filled > 0.2 ? (
      <rect
        x={18}
        y={-110}
        width={18}
        height={48}
        rx={4}
        fill={t.panel}
        stroke={t.outline}
        strokeWidth={3.5}
        transform="rotate(14 27 -86)"
      />
    ) : null}
    {/* Main box front */}
    <rect
      x={-94}
      y={-78}
      width={188}
      height={112}
      rx={6}
      fill={t.cardboard}
      stroke={t.outline}
      strokeWidth={4}
    />
    {/* Front side flaps */}
    <polygon
      points="-94,-78 -134,-50 -116,-14 -94,-42"
      fill={mixHex(t.cardboard, t.textSoft, 0.16)}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <polygon
      points="94,-78 134,-50 116,-14 94,-42"
      fill={mixHex(t.cardboard, t.textSoft, 0.16)}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Packing tape strip */}
    <rect x={-36} y={-44} width={72} height={18} rx={3} fill={t.envelopeCream} opacity={0.7} />
  </g>
);

/** Cream rent-payment envelope placed on the counter in S05. */
export const RentEnvelope: React.FC<{ t: Theme; x: number; y: number; scale?: number; rotate?: number }> = ({
  t,
  x,
  y,
  scale = 1,
  rotate = -4,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
    <rect
      x={-68}
      y={-40}
      width={136}
      height={80}
      rx={8}
      fill={t.envelopeCream}
      stroke={t.outline}
      strokeWidth={4}
    />
    <path
      d="M -66 -38 L 0 8 L 66 -38"
      fill="none"
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx={0} cy={8} r={11} fill={t.accent} stroke={t.outline} strokeWidth={3} />
  </g>
);
