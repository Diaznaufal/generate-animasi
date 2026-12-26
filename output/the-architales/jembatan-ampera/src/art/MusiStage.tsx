import React from "react";
import { useCurrentFrame } from "remotion";
import { Glow, Rays } from "../kit/cinema/Cinema";
import { Birds, Sway } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

const W = 1080;

/** Plane k=40: Tropical sky gradient, sun glow, god rays, drifting clouds, and river birds. */
export const MusiSkyPlane: React.FC<{
  t: Theme;
  sunX?: number;
  sunY?: number;
  rayAngle?: number;
  rayIntensity?: number;
  sunset?: boolean;
}> = ({ t, sunX = 880, sunY = 300, rayAngle = 128, rayIntensity = 0.34, sunset = false }) => {
  const frame = useCurrentFrame();
  const gid = sunset ? "musi-sky-gold" : "musi-sky-day";
  const cloudDrift = frame * 0.45;
  const sunColor = mixHex(t.horizon, t.text, 0.55);

  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.sky} />
          <stop offset="68%" stopColor={mixHex(t.sky, t.horizon, 0.52)} />
          <stop offset="100%" stopColor={t.horizon} />
        </linearGradient>
      </defs>
      <rect x={-900} y={-700} width={W + 1800} height={2800} fill={`url(#${gid})`} />

      {/* Sun disc + motivated glow + god rays */}
      <circle cx={sunX} cy={sunY} r={sunset ? 115 : 74} fill={sunColor} opacity={sunset ? 0.92 : 0.85} />
      <Glow light={{ x: sunX, y: sunY, radius: sunset ? 420 : 320, color: sunColor, intensity: sunset ? 0.72 : 0.55 }} frame={frame} index={1} />
      <Rays
        ray={{
          x: sunX,
          y: sunY,
          angle: rayAngle,
          length: 1350,
          spread: sunset ? 38 : 30,
          count: 5,
          color: sunColor,
          intensity: rayIntensity,
        }}
        frame={frame}
        index={2}
      />

      {/* Soft storybook cloud bands */}
      {[
        { x: 180, y: 290, s: 1.0, sp: 1.0 },
        { x: 640, y: 390, s: 0.82, sp: 0.7 },
        { x: 1020, y: 250, s: 1.15, sp: 1.2 },
        { x: -160, y: 420, s: 0.9, sp: 0.85 },
      ].map((c, i) => {
        const cx = ((c.x + cloudDrift * c.sp + 400) % 1900) - 400;
        return (
          <g key={i} transform={`translate(${cx.toFixed(1)} ${c.y}) scale(${c.s})`} opacity={sunset ? 0.55 : 0.72}>
            <ellipse cx={0} cy={0} rx={110} ry={34} fill={t.text} />
            <ellipse cx={-52} cy={12} rx={68} ry={24} fill={t.text} />
            <ellipse cx={58} cy={10} rx={72} ry={22} fill={t.text} />
          </g>
        );
      })}

      <Birds x={-120} y={240} w={1320} h={280} count={5} size={15} color={mixHex(t.panel, t.outline, 0.5)} speed={1.5} seed={11} />
    </g>
  );
};

