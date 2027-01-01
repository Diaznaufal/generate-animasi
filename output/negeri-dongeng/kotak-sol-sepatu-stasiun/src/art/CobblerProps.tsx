import React from "react";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Pak Maman's wooden cobbler toolbox: open (showing spool, hammer, curved needle) or closed/tied. */
export const CobblerBox: React.FC<{
  x: number;
  y: number;
  t: Theme;
  open?: boolean;
  tied?: boolean;
  scale?: number;
}> = ({ x, y, t, open = true, tied = false, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Subtle ground shadow */}
    <ellipse cx={0} cy={46} rx={78} ry={14} fill={t.panel} opacity={0.28} />
    {/* Open lid tilted back */}
    {open ? (
      <TexOver
        layers={["wood", "slab"]}
        shape={
          <path
            d="M -68 -24 L -58 -68 L 58 -68 L 68 -24 Z"
            fill={mixHex(t.woodBox, t.woodDark, 0.22)}
            stroke={t.outline}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        }
      />
    ) : null}
    {/* Main wooden box body */}
    <TexOver
      layers={["wood", "slab"]}
      shape={
        <rect
          x={-68}
          y={-24}
          width={136}
          height={68}
          rx={6}
          fill={t.woodBox}
          stroke={t.outline}
          strokeWidth={4}
        />
      }
    />
    {/* Closed lid + latch + twine when packed */}
    {!open ? (
      <>
        <TexOver
          layers={["wood"]}
          shape={
            <rect
              x={-72}
              y={-36}
              width={144}
              height={18}
              rx={5}
              fill={mixHex(t.woodBox, t.woodDark, 0.16)}
              stroke={t.outline}
              strokeWidth={4}
            />
          }
        />
        <rect x={-12} y={-24} width={24} height={16} rx={3} fill={t.tinLid} stroke={t.outline} strokeWidth={3} />
        {tied ? (
          <g stroke={t.nylonThread} strokeWidth={5} fill="none" strokeLinecap="round">
            <line x1={-34} y1={-36} x2={-34} y2={44} />
            <line x1={34} y1={-36} x2={34} y2={44} />
            <path d="M -34 -36 Q 0 -58 34 -36" />
          </g>
        ) : null}
      </>
    ) : (
      /* Tools peeking out of the open box */
      <g>
        {/* Spool of nylon thread */}
        <rect x={-46} y={-44} width={22} height={24} rx={4} fill={t.nylonThread} stroke={t.outline} strokeWidth={3} />
        <rect x={-50} y={-48} width={30} height={6} rx={2} fill={t.woodDark} stroke={t.outline} strokeWidth={2.5} />
        {/* Small cobbler hammer handle */}
        <path d="M -8 -20 L 10 -56" stroke={t.woodDark} strokeWidth={8} strokeLinecap="round" />
        <rect x={2} y={-62} width={24} height={12} rx={3} fill={t.needleMetal} stroke={t.outline} strokeWidth={3} />
        {/* Curved needle gleaming */}
        <path d="M 38 -24 Q 54 -44 42 -54" fill="none" stroke={t.needleMetal} strokeWidth={4} strokeLinecap="round" />
      </g>
    )}
    {/* Side handle */}
    <path d="M -22 -24 Q 0 -40 22 -24" fill="none" stroke={t.outline} strokeWidth={4} opacity={open ? 0 : 1} />
  </g>
);

