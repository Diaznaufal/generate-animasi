import React from "react";
import { interpolate } from "remotion";
import type { Theme } from "../theme";
import { TexOver, Foliage, GrassTuft } from "../components/cinema/Texture";

/** Iconic South Nias Omo Sebua (towering thatch roof, elevated timber cabin, ehomo + ndriwa stilts on batu umpak). */
export const OmoSebuaBuilding: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  swayDeg?: number;
  slideX?: number;
}> = ({ t, x, y, scale = 1, swayDeg = 0, slideX = 0 }) => {
  const sw = t.strokeEnvironment;
  // Feet / stone umpak sit at local y = 0; roof ridge reaches y = -760 (approx 20m at ~38px/m)
  const ehomoXs = [-145, -75, 0, 75, 145];
  return (
    <g transform={`translate(${(x + slideX).toFixed(1)} ${y.toFixed(1)}) scale(${scale})`}>
      {/* Flat foundation stones (batu umpak) anchored on plaza ground */}
      {ehomoXs.map((px, i) => (
        <TexOver
          key={`umpak-${i}`}
          seed={10 + i}
          layers={["stone"]}
          shape={
            <path
              d={`M${px - 26} 0 L${px - 20} -22 L${px + 20} -22 L${px + 26} 0 Z`}
              fill={t.umpakStone}
              stroke={t.outline}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          }
        />
      ))}

      {/* Timber superstructure pivots gently on the stone umpak */}
      <g transform={`rotate(${swayDeg.toFixed(2)} 0 -22)`}>
        {/* Back diagonal ndriwa cross-bracing */}
        <g>
          {[
            [-140, -24, -10, -230],
            [140, -24, 10, -230],
            [-75, -24, 75, -230],
            [75, -24, -75, -230],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={`ndriwa-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={t.outline}
              strokeWidth={22}
              strokeLinecap="round"
            />
          ))}
          {[
            [-140, -24, -10, -230],
            [140, -24, 10, -230],
            [-75, -24, 75, -230],
            [75, -24, -75, -230],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={`ndriwa-fill-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={t.timberWarm}
              strokeWidth={14}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Vertical ehomo pillars */}
        {ehomoXs.map((px, i) => (
          <TexOver
            key={`ehomo-${i}`}
            seed={20 + i}
            layers={["woodV"]}
            shape={
              <rect
                x={px - 12}
                y={-236}
                width={24}
                height={214}
                rx={5}
                fill={t.timberDark}
                stroke={t.outline}
                strokeWidth={sw}
              />
            }
          />
        ))}

        {/* Horizontal tie-beams (sikhöli) */}
        <TexOver
          seed={31}
          layers={["wood"]}
          shape={
            <rect
              x={-172}
              y={-252}
              width={344}
              height={26}
              rx={6}
              fill={t.timberWarm}
              stroke={t.outline}
              strokeWidth={sw}
            />
          }
        />

        {/* Cantilevered timber living deck / cabin (trapezoid flaring outward) */}
        <TexOver
          seed={32}
          layers={["wood", "slab"]}
          shape={
            <path
              d="M-166 -250 L-198 -378 L198 -378 L166 -250 Z"
              fill={t.timberWarm}
              stroke={t.outline}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          }
        />
        {/* Horizontal carved wall trim band */}
        <rect x={-188} y={-338} width={376} height={16} fill={t.accent} stroke={t.outline} strokeWidth={3} />
        {/* Lattice window band (characteristic South Nias cantilevered window) */}
        <rect x={-168} y={-370} width={336} height={30} rx={4} fill={t.panel} stroke={t.outline} strokeWidth={3} />
        {[-120, -60, 0, 60, 120].map((wx) => (
          <line key={wx} x1={wx} y1={-370} x2={wx} y2={-340} stroke={t.timberWarm} strokeWidth={5} />
        ))}

        {/* Soaring curved South Nias saddleback thatch roof (~20 m scale) */}
        <TexOver
          seed={35}
          layers={["fabric", "under"]}
          shape={
            <path
              d="M-236 -372 Q-145 -520 -42 -748 L42 -748 Q145 -520 236 -372 Z"
              fill={t.thatchRoof}
              stroke={t.outline}
              strokeWidth={sw + 1}
              strokeLinejoin="round"
            />
          }
        />
        {/* Roof ridge beam and traditional triangular gable crest */}
        <path
          d="M-52 -748 L0 -774 L52 -748 Z"
          fill={t.timberDark}
          stroke={t.outline}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Layered thatch eaves ribs */}
        {[-445, -530, -620].map((ry, i) => {
          const halfW = 190 - i * 44;
          return (
            <path
              key={ry}
              d={`M${-halfW} ${ry} Q0 ${ry + 12} ${halfW} ${ry}`}
              fill="none"
              stroke={t.outline}
              strokeWidth={3}
              opacity={0.45}
            />
          );
        })}
      </g>
    </g>
  );
};

/** Representative modern concrete building that cracks and collapses under seismic shear. */
export const ConcreteBuilding: React.FC<{
  t: Theme;
  x: number;
  y: number;
  width?: number;
  height?: number;
  crack?: number;
  collapse?: number;
  flicker?: number;
}> = ({ t, x, y, width = 230, height = 420, crack = 0, collapse = 0, flicker = 1 }) => {
  const sw = t.strokeEnvironment;
  const dropY = collapse * 165;
  const tilt = collapse * -14;
  const topDrop = collapse * 95;
  const rows = 5;
  const cols = 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Lower section */}
      <g transform={`translate(0 ${(dropY * 0.4).toFixed(1)}) rotate(${(tilt * 0.35).toFixed(1)} 0 0)`}>
        <TexOver
          seed={41}
          layers={["plaster", "stucco"]}
          shape={
            <rect
              x={-width / 2}
              y={-height * 0.55}
              width={width}
              height={height * 0.55}
              rx={4}
              fill={t.concreteWall}
              stroke={t.outline}
              strokeWidth={sw}
            />
          }
        />
      </g>
      {/* Upper section tilts and sinks on collapse */}
      <g transform={`translate(${(-collapse * 22).toFixed(1)} ${topDrop.toFixed(1)}) rotate(${tilt.toFixed(1)} 0 ${-height * 0.55})`}>
        <TexOver
          seed={42}
          layers={["plaster", "stucco"]}
          shape={
            <rect
              x={-width / 2}
              y={-height}
              width={width}
              height={height * 0.5}
              rx={4}
              fill={t.concreteWall}
              stroke={t.outline}
              strokeWidth={sw}
            />
          }
        />
        {/* Windows */}
        {Array.from({ length: rows }, (_, r) =>
          Array.from({ length: cols }, (_, c) => {
            const wx = -width / 2 + 24 + c * ((width - 48) / cols) + 6;
            const wy = -height + 26 + r * ((height - 60) / rows);
            if (wy > -height * 0.52) return null;
            const lit = (r + c) % 2 === 0 ? flicker : 0.35;
            return (
              <rect
                key={`${r}-${c}`}
                x={wx}
                y={wy}
                width={42}
                height={34}
                rx={3}
                fill={lit > 0.6 ? t.accent : t.panel}
                opacity={lit > 0.6 ? 0.78 : 0.9}
                stroke={t.outline}
                strokeWidth={3}
              />
            );
          }),
        )}
      </g>

      {/* Jagged structural shear cracks */}
      {crack > 0.05 && (
        <g opacity={Math.min(1, crack * 1.4)}>
          <path
            d={`M${-width * 0.35} ${-height * 0.62} L${-width * 0.1} ${-height * 0.48} L${width * 0.12} ${-height * 0.54} L${width * 0.38} ${-height * 0.32}`}
            fill="none"
            stroke={t.outline}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M${-width * 0.18} ${-height * 0.35} L${0} ${-height * 0.22} L${-width * 0.25} ${-height * 0.08}`}
            fill="none"
            stroke={t.outline}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Dust clouds and concrete rubble blocks at base on collapse */}
      {collapse > 0.1 && (
        <g opacity={interpolate(collapse, [0.1, 0.4, 1], [0, 0.92, 0.75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          {[-95, -40, 25, 85].map((dx, i) => (
            <circle
              key={`dust-${i}`}
              cx={dx}
              cy={-24 - collapse * (25 + i * 14)}
              r={36 + collapse * (24 + (i % 2) * 14)}
              fill={t.textSoft}
              opacity={0.55}
            />
          ))}
          {[-80, -18, 42, 92].map((dx, i) => (
            <rect
              key={`chunk-${i}`}
              x={dx - 16}
              y={-22 + (i % 2) * 8}
              width={32}
              height={22}
              rx={4}
              transform={`rotate(${(i - 1.5) * 18} ${dx} -10)`}
              fill={t.concreteWall}
              stroke={t.outline}
              strokeWidth={3}
            />
          ))}
        </g>
      )}
    </g>
  );
};

/** Layered tropical sky gradient with soft clouds (for k=40 sky plane). */
export const SkyPlane: React.FC<{ t: Theme; frame: number; sunX?: number; sunY?: number; night?: boolean }> = ({
  t,
  frame,
  sunX = 860,
  sunY = 360,
  night = false,
}) => {
  const drift = (frame * 0.35) % 1400;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`sky-${night ? "n" : "d"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.sky} />
          <stop offset="72%" stopColor={t.horizon} />
          <stop offset="100%" stopColor={t.horizon} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#sky-${night ? "n" : "d"})`} />
      {!night && (
        <g>
          <circle cx={sunX} cy={sunY} r={120} fill={t.accent} opacity={0.22} />
          <circle cx={sunX} cy={sunY} r={62} fill={t.text} opacity={0.7} />
        </g>
      )}
      {[
        { x: 180, y: 310, s: 1.0 },
        { x: 740, y: 440, s: 0.85 },
        { x: 420, y: 560, s: 0.7 },
      ].map((c, i) => {
        const cx = ((c.x + drift * (0.5 + i * 0.25)) % 1480) - 200;
        return (
          <g key={i} transform={`translate(${cx.toFixed(1)} ${c.y}) scale(${c.s})`} opacity={night ? 0.22 : 0.55}>
            <ellipse cx={0} cy={0} rx={110} ry={34} fill={t.text} />
            <ellipse cx={-55} cy={10} rx={72} ry={26} fill={t.text} />
            <ellipse cx={64} cy={12} rx={68} ry={24} fill={t.text} />
          </g>
        );
      })}
    </svg>
  );
};

/** Far Nias South hills & sea line (for k=5 far plane). */
export const FarHillsPlane: React.FC<{ t: Theme }> = ({ t }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
    {/* Distant Indian Ocean band */}
    <rect x={-400} y={1020} width={1880} height={320} fill={t.sky} opacity={0.45} />
    <TexOver
      seed={51}
      layers={["patches"]}
      shape={
        <path
          d="M-400 1120 Q80 940 420 1040 T1180 970 L1480 1060 L1480 1920 L-400 1920 Z"
          fill={t.foliageNias}
          opacity={0.78}
        />
      }
    />
    <TexOver
      seed={52}
      layers={["leaf", "patches"]}
      shape={
        <path
          d="M-400 1200 Q220 1040 620 1130 T1480 1090 L1480 1920 L-400 1920 Z"
          fill={t.foliageNias}
        />
      }
    />
  </svg>
);

/** Midground row of smaller omo hada village roofs and tropical foliage (for k=2 plane). */
export const MidVillagePlane: React.FC<{ t: Theme }> = ({ t }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
    {/* Trees framing village */}
    <Foliage cx={90} cy={1070} r={95} fill={t.foliageNias} stroke={t.outline} strokeWidth={4} seed={61} />
    <Foliage cx={990} cy={1060} r={105} fill={t.foliageNias} stroke={t.outline} strokeWidth={4} seed={62} />
    {/* Flanking smaller omo hada silhouettes */}
    {[-120, 40, 920, 1080].map((hx, i) => (
      <g key={i} transform={`translate(${hx} 1180) scale(0.42)`}>
        <TexOver
          seed={64 + i}
          layers={["fabric"]}
          shape={
            <path
              d="M-190 -180 Q-110 -340 -30 -520 L30 -520 Q110 -340 190 -180 Z"
              fill={t.thatchRoof}
              stroke={t.outline}
              strokeWidth={7}
              strokeLinejoin="round"
            />
          }
        />
        <TexOver
          seed={68 + i}
          layers={["wood"]}
          shape={<rect x={-130} y={-185} width={260} height={185} fill={t.timberDark} stroke={t.outline} strokeWidth={7} />}
        />
      </g>
    ))}
  </svg>
);

/** Foreground stone plaza band & swaying grass tufts filling the lower third (k=0.62 plane). */
export const ForegroundPlazaPlane: React.FC<{ t: Theme; frame: number; cracked?: boolean }> = ({ t, frame, cracked = false }) => {
  const sway = Math.sin(frame * 0.06) * 10;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
      <TexOver
        seed={71}
        layers={["stone", "patches"]}
        shape={
          <path
            d="M-360 1440 Q540 1400 1440 1440 L1440 2180 L-360 2180 Z"
            fill={t.ground}
            stroke={t.outline}
            strokeWidth={5}
          />
        }
      />
      {/* Megalithic step paving stones */}
      {[-120, 140, 420, 720, 980].map((sx, i) => (
        <TexOver
          key={i}
          seed={73 + i}
          layers={["stone"]}
          shape={
            <rect
              x={sx}
              y={1495 + (i % 2) * 34}
              width={210}
              height={46}
              rx={10}
              fill={t.umpakStone}
              stroke={t.outline}
              strokeWidth={4}
            />
          }
        />
      ))}
      {cracked && (
        <path
          d="M120 1460 L210 1540 L175 1640 M840 1470 L780 1560 L835 1660"
          fill="none"
          stroke={t.outline}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
      <GrassTuft x={80} y={1580} fill={t.foliageNias} stroke={t.outline} width={260} height={180} sway={sway} seed={81} />
      <GrassTuft x={1000} y={1590} fill={t.foliageNias} stroke={t.outline} width={280} height={190} sway={-sway * 0.85} seed={82} />
    </svg>
  );
};

/** Untextured crisp world-space label/info card. */
export const WorldCard: React.FC<{
  t: Theme;
  x: number;
  y: number;
  width: number;
  title: string;
  subtitle?: string;
  accentValue?: string;
  pop?: number;
}> = ({ t, x, y, width, title, subtitle, accentValue, pop = 1 }) => {
  if (pop <= 0.01) return null;
  const h = subtitle ? 112 : accentValue ? 122 : 76;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop.toFixed(3)})`}>
      <rect
        x={-width / 2}
        y={-h / 2}
        width={width}
        height={h}
        rx={20}
        fill={t.panel}
        stroke={t.accent}
        strokeWidth={t.strokePanel}
      />
      {accentValue ? (
        <>
          <text
            y={-8}
            textAnchor="middle"
            fontFamily={t.fontDisplay}
            fontWeight={900}
            fontSize={46}
            fill={t.accent}
          >
            {accentValue}
          </text>
          <text
            y={34}
            textAnchor="middle"
            fontFamily={t.fontBody}
            fontWeight={700}
            fontSize={24}
            fill={t.text}
          >
            {title}
          </text>
        </>
      ) : (
        <>
          <text
            y={subtitle ? -8 : 10}
            textAnchor="middle"
            fontFamily={t.fontDisplay}
            fontWeight={900}
            fontSize={30}
            fill={t.text}
          >
            {title}
          </text>
          {subtitle && (
            <text
              y={30}
              textAnchor="middle"
              fontFamily={t.fontBody}
              fontWeight={700}
              fontSize={24}
              fill={t.accent}
            >
              {subtitle}
            </text>
          )}
        </>
      )}
    </g>
  );
};

/** Crossed-out iron nail emblem (untextured world prop). */
export const NoNailBadge: React.FC<{ t: Theme; x: number; y: number; pop?: number }> = ({ t, x, y, pop = 1 }) => {
  if (pop <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop.toFixed(3)})`}>
      <rect x={-148} y={-52} width={296} height={104} rx={24} fill={t.panel} stroke={t.accent} strokeWidth={4} />
      {/* Nail icon */}
      <g transform="translate(-96 0)">
        <circle r={32} fill={t.text} opacity={0.14} />
        <rect x={-14} y={-20} width={28} height={7} rx={3} fill={t.textSoft} stroke={t.outline} strokeWidth={2.5} />
        <path d="M-4 -13 L4 -13 L2 22 L0 26 L-2 22 Z" fill={t.textSoft} stroke={t.outline} strokeWidth={2.5} />
        <circle r={30} fill="none" stroke={t.danger} strokeWidth={6} />
        <line x1={-21} y1={-21} x2={21} y2={21} stroke={t.danger} strokeWidth={6} strokeLinecap="round" />
      </g>
      <text x={36} y={-6} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.accent}>
        TANPA
      </text>
      <text x={36} y={28} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={26} fill={t.text}>
        PAKU BESI
      </text>
    </g>
  );
};