/** Plane k=5.5: Distant Palembang Seberang Ilir / Ulu skyline & riverside foliage. */
export const PalembangHorizonPlane: React.FC<{ t: Theme; yBase?: number }> = ({ t, yBase = 995 }) => {
  const wallFill = mixHex(t.wall, t.horizon, 0.35);
  const roofFill = mixHex(t.structure, t.amperaRedDark, 0.45);
  const farHill = mixHex(t.riverFoliage, t.sky, 0.38);

  const buildings = [
    { x: -240, w: 120, h: 110, limas: true },
    { x: -100, w: 92, h: 86, limas: false },
    { x: 10, w: 135, h: 128, limas: true },
    { x: 170, w: 96, h: 92, limas: false },
    { x: 300, w: 115, h: 105, limas: false },
    { x: 640, w: 120, h: 104, limas: true },
    { x: 780, w: 105, h: 122, limas: false },
    { x: 910, w: 140, h: 98, limas: true },
    { x: 1070, w: 110, h: 116, limas: false },
    { x: 1200, w: 130, h: 92, limas: true },
  ];

  return (
    <g>
      {/* Distant riverbank ridge */}
      <TexOver
        shape={<path d={`M-600 ${yBase + 60} Q 150 ${yBase - 35} 540 ${yBase - 12} T 1680 ${yBase + 40} L 1680 ${yBase + 260} L -600 ${yBase + 260} Z`} fill={farHill} />}
        layers={["patches", "leaf"]}
        line={false}
      />

      {/* Palembang skyline buildings with plaster/stucco texture */}
      {buildings.map((b, i) => (
        <g key={i}>
          <TexOver
            shape={
              <rect
                x={b.x}
                y={yBase - b.h}
                width={b.w}
                height={b.h + 24}
                rx={4}
                fill={wallFill}
                stroke={t.outline}
                strokeWidth={2.5}
              />
            }
            layers={["stucco", "slab"]}
            seed={i + 3}
          />
          {b.limas ? (
            <path
              d={`M${b.x - 10} ${yBase - b.h + 2} L${b.x + b.w * 0.25} ${yBase - b.h - 32} L${b.x + b.w * 0.75} ${yBase - b.h - 32} L${b.x + b.w + 10} ${yBase - b.h + 2} Z`}
              fill={roofFill}
              stroke={t.outline}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          ) : (
            <rect x={b.x - 4} y={yBase - b.h - 10} width={b.w + 8} height={14} rx={3} fill={roofFill} stroke={t.outline} strokeWidth={2.2} />
          )}
        </g>
      ))}

      {/* Riverside tree crowns */}
      {[
        { cx: -150, cy: yBase - 18, r: 44 },
        { cx: 148, cy: yBase - 14, r: 38 },
        { cx: 435, cy: yBase - 10, r: 34 },
        { cx: 760, cy: yBase - 16, r: 42 },
        { cx: 1055, cy: yBase - 18, r: 46 },
      ].map((tr, i) => (
        <Foliage key={i} cx={tr.cx} cy={tr.cy} r={tr.r} fill={t.riverFoliage} stroke={t.outline} strokeWidth={2.5} seed={i + 20} />
      ))}
    </g>
  );
};