/** Pak Maman's single small tin can holding spare shoelaces and quick glue. */
export const SpareTinCan: React.FC<{
  x: number;
  y: number;
  t: Theme;
  glow?: number;
  scale?: number;
}> = ({ x, y, t, glow = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {glow > 0.02 ? (
      <circle cx={0} cy={0} r={48} fill={t.lampGlow} opacity={glow * 0.35} />
    ) : null}
    <ellipse cx={0} cy={28} rx={28} ry={8} fill={t.panel} opacity={0.25} />
    {/* Can body */}
    <rect x={-24} y={-20} width={48} height={46} rx={7} fill={t.tinCan} stroke={t.outline} strokeWidth={3.5} />
    {/* Rim & label stripe */}
    <rect x={-26} y={-24} width={52} height={9} rx={4} fill={t.tinLid} stroke={t.outline} strokeWidth={3} />
    <rect x={-22} y={-4} width={44} height={16} fill={t.priceBoard} opacity={0.92} />
    {/* Spare shoelace loop peeking out */}
    <path d="M -12 -22 Q -18 -46 -2 -44 Q 10 -42 6 -22" fill="none" stroke={t.nylonThread} strokeWidth={4.5} strokeLinecap="round" />
    {/* Small glue tube peeking out */}
    <rect x={6} y={-42} width={11} height={20} rx={3} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
    {/* Clean number badge "1" */}
    <text x={0} y={8} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={14} fill={t.panel}>
      1
    </text>
  </g>
);

/** Wooden price board for Stall #1 (neutral, everyday look). */
export const PriceBoard: React.FC<{
  x: number;
  y: number;
  t: Theme;
  scale?: number;
}> = ({ x, y, t, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Wooden legs */}
    <line x1={-40} y1={42} x2={-48} y2={92} stroke={t.woodDark} strokeWidth={8} strokeLinecap="round" />
    <line x1={40} y1={42} x2={48} y2={92} stroke={t.woodDark} strokeWidth={8} strokeLinecap="round" />
    {/* Board frame */}
    <TexOver
      layers={["wood"]}
      shape={<rect x={-56} y={-44} width={112} height={90} rx={8} fill={t.woodBox} stroke={t.outline} strokeWidth={4} />}
    />
    {/* Crisp untextured inner price card */}
    <rect x={-48} y={-36} width={96} height={74} rx={5} fill={t.priceBoard} stroke={t.outline} strokeWidth={2.5} />
    <text x={0} y={-14} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={20} fill={t.panel}>
      TARIF
    </text>
    <line x1={-34} y1={-4} x2={34} y2={-4} stroke={t.outline} strokeWidth={2.5} opacity={0.45} />
    <line x1={-34} y1={10} x2={26} y2={10} stroke={t.outline} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
    <line x1={-34} y1={24} x2={20} y2={24} stroke={t.outline} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
  </g>
);

/** Dress shoe with flapping sole (tearProgress: 1 = torn open, 0 = neatly stitched). */
export const TornShoe: React.FC<{
  x: number;
  y: number;
  t: Theme;
  tearProgress?: number;
  stitchProgress?: number;
  scale?: number;
}> = ({ x, y, t, tearProgress = 1, stitchProgress = 0, scale = 1 }) => {
  const gap = tearProgress * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Upper leather shoe */}
      <path
        d="M -46 6 C -46 -20 -22 -28 -6 -24 L 8 -10 C 24 -8 46 -4 52 8 L 52 14 L -46 14 Z"
        fill={t.leatherShoe}
        stroke={t.outline}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Detached / reattached sole */}
      <path
        d={`M -48 14 L 12 14 L 54 ${14 + gap} L 52 ${23 + gap} L 10 23 L -48 23 Z`}
        fill={t.soleRubber}
        stroke={t.outline}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {/* Visible bright nylon stitches as stitchProgress grows */}
      {stitchProgress > 0.05 ? (
        <g stroke={t.nylonThread} strokeWidth={3.5} strokeLinecap="round" opacity={stitchProgress}>
          <line x1={12} y1={11} x2={12} y2={22} />
          <line x1={22} y1={11} x2={22} y2={22} />
          <line x1={32} y1={11} x2={32} y2={22} />
          <line x1={42} y1={11} x2={42} y2={22} />
        </g>
      ) : null}
    </g>
  );
};

