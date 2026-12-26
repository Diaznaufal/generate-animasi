import React from "react";
import { useCurrentFrame } from "remotion";
import { Motes } from "../kit/cinema/DepthStage";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Monumental GBK overhanging steel roof ribs + open tribune without front pillars (S01). */
export const GbkOverhangLayer: React.FC<{
  t: Theme;
  layer: "back" | "front";
  highlightProgress?: number;
}> = ({ t, layer, highlightProgress = 0 }) => {
  if (layer === "back") {
    return (
      <g>
        {/* Outer perimeter colonnade strictly at far left/right edges so center sightline stays 100% open */}
        {[-60, 68, 978, 1106].map((x, i) => (
          <g key={i}>
            <TexOver
              shape={<rect x={x} y={420} width={38} height={720} fill={mixHex(t.concreteLight, t.panel, 0.26)} />}
              layers={["plaster", "slab"]}
            />
            <path
              d={`M ${x + 19} 440 L ${x + (i < 2 ? 90 : -70)} 545 L ${x + 19} 580 Z`}
              fill="none"
              stroke={t.steelTruss}
              strokeWidth={6}
              opacity={0.62}
            />
          </g>
        ))}
        {/* Curved rear roof soffit */}
        <path
          d="M -180 410 Q 540 530 1260 410 L 1260 490 Q 540 605 -180 490 Z"
          fill={mixHex(t.steelTruss, t.steelDark, 0.35)}
          stroke={t.outline}
          strokeWidth={4}
        />
      </g>
    );
  }

  return (
    <g>
      {/* Sweeping monumental inner cantilevered steel roof (temu gelang curve overhead) */}
      <path
        d="M -180 350 Q 540 495 1260 350 L 1260 470 Q 540 618 -180 470 Z"
        fill={t.steelRoof}
        stroke={t.outline}
        strokeWidth={t.strokeEnvironment}
      />
      {/* Repeating radial steel truss ribs (kapstan) curving overhead */}
      {Array.from({ length: 13 }, (_, i) => {
        const u = i / 12;
        const xTop = -120 + u * 1320;
        const curveY = 365 + Math.sin(u * Math.PI) * 135;
        return (
          <g key={i}>
            <line
              x1={xTop}
              y1={curveY}
              x2={xTop + (0.5 - u) * 70}
              y2={curveY + 118}
              stroke={t.steelDark}
              strokeWidth={6}
            />
            <line
              x1={xTop}
              y1={curveY + 42}
              x2={xTop + 72}
              y2={curveY + 92}
              stroke={t.steelTruss}
              strokeWidth={3.5}
              opacity={0.78}
            />
          </g>
        );
      })}
      {/* Highlight shimmer along inner cantilever edge when 5.000 ton weight is revealed */}
      {highlightProgress > 0.01 && (
        <path
          d="M -120 472 Q 540 615 1200 472"
          fill="none"
          stroke={t.accent}
          strokeWidth={8}
          strokeLinecap="round"
          opacity={0.85 * highlightProgress}
        />
      )}
      {/* Foreground stepped tribune concrete tiers & red seats (open sightline, zero front pillars!) */}
      {[0, 1, 2, 3].map((row) => {
        const y = 1090 + row * 56;
        return (
          <g key={row}>
            <TexOver
              shape={<rect x={-160} y={y} width={1400} height={58} fill={mixHex(t.concreteLight, t.ground, row * 0.08)} />}
              layers={["plaster", "slab"]}
            />
            {/* Row of stadium red seats */}
            {Array.from({ length: 16 }, (_, s) => (
              <rect
                key={s}
                x={-80 + s * 76 + (row % 2) * 18}
                y={y + 8}
                width={44}
                height={24}
                rx={6}
                fill={t.seatRed}
                stroke={t.outline}
                strokeWidth={2.5}
              />
            ))}
          </g>
        );
      })}
      <Motes x={100} y={460} w={880} h={620} count={20} color={t.text} size={4} opacity={0.55} />
    </g>
  );
};