/** Plane k=2.2: Sungai Musi water surface with animated ripples, reflections, and wooden ketek boat. */
export const MusiWaterPlane: React.FC<{ t: Theme; waterTop?: number; showBoat?: boolean; golden?: boolean }> = ({
  t,
  waterTop = 1005,
  showBoat = true,
  golden = false,
}) => {
  const frame = useCurrentFrame();
  const boatX = 110 + ((frame * 1.45) % 1060);
  const boatBob = Math.sin(frame * 0.14) * 3.5;
  const waterTopColor = golden ? mixHex(t.musiWater, t.accent, 0.32) : t.musiWater;
  const waterBottomColor = golden ? mixHex(t.musiWaterDeep, t.structure, 0.25) : t.musiWaterDeep;
  const rippleColor = golden ? t.accent : mixHex(t.horizon, t.text, 0.45);

  return (
    <g>
      <defs>
        <linearGradient id={golden ? "musi-water-gold" : "musi-water-day"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={waterTopColor} />
          <stop offset="100%" stopColor={waterBottomColor} />
        </linearGradient>
      </defs>
      <rect x={-700} y={waterTop} width={W + 1400} height={1200} fill={`url(#${golden ? "musi-water-gold" : "musi-water-day"})`} />

      {/* Subtle animated water ripples */}
      {Array.from({ length: 14 }, (_, i) => {
        const y = waterTop + 26 + i * 34;
        const w = 120 + (i % 4) * 55;
        const baseX = ((i * 213 + frame * (0.9 + (i % 3) * 0.35)) % 1560) - 240;
        return (
          <path
            key={i}
            d={`M${baseX.toFixed(1)} ${y} q${w * 0.25} -5 ${w * 0.5} 0 t${w * 0.5} 0`}
            fill="none"
            stroke={rippleColor}
            strokeWidth={3.5}
            strokeLinecap="round"
            opacity={golden ? 0.52 : 0.34}
          />
        );
      })}

      {/* Traditional wooden ketek boat gliding along Sungai Musi */}
      {showBoat && (
        <g transform={`translate(${boatX.toFixed(1)} ${(waterTop + 88 + boatBob).toFixed(1)})`}>
          <TexOver
            shape={<path d="M-58 0 L58 0 L42 22 L-44 22 Z" fill={t.floor} stroke={t.outline} strokeWidth={3} strokeLinejoin="round" />}
            layers={["wood", "slab"]}
            seed={9}
          />
          <TexOver
            shape={<path d="M-24 -24 L26 -24 L32 0 L-28 0 Z" fill={t.accent2} stroke={t.outline} strokeWidth={2.5} strokeLinejoin="round" />}
            layers={["fabric"]}
            seed={10}
          />
          <path d="M-64 22 Q0 28 64 22" fill="none" stroke={rippleColor} strokeWidth={3} opacity={0.65} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Plane k=0.62: Foreground wooden/stone Sungai Musi dock, fabric canopy pennant, and swaying riverbank grass. */
export const MusiForegroundDockPlane: React.FC<{ t: Theme }> = ({ t }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.08) * 14;
  const dockY = 1495;

  return (
    <g>
      {/* Stone embankment base + wooden dock planks filling lower third cleanly below captions */}
      <TexOver
        shape={<rect x={-320} y={dockY + 46} width={W + 640} height={600} fill={t.ground} stroke={t.outline} strokeWidth={t.strokeEnvironment} />}
        layers={["stone", "patches", "sand"]}
        seed={31}
      />
      <TexOver
        shape={<rect x={-320} y={dockY} width={W + 640} height={62} rx={6} fill={t.floor} stroke={t.outline} strokeWidth={t.strokeEnvironment} />}
        layers={["wood", "slab"]}
        seed={32}
      />

      {/* Mooring bollards */}
      {[120, 960].map((bx, i) => (
        <g key={i}>
          <TexOver
            shape={<rect x={bx - 18} y={dockY - 52} width={36} height={60} rx={8} fill={mixHex(t.ground, t.panel, 0.4)} stroke={t.outline} strokeWidth={4} />}
            layers={["woodV", "slab"]}
            seed={40 + i}
          />
          <rect x={bx - 24} y={dockY - 60} width={48} height={14} rx={6} fill={t.accent} stroke={t.outline} strokeWidth={3.5} />
        </g>
      ))}

      {/* Small riverside fabric awning / pennant on far left edge (satisfies fabric texture surface) */}
      <Sway x={-20} y={dockY - 40} amp={2.2} period={75} seed={5}>
        <TexOver
          shape={<path d={`M-160 ${dockY - 120} L95 ${dockY - 76} L76 ${dockY - 22} L-160 ${dockY - 48} Z`} fill={t.accent2} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />}
          layers={["fabric", "under"]}
          seed={45}
        />
      </Sway>

      {/* Swaying riverbank grass tufts framing left and right corners */}
      <GrassTuft x={45} y={dockY + 55} fill={t.riverFoliage} stroke={t.outline} strokeWidth={4} blades={6} width={220} height={165} sway={sway} seed={1} />
      <GrassTuft x={1035} y={dockY + 50} fill={t.riverFoliage} stroke={t.outline} strokeWidth={4} blades={6} width={230} height={175} sway={-sway * 0.85} seed={2} />
    </g>
  );
};
