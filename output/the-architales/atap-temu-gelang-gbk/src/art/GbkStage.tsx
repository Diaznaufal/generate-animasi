import React from "react";
import { useCurrentFrame } from "remotion";
import { Birds, Motes, Sway, twinkle } from "../kit/cinema/DepthStage";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";

/** Far sky plane (k=40): gradient, sun/moon glow, motivated rays, drifting clouds and birds. */
export const GbkSkyPlane: React.FC<{
  t: Theme;
  mode?: "day" | "tension" | "aha" | "gold";
  sunX?: number;
  sunY?: number;
}> = ({ t, mode = "day", sunX = 880, sunY = 270 }) => {
  const frame = useCurrentFrame();
  const drift1 = (frame * 0.45) % 1480;
  const drift2 = (frame * 0.28 + 560) % 1480;
  const gradId = `gbk-sky-${mode}`;
  const glowId = `gbk-sun-${mode}`;
  const topColor = mode === "tension" ? mixHex(t.sky, t.panel, 0.35) : t.sky;
  const botColor = mode === "aha" ? mixHex(t.horizon, t.sky, 0.42) : t.horizon;
  const rayColor = mode === "aha" ? t.forceTension : t.text;
  const showBirds = mode === "day" || mode === "gold";

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="68%" stopColor={botColor} />
          <stop offset="100%" stopColor={mixHex(botColor, t.ground, 0.18)} />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor={t.accent} stopOpacity={mode === "gold" ? 0.78 : 0.48} />
          <stop offset="55%" stopColor={rayColor} stopOpacity={0.18} />
          <stop offset="100%" stopColor={rayColor} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-320} y={-320} width={1720} height={2560} fill={`url(#${gradId})`} />
      <circle cx={sunX} cy={sunY} r={mode === "gold" ? 360 : 280} fill={`url(#${glowId})`} />
      {(mode === "day" || mode === "gold") && (
        <circle cx={sunX} cy={sunY} r={mode === "gold" ? 68 : 52} fill={t.text} opacity={0.86} />
      )}
      {/* Motivated angled sun / floodlight rays */}
      <g opacity={mode === "gold" ? 0.24 : 0.14}>
        {[-20, -6, 10, 26].map((deg, idx) => (
          <polygon
            key={idx}
            points={`${sunX},${sunY} ${sunX - 180 + deg * 18},${sunY + 1350} ${sunX - 30 + deg * 20},${sunY + 1350}`}
            fill={rayColor}
          />
        ))}
      </g>
      {/* Drifting storybook cloud bands */}
      <g opacity={mode === "tension" ? 0.22 : 0.42}>
        <g transform={`translate(${drift1 - 240} 310)`}>
          <path
            d="M 0 40 Q 48 -10 120 12 Q 178 -18 242 16 Q 300 4 334 42 Z"
            fill={t.text}
          />
        </g>
        <g transform={`translate(${drift2 - 220} 455)`}>
          <path
            d="M 0 34 Q 55 -8 128 8 Q 190 -14 250 18 Q 296 8 320 36 Z"
            fill={t.textSoft}
          />
        </g>
      </g>
      {showBirds && (
        <Birds
          x={-40}
          y={280}
          w={1160}
          h={220}
          count={5}
          size={13}
          color={mixHex(t.panel, t.outline, 0.5)}
          speed={1.35}
          seed={4}
        />
      )}
    </g>
  );
};