/** Shallow wooden coin box with just a few thin coins. */
export const CoinBox: React.FC<{
  x: number;
  y: number;
  t: Theme;
  scale?: number;
}> = ({ x, y, t, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={22} rx={36} ry={8} fill={t.panel} opacity={0.25} />
    <TexOver
      layers={["wood"]}
      shape={<rect x={-34} y={-14} width={68} height={34} rx={5} fill={t.coinBox} stroke={t.outline} strokeWidth={3.5} />}
    />
    <rect x={-28} y={-10} width={56} height={14} rx={3} fill={mixHex(t.woodDark, t.panel, 0.45)} />
    {/* Only 3 thin coins */}
    <ellipse cx={-12} cy={-2} rx={7} ry={3.2} fill={t.tinLid} stroke={t.outline} strokeWidth={2} />
    <ellipse cx={2} cy={-1} rx={7} ry={3.2} fill={t.accent} stroke={t.outline} strokeWidth={2} />
    <ellipse cx={14} cy={-3} rx={6} ry={2.8} fill={t.tinLid} stroke={t.outline} strokeWidth={2} />
  </g>
);

/** Clean station wall clock displaying 06.00 (untextured numerals). */
export const StationClock: React.FC<{
  x: number;
  y: number;
  t: Theme;
  secondAngle?: number;
  scale?: number;
}> = ({ x, y, t, secondAngle = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle cx={0} cy={0} r={54} fill={t.panel} stroke={t.outline} strokeWidth={4} />
    <circle cx={0} cy={0} r={45} fill={t.clockFace} stroke={t.outline} strokeWidth={3} />
    {/* Hour ticks */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <line
        key={deg}
        x1={Math.sin((deg * Math.PI) / 180) * 34}
        y1={-Math.cos((deg * Math.PI) / 180) * 34}
        x2={Math.sin((deg * Math.PI) / 180) * 40}
        y2={-Math.cos((deg * Math.PI) / 180) * 40}
        stroke={t.panel}
        strokeWidth={deg % 90 === 0 ? 3.5 : 2}
        strokeLinecap="round"
      />
    ))}
    {/* Hands at 06:00 */}
    <line x1={0} y1={0} x2={0} y2={24} stroke={t.panel} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-32} stroke={t.panel} strokeWidth={3.5} strokeLinecap="round" />
    <line
      x1={0}
      y1={0}
      x2={Math.sin((secondAngle * Math.PI) / 180) * 34}
      y2={-Math.cos((secondAngle * Math.PI) / 180) * 34}
      stroke={t.accent2}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <circle cx={0} cy={0} r={4} fill={t.panel} />
    {/* Digital crisp badge below */}
    <rect x={-44} y={58} width={88} height={30} rx={8} fill={t.panel} stroke={t.outline} strokeWidth={3} />
    <text x={0} y={79} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={20} fill={t.accent}>
      06.00
    </text>
  </g>
);

/** One snapped cobbler needle resting cleanly on top of the box in S03. */
export const BrokenNeedle: React.FC<{
  x: number;
  y: number;
  t: Theme;
  scale?: number;
}> = ({ x, y, t, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Left snapped half with handle */}
    <rect x={-44} y={-5} width={22} height={10} rx={4} fill={t.woodDark} stroke={t.outline} strokeWidth={2.5} />
    <path d="M -22 0 L 2 -2" stroke={t.needleMetal} strokeWidth={4.5} strokeLinecap="round" />
    {/* Right broken curved tip slightly offset */}
    <path d="M 12 -4 Q 28 -12 34 -24" fill="none" stroke={t.needleMetal} strokeWidth={4.5} strokeLinecap="round" />
    {/* Tiny glint on snap point */}
    <circle cx={7} cy={-3} r={3.5} fill={t.lampGlow} />
  </g>
);

