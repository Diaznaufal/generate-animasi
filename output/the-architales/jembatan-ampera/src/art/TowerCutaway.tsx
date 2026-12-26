import React from "react";
import { useCurrentFrame } from "remotion";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Architectural cutaway of Jembatan Ampera's tower shaft, twin 500-ton counterweights, pulleys, and lift analogy. */
export const TowerCutaway: React.FC<{
  t: Theme;
  /** 0..1 lifting cycle: counterweights drop down as bridge deck rises upward. */
  liftProgress: number;
  /** 0..1 pop entrance for the companion Lift analogy inset. */
  liftInsetPop: number;
}> = ({ t, liftProgress, liftInsetPop }) => {
  const frame = useCurrentFrame();
  const pulleyRot = liftProgress * 320;
  const cwY = 590 + liftProgress * 245; // counterweights drop down
  const deckY = 1045 - liftProgress * 225; // bridge roadway lifts upward
  const shipX = 360 + liftProgress * 260;

  const towerX = 330;
  const towerW = 190;
  const towerTop = 430;
  const towerBottom = 1140;

  return (
    <g>
      {/* Left cutaway steel tower frame (open window interior shows far river during dolly-zoom) */}
      <g>
        <TexOver
          shape={
            <rect
              x={towerX - towerW / 2 - 26}
              y={towerTop}
              width={32}
              height={towerBottom - towerTop}
              rx={4}
              fill={t.amperaRed}
              stroke={t.outline}
              strokeWidth={4}
            />
          }
          layers={["plaster", "slab"]}
          seed={61}
        />
        <TexOver
          shape={
            <rect
              x={towerX + towerW / 2 - 6}
              y={towerTop}
              width={32}
              height={towerBottom - towerTop}
              rx={4}
              fill={t.amperaRed}
              stroke={t.outline}
              strokeWidth={4}
            />
          }
          layers={["plaster", "slab"]}
          seed={62}
        />
        {/* Machinery roof */}
        <TexOver
          shape={
            <rect
              x={towerX - towerW / 2 - 40}
              y={towerTop - 42}
              width={towerW + 80}
              height={48}
              rx={8}
              fill={t.amperaRed}
              stroke={t.outline}
              strokeWidth={4}
            />
          }
          layers={["plaster", "slab"]}
          seed={63}
        />
      </g>

      {/* Rotating top pulley sheave */}
      <g transform={`translate(${towerX} ${towerTop + 36})`}>
        <circle r={44} fill={t.steelCable} stroke={t.outline} strokeWidth={4.5} />
        <g transform={`rotate(${pulleyRot.toFixed(1)})`}>
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1={-36} y1={0} x2={36} y2={0} stroke={t.textSoft} strokeWidth={5} transform={`rotate(${deg})`} />
          ))}
        </g>
        <circle r={14} fill={t.accent} stroke={t.outline} strokeWidth={3.5} />
      </g>

      {/* Steel cables connecting counterweights (inside tower) over top pulley to bridge deck (right) */}
      <line x1={towerX - 38} y1={towerTop + 36} x2={towerX - 38} y2={cwY} stroke={t.textSoft} strokeWidth={6} />
      <line x1={towerX + 38} y1={towerTop + 36} x2={towerX + 38} y2={cwY} stroke={t.textSoft} strokeWidth={6} />
      {/* Cable running across to central bridge deck */}
      <path
        d={`M${towerX} ${towerTop - 8} L${towerX + 185} ${towerTop - 8} L${towerX + 185} ${deckY - 46}`}
        fill="none"
        stroke={t.accent}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <circle cx={towerX + 185} cy={towerTop - 8} r={16} fill={t.steelCable} stroke={t.outline} strokeWidth={3.5} />

      {/* Twin 500-ton counterweight blocks descending inside tower shaft */}
      {[-38, 38].map((dx, i) => (
        <g key={i} transform={`translate(${towerX + dx} ${cwY.toFixed(1)})`}>
          <TexOver
            shape={
              <rect
                x={-32}
                y={0}
                width={64}
                height={118}
                rx={6}
                fill={t.counterweight}
                stroke={t.outline}
                strokeWidth={4}
              />
            }
            layers={["stone", "slab"]}
            seed={70 + i}
          />
          {/* Horizontal weight bands */}
          <line x1={-28} y1={34} x2={28} y2={34} stroke={t.outline} strokeWidth={3} opacity={0.5} />
          <line x1={-28} y1={82} x2={28} y2={82} stroke={t.outline} strokeWidth={3} opacity={0.5} />
        </g>
      ))}

      {/* Downward force arrow below counterweights */}
      <g transform={`translate(${towerX} ${(cwY + 150).toFixed(1)})`}>
        <path d="M0 32 L20 4 L8 4 L8 -22 L-8 -22 L-8 4 L-20 4 Z" fill={t.accent2} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
      </g>

      {/* Counterweight label badge (untextured) */}
      <g transform={`translate(${towerX} ${(cwY + 58).toFixed(1)})`}>
        <rect x={-96} y={-26} width={192} height={52} rx={26} fill={t.panel} stroke={t.accent} strokeWidth={3.5} />
        <text y={11} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={30} fill={t.accent}>
          2 × 500 TON
        </text>
      </g>

      {/* Passing cargo ship beneath the rising bridge deck */}
      <g transform={`translate(${shipX.toFixed(1)} 1098)`}>
        <path d="M-92 0 L98 0 L80 34 L-78 34 Z" fill={t.shipHull} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
        <rect x={-52} y={-28} width={48} height={28} rx={3} fill={t.accent2} stroke={t.outline} strokeWidth={3} />
        <rect x={2} y={-28} width={46} height={28} rx={3} fill={t.accent} stroke={t.outline} strokeWidth={3} />
        <rect x={52} y={-44} width={28} height={44} rx={3} fill={t.text} stroke={t.outline} strokeWidth={3} />
      </g>

      {/* Rising central bridge deck (right side of cutaway) */}
      <g transform={`translate(${towerX + 185} ${deckY.toFixed(1)})`}>
        <rect x={-35} y={-12} width={330} height={26} rx={4} fill={mixHex(t.ground, t.panel, 0.3)} stroke={t.outline} strokeWidth={4} />
        <path d="M-30 -12 L0 -54 L265 -54 L292 -12" fill="none" stroke={t.outline} strokeWidth={12} strokeLinejoin="round" />
        <path d="M-30 -12 L0 -54 L265 -54 L292 -12" fill="none" stroke={t.amperaRed} strokeWidth={7} strokeLinejoin="round" />
        {/* Upward force arrow */}
        <g transform={`translate(130 ${-92 + Math.sin(frame * 0.25) * 5})`}>
          <path d="M0 -28 L18 -4 L7 -4 L7 22 L-7 22 L-7 -4 L-18 -4 Z" fill={t.accent} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
        </g>
      </g>

      {/* Companion inset card: Everyday Indonesian "Lift" analogy (positioned inside 9:16 safe zone) */}
      {liftInsetPop > 0.01 && (
        <g transform={`translate(615 530) scale(${(liftInsetPop * 0.78).toFixed(4)})`}>
          <rect x={-130} y={-142} width={260} height={284} rx={22} fill={t.panel} stroke={t.accent} strokeWidth={4} />
          <text x={0} y={-104} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.accent}>
            CARA KERJA LIFT
          </text>
          {/* Mini shaft */}
          <rect x={-98} y={-86} width={196} height={198} rx={12} fill={mixHex(t.panel, t.sky, 0.22)} stroke={t.outline} strokeWidth={3} />
          {/* Pulley */}
          <circle cx={0} cy={-64} r={16} fill={t.steelCable} stroke={t.outline} strokeWidth={3} />
          {/* Left counterweight going down */}
          <line x1={-44} y1={-64} x2={-44} y2={-34 + liftProgress * 80} stroke={t.textSoft} strokeWidth={4} />
          <rect x={-64} y={-34 + liftProgress * 80} width={40} height={52} rx={4} fill={t.counterweight} stroke={t.outline} strokeWidth={3} />
          {/* Right lift cabin going up */}
          <line x1={44} y1={-64} x2={44} y2={46 - liftProgress * 80} stroke={t.accent} strokeWidth={4} />
          <rect x={18} y={46 - liftProgress * 80} width={52} height={60} rx={6} fill={t.accent} stroke={t.outline} strokeWidth={3} />
          <rect x={28} y={56 - liftProgress * 80} width={32} height={22} rx={3} fill={t.sky} stroke={t.outline} strokeWidth={2} />
        </g>
      )}
    </g>
  );
};
