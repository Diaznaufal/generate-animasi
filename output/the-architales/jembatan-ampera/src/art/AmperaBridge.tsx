import React from "react";
import { useCurrentFrame } from "remotion";
import { TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

export interface AmperaBridgeProps {
  t: Theme;
  /** 0 = roadway flush/locked, 1 = central span lifted vertically high between the towers. */
  liftProgress: number;
  /** Base Y coordinate of the roadway when flush (world coordinates). */
  roadY?: number;
  /** Center X coordinate of the bridge. */
  centerX?: number;
  /** Draw only the rear structural lattice (plane k=1.3) or main front towers/span (plane k=1.0). */
  layer?: "back" | "front";
  /** Show cargo ship passing beneath the lifted center span. */
  showShip?: boolean;
  /** Show vehicles driving smoothly across the locked roadway. */
  showVehicles?: boolean;
  /** Show directional lift arrows on the central span. */
  showLiftArrows?: boolean;
}

/** Iconic twin-tower vertical-lift Jembatan Ampera in Palembang over Sungai Musi. */
export const AmperaBridge: React.FC<AmperaBridgeProps> = ({
  t,
  liftProgress,
  roadY = 935,
  centerX = 540,
  layer = "front",
  showShip = false,
  showVehicles = false,
  showLiftArrows = false,
}) => {
  const frame = useCurrentFrame();
  const towerSpan = 275; // half-distance from center to each tower centerline
  const towerH = 445; // tower height above roadY (represents 63 m scale)
  const towerTop = roadY - towerH;
  const towerW = 78;
  const liftOffset = liftProgress * 225;
  const deckY = roadY - liftOffset;
  const leftTowerX = centerX - towerSpan;
  const rightTowerX = centerX + towerSpan;
  const innerSpanHalf = towerSpan - towerW * 0.52;

  const steelMain = layer === "back" ? t.amperaRedDark : t.amperaRed;
  const steelShade = t.amperaRedDark;
  const deckRoad = mixHex(t.ground, t.panel, 0.35);
  const pierFill = mixHex(t.wall, t.ground, 0.42);
  const sw = layer === "back" ? 3 : t.strokeEnvironment;

  const renderTower = (tx: number, key: string) => {
    const x0 = tx - towerW / 2;
    const x1 = tx + towerW / 2;
    const levels = 6;
    const step = (roadY - towerTop - 52) / levels;
    return (
      <g key={key}>
        {/* Concrete river pier below roadway (plaster/stone textured) */}
        <TexOver
          shape={
            <path
              d={`M${x0 - 16} ${roadY + 18} L${x1 + 16} ${roadY + 18} L${x1 + 26} ${roadY + 185} L${x0 - 26} ${roadY + 185} Z`}
              fill={pierFill}
              stroke={t.outline}
              strokeWidth={sw}
              strokeLinejoin="round"
            />
          }
          layers={["plaster", "stone", "slab"]}
          seed={key === "L" ? 11 : 12}
        />

        {/* Twin vertical steel columns */}
        <rect x={x0} y={towerTop + 34} width={18} height={towerH - 16} fill={steelMain} stroke={t.outline} strokeWidth={sw} />
        <rect x={x1 - 18} y={towerTop + 34} width={18} height={towerH - 16} fill={steelMain} stroke={t.outline} strokeWidth={sw} />

        {/* Cross-bracing X-lattice between columns (leaving open sky/city gaps for parallax) */}
        {Array.from({ length: levels }, (_, i) => {
          const yA = towerTop + 44 + i * step;
          const yB = yA + step;
          return (
            <g key={i} stroke={steelMain} strokeWidth={7} strokeLinecap="round">
              <line x1={x0 + 14} y1={yA} x2={x1 - 14} y2={yB} stroke={t.outline} strokeWidth={11} />
              <line x1={x1 - 14} y1={yA} x2={x0 + 14} y2={yB} stroke={t.outline} strokeWidth={11} />
              <line x1={x0 + 14} y1={yA} x2={x1 - 14} y2={yB} />
              <line x1={x1 - 14} y1={yA} x2={x0 + 14} y2={yB} />
              <line x1={x0 + 8} y1={yB} x2={x1 - 8} y2={yB} stroke={t.outline} strokeWidth={10} />
              <line x1={x0 + 8} y1={yB} x2={x1 - 8} y2={yB} stroke={steelMain} strokeWidth={6} />
            </g>
          );
        })}

        {/* Upper machinery house / tower crown */}
        <rect x={x0 - 12} y={towerTop - 6} width={towerW + 24} height={46} rx={6} fill={steelMain} stroke={t.outline} strokeWidth={sw} />
        <rect x={x0 + 6} y={towerTop + 6} width={towerW - 12} height={18} rx={4} fill={steelShade} />
        {/* Top pulley wheel silhouette */}
        <circle cx={tx} cy={towerTop - 16} r={18} fill={t.steelCable} stroke={t.outline} strokeWidth={3.5} />
        <circle cx={tx} cy={towerTop - 16} r={6} fill={t.accent} />
      </g>
    );
  };

  if (layer === "back") {
    return (
      <g opacity={0.68} transform="translate(18 -10)">
        {renderTower(leftTowerX, "BL")}
        {renderTower(rightTowerX, "BR")}
        {/* Rear approach trusses */}
        <rect x={-360} y={roadY - 12} width={leftTowerX - towerW / 2 + 360} height={24} fill={steelShade} stroke={t.outline} strokeWidth={2.5} />
        <rect x={rightTowerX + towerW / 2} y={roadY - 12} width={960} height={24} fill={steelShade} stroke={t.outline} strokeWidth={2.5} />
      </g>
    );
  }

  // Ship sliding smoothly underneath when center span is lifted
  const shipX = centerX - 180 + ((frame * 2.2) % 380);

  return (
    <g>
      {/* Cargo ship passing under lifted center span */}
      {showShip && (
        <g transform={`translate(${shipX.toFixed(1)} ${roadY + 72})`}>
          <path d="M-128 0 L132 0 L108 42 L-112 42 Z" fill={t.shipHull} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-78} y={-34} width={64} height={34} rx={3} fill={t.accent2} stroke={t.outline} strokeWidth={3.5} />
          <rect x={-6} y={-34} width={62} height={34} rx={3} fill={t.accent} stroke={t.outline} strokeWidth={3.5} />
          <rect x={64} y={-56} width={38} height={56} rx={4} fill={t.text} stroke={t.outline} strokeWidth={3.5} />
          <rect x={72} y={-44} width={22} height={14} rx={2} fill={t.sky} stroke={t.outline} strokeWidth={2} />
          <rect x={76} y={-88} width={14} height={34} rx={2} fill={t.amperaRed} stroke={t.outline} strokeWidth={3} />
        </g>
      )}

      {/* Fixed left and right approach spans */}
      <TexOver
        shape={<rect x={-380} y={roadY - 12} width={leftTowerX - towerW / 2 + 380} height={30} fill={deckRoad} stroke={t.outline} strokeWidth={sw} />}
        layers={["stone", "slab"]}
        seed={21}
      />
      <rect x={-380} y={roadY - 22} width={leftTowerX - towerW / 2 + 380} height={12} fill={steelMain} stroke={t.outline} strokeWidth={3} />

      <TexOver
        shape={<rect x={rightTowerX + towerW / 2} y={roadY - 12} width={960} height={30} fill={deckRoad} stroke={t.outline} strokeWidth={sw} />}
        layers={["stone", "slab"]}
        seed={22}
      />
      <rect x={rightTowerX + towerW / 2} y={roadY - 22} width={960} height={12} fill={steelMain} stroke={t.outline} strokeWidth={3} />

      {/* Vertical lifting cables connecting top tower sheaves to central movable deck */}
      {[leftTowerX + towerW * 0.42, rightTowerX - towerW * 0.42].map((cx, i) => (
        <g key={i}>
          <line x1={cx} y1={towerTop + 20} x2={cx} y2={deckY - 40} stroke={t.steelCable} strokeWidth={5.5} />
          <line x1={cx - 8} y1={towerTop + 20} x2={cx - 8} y2={deckY - 40} stroke={t.outline} strokeWidth={3} opacity={0.7} />
        </g>
      ))}

      {/* Twin front towers */}
      {renderTower(leftTowerX, "L")}
      {renderTower(rightTowerX, "R")}

      {/* Movable central vertical-lift steel truss span */}
      <g transform={`translate(0 ${(-liftOffset).toFixed(2)})`}>
        {/* Roadway deck */}
        <TexOver
          shape={
            <rect
              x={centerX - innerSpanHalf}
              y={roadY - 12}
              width={innerSpanHalf * 2}
              height={30}
              rx={3}
              fill={deckRoad}
              stroke={t.outline}
              strokeWidth={sw}
            />
          }
          layers={["stone", "slab"]}
          seed={23}
        />
        {/* Red overhead truss arch / girder */}
        <path
          d={`M${centerX - innerSpanHalf} ${roadY - 12} L${centerX - innerSpanHalf + 34} ${roadY - 68} L${centerX + innerSpanHalf - 34} ${roadY - 68} L${centerX + innerSpanHalf} ${roadY - 12}`}
          fill="none"
          stroke={t.outline}
          strokeWidth={14}
          strokeLinejoin="round"
        />
        <path
          d={`M${centerX - innerSpanHalf} ${roadY - 12} L${centerX - innerSpanHalf + 34} ${roadY - 68} L${centerX + innerSpanHalf - 34} ${roadY - 68} L${centerX + innerSpanHalf} ${roadY - 12}`}
          fill="none"
          stroke={steelMain}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        {/* Truss diagonals */}
        {Array.from({ length: 6 }, (_, i) => {
          const seg = (innerSpanHalf * 2 - 68) / 6;
          const xA = centerX - innerSpanHalf + 34 + i * seg;
          const xB = xA + seg;
          return (
            <g key={i}>
              <line x1={xA} y1={roadY - 68} x2={xB} y2={roadY - 12} stroke={t.outline} strokeWidth={9} />
              <line x1={xA} y1={roadY - 68} x2={xB} y2={roadY - 12} stroke={steelMain} strokeWidth={5} />
              <line x1={xB} y1={roadY - 68} x2={xA} y2={roadY - 12} stroke={t.outline} strokeWidth={9} />
              <line x1={xB} y1={roadY - 68} x2={xA} y2={roadY - 12} stroke={steelMain} strokeWidth={5} />
            </g>
          );
        })}

        {/* Animated upward directional arrows when showing lift hook */}
        {showLiftArrows && (
          <g opacity={0.9}>
            {[-120, 120].map((dx, i) => {
              const bob = Math.sin(frame * 0.22 + i) * 7;
              const ax = centerX + dx;
              const ay = roadY - 115 + bob;
              return (
                <g key={i} transform={`translate(${ax} ${ay.toFixed(1)})`}>
                  <path
                    d="M0 -34 L22 -6 L9 -6 L9 28 L-9 28 L-9 -6 L-22 -6 Z"
                    fill={t.accent}
                    stroke={t.outline}
                    strokeWidth={4}
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}
          </g>
        )}
      </g>

      {/* Flowing vehicles across the locked bridge (Beat 4) */}
      {showVehicles && (
        <g>
          {[
            { offset: 0, speed: 5.5, color: t.accent, dir: 1 },
            { offset: 420, speed: 4.8, color: t.text, dir: 1 },
            { offset: 820, speed: 5.2, color: t.accent2, dir: -1 },
          ].map((v, i) => {
            const raw = ((frame * v.speed + v.offset) % 1400) - 160;
            const vx = v.dir === 1 ? raw : 1240 - raw;
            return (
              <g key={i} transform={`translate(${vx.toFixed(1)} ${roadY - 28}) scale(${v.dir} 1)`}>
                <rect x={-26} y={-8} width={52} height={18} rx={6} fill={v.color} stroke={t.outline} strokeWidth={3} />
                <path d="M-16 -8 L-9 -20 L11 -20 L18 -8 Z" fill={mixHex(v.color, t.sky, 0.35)} stroke={t.outline} strokeWidth={2.5} strokeLinejoin="round" />
                <circle cx={-14} cy={12} r={6} fill={t.outline} />
                <circle cx={14} cy={12} r={6} fill={t.outline} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};
