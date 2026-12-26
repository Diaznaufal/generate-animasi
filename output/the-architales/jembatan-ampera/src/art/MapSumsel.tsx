import React from "react";
import { useCurrentFrame } from "remotion";
import { mixHex, type Theme } from "../theme";

/** Editorial storybook location card showing South Sumatra, Sungai Musi, and pulsing Palembang pin. */
export const MapSumsel: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
}> = ({ t, x, y, scale = 1, opacity = 1 }) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01 || scale <= 0.01) return null;
  const pulseR = 16 + ((frame * 1.4) % 34);
  const pulseOp = Math.max(0, 1 - (pulseR - 16) / 34) * 0.85;
  const landFill = mixHex(t.horizon, t.riverFoliage, 0.25);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale.toFixed(4)})`} opacity={opacity}>
      {/* Clean untextured card frame */}
      <rect x={-260} y={-210} width={520} height={420} rx={24} fill={t.panel} stroke={t.outline} strokeWidth={t.strokePanel + 1} />
      <rect x={-242} y={-192} width={484} height={310} rx={16} fill={t.musiWaterDeep} stroke={t.outline} strokeWidth={3} />

      {/* Stylized Sumatra silhouette */}
      <path
        d="M-220 -175 L-110 -175 L-40 -110 L45 -50 L130 22 L152 88 L95 110 L25 90 L-48 20 L-138 -52 L-220 -122 Z"
        fill={landFill}
        stroke={t.outline}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Highlighted South Sumatra region */}
      <path
        d="M-38 -36 L58 -18 L128 36 L112 96 L28 84 L-32 32 Z"
        fill={t.accent2}
        stroke={t.outline}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {/* Sungai Musi blue ribbon winding through Palembang */}
      <path d="M-22 44 Q 24 22 52 26 T 118 4" fill="none" stroke={t.sky} strokeWidth={7} strokeLinecap="round" />

      {/* Pulsing location pin on Palembang */}
      <g transform="translate(56 22)">
        <circle r={pulseR} fill="none" stroke={t.accent} strokeWidth={4} opacity={pulseOp} />
        <path d="M0 0 C-18 -20 -24 -36 -24 -48 A24 24 0 1 1 24 -48 C24 -36 18 -20 0 0 Z" fill={t.accent} stroke={t.outline} strokeWidth={4} />
        <circle cy={-48} r={9} fill={t.panel} />
      </g>

      {/* Location caption inside card */}
      <text x={0} y={162} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={36} fill={t.accent}>
        PALEMBANG
      </text>
      <text x={0} y={194} textAnchor="middle" fontFamily={t.fontBody} fontWeight={700} fontSize={24} fill={t.text}>
        Sumatera Selatan · Sungai Musi
      </text>
    </g>
  );
};