/** Far Senayan park foliage and Jakarta skyline (k=5.5 or k=4.0). */
export const SenayanSkylinePlane: React.FC<{
  t: Theme;
  yBase?: number;
  nightLights?: boolean;
}> = ({ t, yBase = 1040, nightLights = false }) => {
  const frame = useCurrentFrame();
  const cityTone = mixHex(t.sky, t.panel, 0.48);
  const farTone = mixHex(t.sky, t.panel, 0.34);
  const foliageTone = mixHex(t.senayanFoliage, t.sky, 0.22);
  const towers = [
    [-120, 210, 96],
    [10, 270, 82],
    [118, 190, 92],
    [245, 310, 74],
    [350, 220, 88],
    [665, 245, 86],
    [778, 325, 76],
    [885, 255, 92],
    [1005, 215, 110],
  ];

  return (
    <g>
      {/* Distant Jakarta buildings */}
      {towers.map(([x, h, w], idx) => (
        <g key={idx}>
          <TexOver
            shape={<rect x={x} y={yBase - h} width={w} height={h + 180} rx={4} fill={idx % 2 === 0 ? cityTone : farTone} />}
            layers={["stucco", "slab"]}
          />
          {nightLights &&
            Array.from({ length: 4 }, (_, r) => (
              <rect
                key={r}
                x={x + 16 + (r % 2) * 32}
                y={yBase - h + 28 + Math.floor(r / 2) * 38}
                width={14}
                height={18}
                rx={2}
                fill={t.accent}
                opacity={0.3 + 0.55 * twinkle(frame, idx * 7 + r)}
              />
            ))}
        </g>
      ))}
      {/* Senayan park greenery canopy along horizon */}
      <g>
        {[-60, 80, 210, 360, 520, 690, 850, 1010, 1140].map((cx, i) => (
          <Foliage key={i} cx={cx} cy={yBase + 10 + (i % 2) * 14} r={66 + (i % 3) * 14} fill={foliageTone} />
        ))}
      </g>
    </g>
  );
};

/** Mid-far stadium bowl & Senayan green football pitch (k=2.2). */
export const StadiumFarBowlPlane: React.FC<{
  t: Theme;
  pitchY?: number;
}> = ({ t, pitchY = 1090 }) => {
  const frame = useCurrentFrame();
  const shimmer = 0.08 + 0.05 * Math.sin(frame * 0.06);

  return (
    <g>
      {/* Far side of the oval GBK roof arc */}
      <path
        d={`M -160 ${pitchY - 190} Q 540 ${pitchY - 315} 1240 ${pitchY - 190} L 1240 ${pitchY - 115} Q 540 ${pitchY - 210} -160 ${pitchY - 115} Z`}
        fill={mixHex(t.steelRoof, t.sky, 0.25)}
        stroke={t.outline}
        strokeWidth={3}
      />
      {/* Far grandstand tiers */}
      <TexOver
        shape={
          <path
            d={`M -160 ${pitchY - 115} Q 540 ${pitchY - 195} 1240 ${pitchY - 115} L 1240 ${pitchY + 25} L -160 ${pitchY + 25} Z`}
            fill={mixHex(t.concreteLight, t.panel, 0.28)}
          />
        }
        layers={["plaster", "slab"]}
      />
      {/* Far red spectator seat bands */}
      {[0, 1, 2].map((row) => (
        <path
          key={row}
          d={`M -120 ${pitchY - 82 + row * 28} Q 540 ${pitchY - 148 + row * 26} 1200 ${pitchY - 82 + row * 28}`}
          fill="none"
          stroke={mixHex(t.seatRed, t.sky, 0.25)}
          strokeWidth={11}
          opacity={0.78}
        />
      ))}
      {/* Green football pitch with mowed stripes */}
      <TexOver
        shape={<rect x={-220} y={pitchY} width={1520} height={420} fill={t.pitchGreen} />}
        layers={["grass", "patches"]}
      />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={-180 + i * 124}
          y={pitchY}
          width={62}
          height={420}
          fill={t.pitchStripe}
          opacity={0.34}
        />
      ))}
      {/* Crisp white football pitch center circle & lines */}
      <ellipse
        cx={540}
        cy={pitchY + 125}
        rx={190}
        ry={44}
        fill="none"
        stroke={t.text}
        strokeWidth={4}
        opacity={0.72}
      />
      <line x1={540} y1={pitchY + 10} x2={540} y2={pitchY + 280} stroke={t.text} strokeWidth={4} opacity={0.68} />
      {/* Subtle sunlight shimmer across pitch */}
      <rect x={-200} y={pitchY} width={1480} height={120} fill={t.accent} opacity={shimmer} />
    </g>
  );
};

/** Mid-far Senayan park lawn & plaza concourse for exterior S05 sunset vista (k=2.2). */
export const SenayanParkMidPlane: React.FC<{
  t: Theme;
  groundY?: number;
}> = ({ t, groundY = 1095 }) => {
  return (
    <g>
      <TexOver
        shape={<rect x={-240} y={groundY} width={1560} height={520} fill={mixHex(t.senayanFoliage, t.ground, 0.25)} />}
        layers={["grass", "patches"]}
      />
      {/* Concentric Senayan stone ring road & plaza promenade */}
      <TexOver
        shape={<ellipse cx={540} cy={groundY + 110} rx={680} ry={175} fill={mixHex(t.ground, t.concreteLight, 0.35)} />}
        layers={["stone", "patches"]}
      />
      <ellipse
        cx={540}
        cy={groundY + 110}
        rx={610}
        ry={148}
        fill="none"
        stroke={t.accent}
        strokeWidth={4}
        opacity={0.45}
      />
    </g>
  );
};