/** Side-profile architectural cutaway with 48 m cantilever span ruler (S02). */
export const GbkProfileScale48m: React.FC<{
  t: Theme;
  rulerProgress: number;
}> = ({ t, rulerProgress }) => {
  const spanX0 = 265;
  const spanX1 = 915;
  const currentX = spanX0 + (spanX1 - spanX0) * rulerProgress;

  return (
    <g>
      {/* Concrete stadium ground plinth */}
      <TexOver
        shape={<rect x={-120} y={1140} width={1320} height={190} fill={t.ground} />}
        layers={["stone", "patches"]}
      />
      {/* Tiered concrete tribune sloping down toward the field on the right */}
      <TexOver
        shape={
          <polygon
            points="160,1140 270,840 760,1095 760,1140"
            fill={t.concreteLight}
          />
        }
        layers={["plaster", "slab"]}
      />
      {/* Red seat steps along the tribune slope */}
      {Array.from({ length: 8 }, (_, i) => {
        const sx = 285 + i * 56;
        const sy = 855 + i * 30;
        return (
          <rect
            key={i}
            x={sx}
            y={sy}
            width={40}
            height={16}
            rx={4}
            fill={t.seatRed}
            stroke={t.outline}
            strokeWidth={2.5}
          />
        );
      })}
      {/* Main outer fulcrum concrete column */}
      <TexOver
        shape={<rect x={225} y={620} width={66} height={520} rx={6} fill={t.concreteLight} />}
        layers={["plaster", "stucco", "slab"]}
      />
      <rect x={225} y={620} width={66} height={520} rx={6} fill="none" stroke={t.outline} strokeWidth={4} />

      {/* Iconic GBK cantilever steel truss: 18 m outer tail (left) + 48 m inner overhang (right) */}
      <g>
        <polygon
          points="75,655 258,590 915,660 915,688 258,668 75,682"
          fill={t.steelRoof}
          stroke={t.outline}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        {/* Internal steel diagonal webbing */}
        {[115, 185, 258, 345, 435, 525, 615, 705, 795, 865].map((x, idx, arr) => {
          if (idx === arr.length - 1) return null;
          const xNext = arr[idx + 1];
          return (
            <g key={x} stroke={t.steelDark} strokeWidth={3.5}>
              <line x1={x} y1={635} x2={xNext} y2={676} />
              <line x1={xNext} y1={638} x2={x} y2={676} opacity={0.55} />
            </g>
          );
        })}
      </g>

      {/* Clean untextured 48 m dimension ruler above the cantilever */}
      {rulerProgress > 0.02 && (
        <g>
          <line x1={spanX0} y1={525} x2={currentX} y2={525} stroke={t.accent} strokeWidth={6} strokeLinecap="round" />
          <line x1={spanX0} y1={500} x2={spanX0} y2={555} stroke={t.accent} strokeWidth={5} />
          <line x1={currentX} y1={500} x2={currentX} y2={555} stroke={t.accent} strokeWidth={5} />
          {/* Dashed vertical drop line at cantilever tip showing open air below */}
          <line
            x1={currentX}
            y1={692}
            x2={currentX}
            y2={1135}
            stroke={t.accent}
            strokeWidth={3.5}
            strokeDasharray="12 10"
            opacity={0.75}
          />
          <g transform={`translate(${(spanX0 + currentX) / 2} 472)`}>
            <rect x={-105} y={-34} width={210} height={64} rx={16} fill={t.panel} stroke={t.accent} strokeWidth={4} />
            <text
              x={0}
              y={10}
              textAnchor="middle"
              fill={t.accent}
              fontFamily={t.fontDisplay}
              fontWeight={900}
              fontSize={40}
            >
              48 meter
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

/** Full golden sunset oval silhouette of Stadion Utama GBK with 96 outer steel ribs (S05). */
export const GbkGoldOvalPanorama: React.FC<{
  t: Theme;
  ringGlow?: number;
}> = ({ t, ringGlow = 0.6 }) => {
  const frame = useCurrentFrame();
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.09);

  return (
    <g>
      {/* Stadium outer plinth & senayan plaza steps */}
      <TexOver
        shape={<ellipse cx={540} cy={1120} rx={520} ry={130} fill={mixHex(t.ground, t.concreteLight, 0.3)} />}
        layers={["stone", "patches"]}
      />
      {/* Exterior concrete colonnade drum */}
      <TexOver
        shape={
          <path
            d="M 75 940 Q 540 1060 1005 940 L 1005 1110 Q 540 1230 75 1110 Z"
            fill={mixHex(t.concreteLight, t.accent2, 0.22)}
          />
        }
        layers={["plaster", "stucco", "slab"]}
      />
      {/* Rhythmic vertical perimeter piers around the oval facade */}
      {Array.from({ length: 19 }, (_, i) => {
        const u = i / 18;
        const x = 95 + u * 890;
        const yTop = 942 + Math.sin(u * Math.PI) * 58;
        return (
          <rect
            key={i}
            x={x - 6}
            y={yTop}
            width={12}
            height={165}
            rx={3}
            fill={mixHex(t.steelDark, t.structure, 0.3)}
            opacity={0.78}
          />
        );
      })}
      {/* Monumental full-oval Temu Gelang roof shell */}
      <ellipse
        cx={540}
        cy={865}
        rx={495}
        ry={168}
        fill={mixHex(t.steelRoof, t.accent, 0.25)}
        stroke={t.outline}
        strokeWidth={5}
      />
      {/* Radial 96-truss rib cadence around the golden oval roof */}
      {Array.from({ length: 36 }, (_, i) => {
        const a = (i / 36) * Math.PI * 2;
        const x1 = 540 + Math.cos(a) * 290;
        const y1 = 865 + Math.sin(a) * 95;
        const x2 = 540 + Math.cos(a) * 490;
        const y2 = 865 + Math.sin(a) * 165;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={t.steelDark} strokeWidth={3} opacity={0.55} />;
      })}
      {/* Inner oval stadium opening showing green pitch below */}
      <ellipse
        cx={540}
        cy={865}
        rx={285}
        ry={94}
        fill={mixHex(t.pitchGreen, t.panel, 0.25)}
        stroke={t.outline}
        strokeWidth={4}
      />
      {/* Golden rim glow along the closed 360-degree ring */}
      <ellipse
        cx={540}
        cy={865}
        rx={495}
        ry={168}
        fill="none"
        stroke={t.accent}
        strokeWidth={7}
        opacity={ringGlow * pulse}
      />
    </g>
  );
};