/** Open cloth umbrella carried by the returning former job applicant in S05. */
export const Umbrella: React.FC<{
  x: number;
  y: number;
  t: Theme;
  openProgress?: number;
  scale?: number;
}> = ({ x, y, t, openProgress = 1, scale = 1 }) => {
  const spread = 40 + openProgress * 125;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Pole & J-handle */}
      <line x1={0} y1={-48} x2={0} y2={132} stroke={t.outline} strokeWidth={6} strokeLinecap="round" />
      <path d="M 0 132 C 0 152 -24 152 -24 136" fill="none" stroke={t.woodDark} strokeWidth={7} strokeLinecap="round" />
      {/* Canopy */}
      <TexOver
        layers={["fabric", "slab"]}
        shape={
          <path
            d={`M ${-spread} 12 C ${-spread * 0.72} -64 ${spread * 0.72} -64 ${spread} 12 Q ${spread * 0.5} -4 0 10 Q ${-spread * 0.5} -4 ${-spread} 12 Z`}
            fill={t.umbrellaCloth}
            stroke={t.outline}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
        }
      />
      {/* Ribs */}
      <path d={`M 0 -46 Q ${-spread * 0.35} -22 ${-spread * 0.48} 4`} fill="none" stroke={t.outline} strokeWidth={2.5} opacity={0.45} />
      <path d={`M 0 -46 Q ${spread * 0.35} -22 ${spread * 0.48} 4`} fill="none" stroke={t.outline} strokeWidth={2.5} opacity={0.45} />
    </g>
  );
};

/** Gleaming brass kiosk key handed to Pak Maman. */
export const KioskKey: React.FC<{
  x: number;
  y: number;
  t: Theme;
  glow?: number;
  rotate?: number;
  scale?: number;
}> = ({ x, y, t, glow = 0.6, rotate = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {glow > 0.02 ? <circle cx={0} cy={0} r={46} fill={t.lampGlow} opacity={glow * 0.45} /> : null}
    {/* Key ring */}
    <circle cx={-34} cy={0} r={14} fill="none" stroke={t.tinLid} strokeWidth={4.5} />
    {/* Key bow */}
    <circle cx={-12} cy={0} r={15} fill={t.brassKey} stroke={t.outline} strokeWidth={3.5} />
    <circle cx={-12} cy={0} r={5} fill={t.panel} />
    {/* Shaft & teeth */}
    <path
      d="M 3 -4 L 44 -4 L 44 5 L 34 5 L 34 14 L 26 14 L 26 5 L 18 5 L 18 12 L 10 12 L 10 5 L 3 5 Z"
      fill={t.brassKey}
      stroke={t.outline}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </g>
);

/** Waist-tied cloth cobbler apron aligned cleanly to Figure's exact torso transform. */
export const CobblerApron: React.FC<{
  x: number;
  y: number;
  scale: number;
  t: Theme;
  sit?: number;
  lean?: number;
}> = ({ x, y, scale, t, sit = 0, lean = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${lean}) translate(0 ${sit * 118})`}>
    {/* Waist tie band */}
    <rect x={-64} y={-328} width={128} height={18} rx={7} fill={mixHex(t.mamanApron, t.woodDark, 0.25)} stroke={t.outline} strokeWidth={3.5} />
    {/* Apron skirt hanging neatly from waist without covering working arms */}
    <path
      d="M -54 -314 L 54 -314 L 62 -224 Q 0 -214 -62 -224 Z"
      fill={t.mamanApron}
      stroke={t.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    {/* Front tool pocket */}
    <rect x={-26} y={-292} width={52} height={36} rx={7} fill={mixHex(t.mamanApron, t.woodDark, 0.28)} stroke={t.outline} strokeWidth={3} />
  </g>
);

/** Grey hair cap pixel-locked to Figure's exact head coordinates (x, y, scale, sit, lean, tilt, look). */
export const GreyHairCap: React.FC<{
  x: number;
  y: number;
  scale: number;
  t: Theme;
  sit?: number;
  lean?: number;
  tilt?: number;
  look?: number;
}> = ({ x, y, scale, t, sit = 0, lean = 0, tilt = 0, look = 0 }) => {
  const headCx = look * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${lean}) translate(0 ${sit * 118}) rotate(${tilt} 0 -512)`}>
      <path
        d={`M ${headCx - 54} -584 C ${headCx - 44} -634 ${headCx + 44} -634 ${headCx + 54} -584 C ${headCx + 28} -602 ${headCx - 28} -602 ${headCx - 54} -584 Z`}
        fill={t.mamanHairGray}
        stroke={t.outline}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
    </g>
  );
};