/** Set B mid-back colonnade with real open bays for dolly-zoom swell (k=1.35). */
export const CutawayColonnadeBackPlane: React.FC<{
  t: Theme;
  yFloor?: number;
}> = ({ t, yFloor = 1380 }) => {
  const colColor = mixHex(t.concreteLight, t.panel, 0.35);
  const beamColor = mixHex(t.steelTruss, t.panel, 0.2);

  return (
    <g>
      {/* Upper structural ring beam */}
      <TexOver
        shape={<rect x={-160} y={420} width={1400} height={54} fill={beamColor} />}
        layers={["slab"]}
      />
      {/* Spaced outer colonnade piers leaving wide real openings to far Senayan plane */}
      {[-80, 120, 320, 520, 720, 920, 1120].map((x, idx) => (
        <g key={idx}>
          <TexOver
            shape={<rect x={x} y={465} width={44} height={yFloor - 465} fill={colColor} />}
            layers={["plaster", "stucco", "slab"]}
          />
          {/* Angled diagonal brace in upper bay */}
          <line x1={x + 22} y1={520} x2={x + 110} y2={465} stroke={beamColor} strokeWidth={8} opacity={0.68} />
        </g>
      ))}
      {/* Lower concourse slab */}
      <TexOver
        shape={<rect x={-180} y={yFloor - 30} width={1440} height={260} fill={mixHex(t.ground, t.panel, 0.35)} />}
        layers={["stone", "patches"]}
      />
      <Motes x={80} y={420} w={920} h={760} count={22} color={t.text} size={3.6} opacity={0.45} />
    </g>
  );
};

/** Foreground plane (k=0.62): fills lower third cleanly outside caption band (y ~ 1344) with wall, floor, wood, fabric & grass. */
export const StadiumForegroundPlane: React.FC<{
  t: Theme;
  variant?: "tribune" | "cutaway" | "plaza";
}> = ({ t, variant = "tribune" }) => {
  const railColor = mixHex(t.concreteLight, t.panel, 0.25);
  const floorColor = mixHex(t.ground, t.panel, 0.22);
  const woodColor = mixHex(t.structure, t.ground, 0.35);
  const flagColor = t.accent2;

  return (
    <g>
      {/* Stone plaza / tribune deck floor filling bottom third (y >= 1560) */}
      <TexOver
        shape={<rect x={-260} y={1595} width={1600} height={460} fill={floorColor} />}
        layers={["stone", "patches"]}
      />
      {/* Concrete parapet wall strip */}
      <TexOver
        shape={<rect x={-240} y={1545} width={1560} height={62} rx={8} fill={railColor} />}
        layers={["plaster", "slab"]}
      />
      {/* Classic wooden tribune bench / scaffolding plank (left-bottom) */}
      <TexOver
        shape={<rect x={-120} y={1635} width={470} height={58} rx={10} fill={woodColor} />}
        layers={["wood", "woodV"]}
      />
      <TexOver
        shape={<rect x={710} y={1642} width={450} height={54} rx={10} fill={woodColor} />}
        layers={["wood"]}
      />
      {/* Waving fabric spectator pennant / banner (satisfies required fabric surface) */}
      {variant !== "cutaway" && (
        <Sway x={170} y={1560} amp={4.5} period={72} seed={3}>
          <rect x={165} y={1455} width={10} height={150} rx={4} fill={t.steelDark} />
          <TexOver
            shape={
              <path
                d="M 174 1462 Q 245 1448 310 1474 Q 252 1510 174 1528 Z"
                fill={flagColor}
              />
            }
            layers={["fabric"]}
          />
        </Sway>
      )}
      {/* Foreground Senayan greenery framing bottom corners */}
      <GrassTuft x={60} y={1870} width={220} height={160} fill={t.senayanFoliage} />
      <GrassTuft x={990} y={1875} width={230} height={170} fill={t.senayanFoliage} />
      <GrassTuft x={540} y={1910} width={190} height={135} fill={mixHex(t.senayanFoliage, t.panel, 0.2)} />
    </g>
  );
};
