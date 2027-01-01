import React from "react";
import { Easing, interpolate } from "remotion";
import { TexOver, GrassTuft, Foliage } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";
import { Outlined, type FigureTheme } from "./Kit";

/** Yellow tailor measuring tape draped around Bu Lastri's neck (used via Figure `pin`). */
export const MeasuringTapeNeck: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    <path
      d="M -22 -474 Q -26 -410 -18 -342 M 22 -474 Q 26 -410 18 -348"
      fill="none"
      stroke={t.tapeYellow}
      strokeWidth={11}
      strokeLinecap="round"
    />
    <path
      d="M -22 -474 Q -26 -410 -18 -342 M 22 -474 Q 26 -410 18 -348"
      fill="none"
      stroke={t.outline}
      strokeWidth={2.2}
      strokeDasharray="4 9"
      strokeLinecap="round"
    />
  </g>
);

/** Wooden chest filled with red-and-white uniform fabric scraps (or fresh fabric rolls in payoff). */
export const ScrapChest: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  lidOpen?: number;
  mode?: "scraps" | "dim" | "newRolls";
}> = ({ t, x, y, scale = 1, lidOpen = 1, mode = "scraps" }) => {
  const redMain = mode === "dim" ? mixHex(t.scrapRed, t.panel, 0.35) : t.scrapRed;
  const redDeep = mode === "dim" ? mixHex(t.scrapRedDark, t.panel, 0.35) : t.scrapRedDark;
  const whiteMain = mode === "dim" ? mixHex(t.scrapWhite, t.panel, 0.25) : t.scrapWhite;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Soft floor shadow */}
      <ellipse cx={0} cy={46} rx={96} ry={16} fill={t.panel} opacity={0.28} />

      {/* Back inner wall when open */}
      <rect x={-82} y={-44} width={164} height={42} rx={6} fill={t.chestWoodDark} stroke={t.outline} strokeWidth={4} />

      {/* Contents inside chest */}
      {mode === "newRolls" ? (
        <g>
          {/* Fresh vibrant fabric rolls neatly stacked */}
          {[
            { cx: -46, cy: -36, fill: t.scrapRed, core: t.gownCream },
            { cx: -12, cy: -42, fill: t.scrapWhite, core: t.chestWood },
            { cx: 22, cy: -38, fill: t.uniformOffice, core: t.gownCream },
            { cx: 52, cy: -34, fill: t.uniformKhaki, core: t.chestWoodDark },
          ].map((r, i) => (
            <g key={i} transform={`translate(${r.cx} ${r.cy}) rotate(${(i - 1.5) * 4})`}>
              <TexOver
                shape={<rect x={-18} y={-28} width={36} height={52} rx={12} fill={r.fill} stroke={t.outline} strokeWidth={3.5} />}
                layers={["fabric", "slab"]}
              />
              <ellipse cx={0} cy={-26} rx={16} ry={6} fill={mixHex(r.fill, t.text, 0.25)} stroke={t.outline} strokeWidth={3} />
              <ellipse cx={0} cy={-26} rx={6} ry={2.5} fill={r.core} />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {/* Folded & layered red-and-white uniform scraps */}
          <TexOver
            shape={
              <path
                d="M -70 -26 Q -55 -56 -24 -44 Q 0 -64 34 -46 Q 64 -58 72 -24 Z"
                fill={whiteMain}
                stroke={t.outline}
                strokeWidth={3.5}
              />
            }
            layers={["fabric"]}
          />
          <TexOver
            shape={
              <path
                d="M -58 -22 Q -38 -48 -6 -34 Q 18 -56 54 -36 L 64 -18 L -64 -18 Z"
                fill={redMain}
                stroke={t.outline}
                strokeWidth={3.5}
              />
            }
            layers={["fabric"]}
          />
          {/* Draping corner scraps over chest rim */}
          <path
            d="M -52 -24 L -34 -24 L -40 4 L -58 -2 Z"
            fill={whiteMain}
            stroke={t.outline}
            strokeWidth={3}
          />
          <path
            d="M 28 -24 L 50 -24 L 54 6 L 34 10 Z"
            fill={redDeep}
            stroke={t.outline}
            strokeWidth={3}
          />
        </g>
      )}

      {/* Hinged chest lid resting neatly open behind the rim */}
      {lidOpen > 0.1 ? (
        <g opacity={Math.min(1, lidOpen * 1.4)}>
          <TexOver
            shape={
              <rect
                x={-84}
                y={-44 - lidOpen * 22}
                width={168}
                height={20}
                rx={5}
                fill={t.chestWoodDark}
                stroke={t.outline}
                strokeWidth={3.8}
              />
            }
            layers={["wood"]}
          />
        </g>
      ) : null}

      {/* Chest wooden front body */}
      <TexOver
        shape={<rect x={-86} y={-24} width={172} height={68} rx={8} fill={t.chestWood} stroke={t.outline} strokeWidth={4.5} />}
        layers={["wood", "slab"]}
      />
      {/* Plank seam & brass corner straps */}
      <line x1={-84} y1={10} x2={84} y2={10} stroke={t.chestWoodDark} strokeWidth={3.5} />
      <rect x={-86} y={-24} width={16} height={68} rx={4} fill={t.chestWoodDark} stroke={t.outline} strokeWidth={3} />
      <rect x={70} y={-24} width={16} height={68} rx={4} fill={t.chestWoodDark} stroke={t.outline} strokeWidth={3} />
      <rect x={-14} y={-22} width={28} height={18} rx={4} fill={t.sewingGoldTrim} stroke={t.outline} strokeWidth={3} />
      <circle cx={0} cy={-13} r={3.5} fill={t.outline} />
    </g>
  );
};

/** Vintage black-and-gold treadle sewing machine on a wooden table, with optional cloth cover. */
export const VintageSewingMachine: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  wheelDeg?: number;
  needleLift?: number;
  coverProgress?: number;
}> = ({ t, x, y, scale = 1, wheelDeg = 0, needleLift = 0, coverProgress = 0 }) => {
  const coverH = interpolate(coverProgress, [0, 1], [0, 154], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Wooden table legs & treadle frame */}
      <rect x={-165} y={14} width={18} height={168} rx={4} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
      <rect x={147} y={14} width={18} height={168} rx={4} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4} />
      {/* Iron treadle pedal bar */}
      <line x1={-148} y1={146} x2={148} y2={146} stroke={t.sewingCastIron} strokeWidth={7} />
      <rect x={-46} y={136} width={92} height={18} rx={6} fill={t.sewingCastIron} stroke={t.outline} strokeWidth={3.5} />

      {/* Wooden tabletop */}
      <TexOver
        shape={<rect x={-190} y={-8} width={380} height={28} rx={7} fill={t.kioskWood} stroke={t.outline} strokeWidth={4.5} />}
        layers={["wood", "slab"]}
      />
      {/* Side drawer */}
      <TexOver
        shape={<rect x={-152} y={20} width={88} height={42} rx={5} fill={t.chestWood} stroke={t.outline} strokeWidth={3.5} />}
        layers={["wood"]}
      />
      <circle cx={-108} cy={41} r={5} fill={t.sewingGoldTrim} stroke={t.outline} strokeWidth={2.5} />

      {/* Vintage black cast-iron sewing machine head */}
      <rect x={-94} y={-24} width={194} height={18} rx={5} fill={t.sewingCastIron} stroke={t.outline} strokeWidth={4} />
      <path
        d="M 52 -24 L 84 -24 L 84 -108 Q 84 -128 60 -128 L -58 -128 Q -78 -128 -78 -106 L -78 -62 L -52 -62 L -52 -96 L 46 -96 L 46 -24 Z"
        fill={t.sewingCastIron}
        stroke={t.outline}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      {/* Classic gold filigree accent */}
      <path d="M 62 -44 L 62 -106 L -34 -106" fill="none" stroke={t.sewingGoldTrim} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={62} cy={-110} r={5} fill={t.sewingGoldTrim} />

      {/* Needle bar moving up/down */}
      <line x1={-65} y1={-62} x2={-65} y2={-30 - needleLift * 14} stroke={t.scissorsSteel} strokeWidth={4} strokeLinecap="round" />
      <rect x={-72} y={-34} width={16} height={6} rx={2} fill={t.scissorsSteel} stroke={t.outline} strokeWidth={2} />

      {/* Spool pin on top */}
      <rect x={28} y={-152} width={18} height={24} rx={3} fill={t.threadSpoolRed} stroke={t.outline} strokeWidth={3} />

      {/* Hand wheel on the right */}
      <g transform={`translate(94 -94) rotate(${wheelDeg})`}>
        <circle r={26} fill={t.scissorsSteel} stroke={t.outline} strokeWidth={4} />
        <circle r={12} fill={t.sewingCastIron} stroke={t.outline} strokeWidth={3} />
        <line x1={-22} y1={0} x2={22} y2={0} stroke={t.outline} strokeWidth={3} />
        <line x1={0} y1={-22} x2={0} y2={22} stroke={t.outline} strokeWidth={3} />
      </g>

      {/* Dust cover cloth draped over machine (Scene 4) */}
      {coverProgress > 0.01 ? (
        <g opacity={Math.min(1, coverProgress * 2.5)}>
          <TexOver
            shape={
              <path
                d={`M -104 ${-156 + (154 - coverH) * 0.25} Q 0 ${-166 + (154 - coverH) * 0.25} 118 ${-156 + (154 - coverH) * 0.25} L 124 ${-156 + coverH} Q 54 ${-146 + coverH} 0 ${-152 + coverH} Q -54 ${-144 + coverH} -112 ${-156 + coverH} Z`}
                fill={t.dustCoverCloth}
                stroke={t.outline}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            }
            layers={["fabric", "slab"]}
          />
          <path
            d={`M -36 ${-144 + (154 - coverH) * 0.25} Q -30 ${-152 + coverH * 0.6} -42 ${-158 + coverH}`}
            fill="none"
            stroke={mixHex(t.dustCoverCloth, t.outline, 0.28)}
            strokeWidth={3}
          />
          <path
            d={`M 42 ${-144 + (154 - coverH) * 0.25} Q 48 ${-152 + coverH * 0.6} 38 ${-158 + coverH}`}
            fill="none"
            stroke={mixHex(t.dustCoverCloth, t.outline, 0.28)}
            strokeWidth={3}
          />
        </g>
      ) : null}
    </g>
  );
};

/** Sleek modern white-and-teal electric sewing machine brought by alumni in Scene 5. */
export const NewSewingMachine: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-96} y={-22} width={196} height={24} rx={8} fill={t.sewingNewWhite} stroke={t.outline} strokeWidth={4} />
    <path
      d="M 42 -22 L 94 -22 L 94 -116 Q 94 -132 76 -132 L -68 -132 Q -86 -132 -86 -112 L -86 -66 L -48 -66 L -48 -92 L 42 -92 Z"
      fill={t.sewingNewWhite}
      stroke={t.outline}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <rect x={-26} y={-122} width={96} height={22} rx={6} fill={t.sewingNewAccent} stroke={t.outline} strokeWidth={3} />
    <circle cx={68} cy={-56} r={11} fill={t.accent} stroke={t.outline} strokeWidth={3} />
    <circle cx={68} cy={-86} r={8} fill={t.sewingNewAccent} stroke={t.outline} strokeWidth={2.5} />
    <line x1={-66} y1={-66} x2={-66} y2={-30} stroke={t.scissorsSteel} strokeWidth={3.5} />
    <rect x={32} y={-152} width={16} height={20} rx={3} fill={t.scrapRed} stroke={t.outline} strokeWidth={2.5} />
  </g>
);

/** Folded or held red-and-white school uniform garment (torn vs neatly mended). */
export const SchoolUniformGarment: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  state: "torn" | "mended";
}> = ({ t, x, y, scale = 1, state }) => {
  const shirtFill = state === "torn" ? t.scrapWhiteWorn : t.scrapWhite;
  const skirtFill = state === "torn" ? t.scrapRedDark : t.scrapRed;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Shirt */}
      <path
        d="M -38 -42 L -16 -52 L 16 -52 L 38 -42 L 48 -14 L 30 -8 L 24 -22 L 24 8 L -24 8 L -24 -22 L -30 -8 L -48 -14 Z"
        fill={shirtFill}
        stroke={t.outline}
        strokeWidth={3.8}
        strokeLinejoin="round"
      />
      {/* Red tie/collar detail */}
      <path d="M -12 -52 L 0 -36 L 12 -52" fill="none" stroke={t.outline} strokeWidth={3} />
      <polygon points="-5,-38 5,-38 3,-10 0,-4 -3,-10" fill={skirtFill} stroke={t.outline} strokeWidth={2} />
      {/* Red skirt/shorts below */}
      <path
        d={
          state === "torn"
            ? "M -24 8 L 24 8 L 32 48 L 12 42 L 4 50 L -10 40 L -22 48 L -32 44 Z"
            : "M -24 8 L 24 8 L 34 52 L -34 52 Z"
        }
        fill={skirtFill}
        stroke={t.outline}
        strokeWidth={3.8}
        strokeLinejoin="round"
      />
      {state === "mended" ? (
        <>
          {/* Clean stitched hem extension line */}
          <line x1={-31} y1={38} x2={31} y2={38} stroke={t.scrapWhite} strokeWidth={2.5} strokeDasharray="5 5" />
          {/* Fresh sparkle */}
          <path d="M 46 -46 L 50 -36 L 60 -32 L 50 -28 L 46 -18 L 42 -28 L 32 -32 L 42 -36 Z" fill={t.accent} />
        </>
      ) : (
        <path d="M -14 26 L -4 34 M -2 24 L -12 34" stroke={t.outline} strokeWidth={2.5} strokeLinecap="round" />
      )}
    </g>
  );
};

/** Wall thread spool rack: full colorful spools in morning vs only 2 spools left in Scene 3. */
export const ThreadSpoolRack: React.FC<{
  t: Theme;
  ft: FigureTheme;
  x: number;
  y: number;
  mode: "full" | "two";
  showCount?: boolean;
}> = ({ t, ft, x, y, mode, showCount = false }) => {
  const fullColors = [
    t.threadSpoolRed,
    t.threadSpoolBlue,
    t.accent,
    t.scrapWhite,
    t.lastriBlouse,
    t.gownRose,
    t.accent2,
    t.uniformKhaki,
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      <TexOver
        shape={<rect x={-94} y={-54} width={188} height={108} rx={8} fill={t.chestWood} stroke={t.outline} strokeWidth={4} />}
        layers={["wood"]}
      />
      {/* Two horizontal wooden pegs rails */}
      <rect x={-84} y={-10} width={168} height={10} rx={3} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={2.5} />
      <rect x={-84} y={36} width={168} height={10} rx={3} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={2.5} />

      {mode === "full" ? (
        fullColors.map((col, idx) => {
          const row = idx < 4 ? 0 : 1;
          const colIdx = idx % 4;
          const sx = -62 + colIdx * 41;
          const sy = row === 0 ? -38 : 8;
          return (
            <g key={idx} transform={`translate(${sx} ${sy})`}>
              <rect x={-11} y={0} width={22} height={26} rx={4} fill={col} stroke={t.outline} strokeWidth={3} />
              <line x1={-13} y1={2} x2={13} y2={2} stroke={t.kioskWoodDark} strokeWidth={4} strokeLinecap="round" />
              <line x1={-13} y1={24} x2={13} y2={24} stroke={t.kioskWoodDark} strokeWidth={4} strokeLinecap="round" />
            </g>
          );
        })
      ) : (
        <>
          {/* Empty wooden pegs */}
          {[-62, -21, 20, 61].map((px, i) => (
            <React.Fragment key={i}>
              <line x1={px} y1={-32} x2={px} y2={-10} stroke={t.kioskWoodDark} strokeWidth={4} strokeLinecap="round" />
              {i >= 2 ? <line x1={px} y1={14} x2={px} y2={36} stroke={t.kioskWoodDark} strokeWidth={4} strokeLinecap="round" /> : null}
            </React.Fragment>
          ))}
          {/* Only 2 spools remaining on bottom-left pegs */}
          {[
            { px: -62, col: t.threadSpoolRed },
            { px: -21, col: t.threadSpoolBlue },
          ].map((sp, i) => (
            <g key={i} transform={`translate(${sp.px} 8)`}>
              <rect x={-11} y={0} width={22} height={26} rx={4} fill={sp.col} stroke={t.outline} strokeWidth={3.2} />
              <line x1={-13} y1={2} x2={13} y2={2} stroke={t.kioskWoodDark} strokeWidth={4} strokeLinecap="round" />
              <line x1={-13} y1={24} x2={13} y2={24} stroke={t.kioskWoodDark} strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          {showCount ? <Outlined t={ft} x={52} y={24} size={46} text="2" color={t.accent} /> : null}
        </>
      )}
    </g>
  );
};

/** Wall clock showing 07.00 with ticking second hand (untextured text). */
export const WallClock0700: React.FC<{ t: Theme; ft: FigureTheme; x: number; y: number; tickDeg: number }> = ({
  t,
  ft,
  x,
  y,
  tickDeg,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={54} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={4.5} />
    <circle r={44} fill={t.text} stroke={t.outline} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={Math.sin(a) * 32}
          y1={-Math.cos(a) * 32}
          x2={Math.sin(a) * 39}
          y2={-Math.cos(a) * 39}
          stroke={t.panel}
          strokeWidth={i % 3 === 0 ? 3.5 : 2}
          strokeLinecap="round"
        />
      );
    })}
    {/* Hour hand at 7 o'clock, minute hand at 12 */}
    <line x1={0} y1={0} x2={-13} y2={22} stroke={t.outline} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-30} stroke={t.outline} strokeWidth={3.5} strokeLinecap="round" />
    <line
      x1={0}
      y1={0}
      x2={Math.sin((tickDeg * Math.PI) / 180) * 34}
      y2={-Math.cos((tickDeg * Math.PI) / 180) * 34}
      stroke={t.scrapRed}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <circle r={4.5} fill={t.outline} />
    <Outlined t={ft} x={0} y={84} size={34} text="07.00" color={t.accent} />
  </g>
);

/** Crisp metallic tailor scissors with opening/closing blade animation. */
export const TailorScissors: React.FC<{ t: Theme; x: number; y: number; open?: number; scale?: number }> = ({
  t,
  x,
  y,
  open = 0.4,
  scale = 1,
}) => {
  const ang = 8 + open * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform={`rotate(${-ang})`}>
        <path d="M -4 -4 L 48 -8 L 54 -2 L -4 3 Z" fill={t.scissorsSteel} stroke={t.outline} strokeWidth={2.8} />
        <ellipse cx={-20} cy={-10} rx={14} ry={9} fill="none" stroke={t.outline} strokeWidth={5} />
      </g>
      <g transform={`rotate(${ang})`}>
        <path d="M -4 4 L 48 8 L 54 2 L -4 -3 Z" fill={t.scissorsSteel} stroke={t.outline} strokeWidth={2.8} />
        <ellipse cx={-20} cy={10} rx={14} ry={9} fill="none" stroke={t.outline} strokeWidth={5} />
      </g>
      <circle r={4} fill={t.sewingGoldTrim} stroke={t.outline} strokeWidth={2} />
    </g>
  );
};

/** Neighboring modern party-gown boutique facade (left side of Scene 1). */
export const PartyGownBoutique: React.FC<{ t: Theme; x: number; y: number; shimmer: number }> = ({ t, x, y, shimmer }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Building facade */}
    <TexOver
      shape={<rect x={-230} y={-410} width={450} height={620} rx={10} fill={t.marketWall} stroke={t.outline} strokeWidth={5} />}
      layers={["stucco", "slab"]}
    />
    {/* Awning */}
    <TexOver
      shape={<path d="M -242 -360 L 232 -360 L 246 -295 L -254 -295 Z" fill={t.modernShopFrame} stroke={t.outline} strokeWidth={4.5} />}
      layers={["fabric", "under"]}
    />
    {/* Showcase window frame & glass */}
    <rect x={-202} y={-270} width={394} height={410} rx={8} fill={t.modernShopGlass} stroke={t.modernShopFrame} strokeWidth={12} />
    <rect x={-202} y={-270} width={394} height={410} rx={8} fill="none" stroke={t.outline} strokeWidth={4} />

    {/* Two party gowns on mannequins inside showcase */}
    {[
      { mx: -82, col: t.gownRose, trim: t.gownCream },
      { mx: 74, col: t.gownCream, trim: t.accent },
    ].map((g, i) => (
      <g key={i} transform={`translate(${g.mx} 22)`}>
        {/* Stand */}
        <line x1={0} y1={40} x2={0} y2={106} stroke={t.modernShopFrame} strokeWidth={6} />
        <ellipse cx={0} cy={108} rx={36} ry={10} fill={t.modernShopFrame} stroke={t.outline} strokeWidth={3} />
        {/* Mannequin bodice & flared party gown */}
        <ellipse cx={0} cy={-172} rx={12} ry={16} fill={t.kioskWood} stroke={t.outline} strokeWidth={3} />
        <path
          d="M -22 -140 L 22 -140 L 14 -82 L 62 66 Q 0 84 -62 66 L -14 -82 Z"
          fill={g.col}
          stroke={t.outline}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M -16 -82 Q 0 -72 16 -82" fill="none" stroke={g.trim} strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}

    {/* Diagonal glass shine */}
    <g opacity={0.34}>
      <polygon
        points={`${-140 + shimmer * 30},-264 ${-88 + shimmer * 30},-264 ${-178 + shimmer * 30},134 ${-200 + shimmer * 30},134`}
        fill={t.text}
      />
      <polygon
        points={`${10 + shimmer * 30},-264 ${36 + shimmer * 30},-264 ${-54 + shimmer * 30},134 ${-80 + shimmer * 30},134`}
        fill={t.text}
      />
    </g>
  </g>
);

/** Sky & clouds background (k = 40) plus distant market roofs (k = 5.5). */
export const MarketSky: React.FC<{ t: Theme; frame: number; night?: boolean }> = ({ t, frame, night = false }) => {
  const drift = (frame * 0.45) % 1400;
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${night ? "n" : "d"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.sky} />
          <stop offset="100%" stopColor={t.horizon} />
        </linearGradient>
      </defs>
      <rect x={-500} y={-500} width={2200} height={2900} fill={`url(#sky-${night ? "n" : "d"})`} />
      {/* Sun or moon disc */}
      <circle cx={night ? 820 : 280} cy={380} r={night ? 52 : 78} fill={night ? t.textSoft : t.accent} opacity={night ? 0.55 : 0.72} />
      {/* Drifting soft clouds */}
      {[
        { x: -160, y: 310, s: 1.1 },
        { x: 420, y: 250, s: 0.9 },
        { x: 880, y: 360, s: 1.0 },
      ].map((c, i) => {
        const cx = ((c.x + drift * (0.6 + i * 0.2)) % 1500) - 220;
        return (
          <g key={i} transform={`translate(${cx} ${c.y}) scale(${c.s})`} opacity={night ? 0.16 : 0.42}>
            <ellipse cx={0} cy={0} rx={95} ry={28} fill={t.text} />
            <ellipse cx={-38} cy={-14} rx={52} ry={24} fill={t.text} />
            <ellipse cx={36} cy={-10} rx={48} ry={22} fill={t.text} />
          </g>
        );
      })}
    </g>
  );
};

export const FarMarketRoofs: React.FC<{ t: Theme }> = ({ t }) => (
  <g>
    {/* Distant layered market tin roofs & utility wires */}
    <path
      d="M -400 760 L -180 650 L 120 710 L 340 620 L 660 695 L 920 610 L 1280 680 L 1560 760 L 1560 1200 L -400 1200 Z"
      fill={mixHex(t.roof, t.sky, 0.35)}
      stroke={t.outline}
      strokeWidth={3}
    />
    <path
      d="M -360 820 L -60 730 L 240 770 L 540 710 L 840 760 L 1180 715 L 1520 820 L 1520 1260 L -360 1260 Z"
      fill={mixHex(t.structure, t.roof, 0.52)}
      stroke={t.outline}
      strokeWidth={3.5}
    />
    {/* Utility poles & slack wires */}
    <line x1={180} y1={520} x2={180} y2={840} stroke={t.panel} strokeWidth={8} />
    <line x1={910} y1={500} x2={910} y2={830} stroke={t.panel} strokeWidth={8} />
    <path d="M -200 560 Q 180 610 540 570 Q 910 540 1300 580" fill="none" stroke={t.panel} strokeWidth={3} opacity={0.65} />
  </g>
);

/** Interior wooden/plaster back wall with a real open window cutout showing outside market alley. */
export const KioskInteriorWall: React.FC<{
  t: Theme;
  windowX?: number;
  windowY?: number;
  windowW?: number;
  windowH?: number;
  rainFrame?: number;
  doorOpen?: boolean;
}> = ({ t, windowX = 120, windowY = 420, windowW = 290, windowH = 310, rainFrame, doorOpen = false }) => (
  <g>
    {/* Wall surrounds leaving a true rectangular window opening (and optional doorway on right) */}
    <TexOver
      shape={
        <path
          d={
            doorOpen
              ? `M -300 -100 H 1400 V 1400 H -300 Z M ${windowX} ${windowY} V ${windowY + windowH} H ${windowX + windowW} V ${windowY} Z M 740 360 V 1140 H 1040 V 360 Z`
              : `M -300 -100 H 1400 V 1400 H -300 Z M ${windowX} ${windowY} V ${windowY + windowH} H ${windowX + windowW} V ${windowY} Z`
          }
          fillRule="evenodd"
          fill={t.wall}
          stroke={t.outline}
          strokeWidth={4}
        />
      }
      layers={["plaster"]}
    />
    {/* Lower wooden wainscot planks along back wall */}
    <TexOver
      shape={
        <rect
          x={-280}
          y={840}
          width={doorOpen ? 1020 : 1640}
          height={420}
          fill={t.kioskWood}
          stroke={t.outline}
          strokeWidth={4}
        />
      }
      layers={["woodV", "slab"]}
    />
    {/* Window timber frame & mullions */}
    <rect x={windowX} y={windowY} width={windowW} height={windowH} fill="none" stroke={t.kioskWoodDark} strokeWidth={16} />
    <rect x={windowX} y={windowY} width={windowW} height={windowH} fill="none" stroke={t.outline} strokeWidth={4} />
    <line x1={windowX + windowW / 2} y1={windowY} x2={windowX + windowW / 2} y2={windowY + windowH} stroke={t.kioskWoodDark} strokeWidth={8} />
    <line x1={windowX} y1={windowY + windowH / 2} x2={windowX + windowW} y2={windowY + windowH / 2} stroke={t.kioskWoodDark} strokeWidth={8} />
    {/* Rain streaks outside window when night rain is active */}
    {rainFrame !== undefined ? (
      <g clipPath={`inset(0px)`}>
        {Array.from({ length: 14 }, (_, i) => {
          const rx = windowX + 18 + ((i * 23 + rainFrame * 2.2) % (windowW - 36));
          const ry = windowY + ((i * 41 + rainFrame * 14) % (windowH - 28));
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - 8}
              y2={ry + 26}
              stroke={t.textSoft}
              strokeWidth={2.4}
              opacity={0.45}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    ) : null}
    {/* Optional doorway frame on right */}
    {doorOpen ? (
      <g>
        <rect x={740} y={360} width={300} height={780} fill="none" stroke={t.kioskWoodDark} strokeWidth={18} />
        <rect x={740} y={360} width={300} height={780} fill="none" stroke={t.outline} strokeWidth={4} />
      </g>
    ) : null}
  </g>
);

/** Foreground plane (k = 0.62..0.65) filling the lower third of 9:16 outside the caption band. */
export const KioskForegroundFloor: React.FC<{ t: Theme; outdoor?: boolean }> = ({ t, outdoor = false }) => (
  <g>
    {/* Near floor band below caption band (y > 1120 in plane coords) */}
    <TexOver
      shape={
        <rect
          x={-360}
          y={1145}
          width={1820}
          height={920}
          fill={outdoor ? t.marketFloor : mixHex(t.floor, t.ground, 0.38)}
          stroke={t.outline}
          strokeWidth={4.5}
        />
      }
      layers={outdoor ? ["stone", "patches"] : ["patches", "sand"]}
    />
    {outdoor ? (
      <>
        {/* Potted plants & grass tufts framing lower edges */}
        <g transform="translate(88 1190)">
          <TexOver
            shape={<path d="M -42 0 L 42 0 L 32 72 L -32 72 Z" fill={t.structure} stroke={t.outline} strokeWidth={4} />}
            layers={["stucco"]}
          />
          <Foliage cx={0} cy={-38} r={48} fill={t.foliageGreen} stroke={t.outline} />
        </g>
        <GrassTuft x={950} y={1210} fill={t.foliageGreen} stroke={t.outline} />
        <GrassTuft x={1010} y={1230} fill={mixHex(t.foliageGreen, t.accent, 0.16)} stroke={t.outline} />
      </>
    ) : (
      <>
        {/* Foreground wooden stool corner & fabric basket on lower edges */}
        <g transform="translate(115 1230)">
          <TexOver
            shape={<rect x={-78} y={-20} width={156} height={28} rx={8} fill={t.kioskWood} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
          />
          <rect x={-62} y={8} width={18} height={95} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={3.5} />
          <rect x={44} y={8} width={18} height={95} fill={t.kioskWoodDark} stroke={t.outline} strokeWidth={3.5} />
        </g>
        <g transform="translate(965 1240)">
          <TexOver
            shape={<path d="M -68 -24 L 68 -24 L 54 68 L -54 68 Z" fill={t.chestWood} stroke={t.outline} strokeWidth={4} />}
            layers={["wood"]}
          />
          <TexOver
            shape={<ellipse cx={0} cy={-26} rx={58} ry={18} fill={t.scrapRed} stroke={t.outline} strokeWidth={3.5} />}
            layers={["fabric"]}
          />
        </g>
      </>
    )}
  </g>
);

/** Big untextured time-leap card ("15 TAHUN") with spinning clock & sun/moon orbit for Scene 4. */
export const TimeLeapCard15Y: React.FC<{ t: Theme; ft: FigureTheme; x: number; y: number; progress: number }> = ({
  t,
  ft,
  x,
  y,
  progress,
}) => {
  const spinDeg = progress * 720;
  const orbitRad = progress * Math.PI * 2.5;
  const popScale = interpolate(progress, [0, 0.14, 0.85, 1], [0.82, 1.03, 1, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${popScale})`}>
      <rect x={-320} y={-88} width={640} height={176} rx={26} fill={t.panel} stroke={t.accent} strokeWidth={6} />
      {/* Spinning clock icon on left */}
      <g transform="translate(-238 0)">
        <circle r={38} fill={t.horizon} stroke={t.outline} strokeWidth={4} />
        <line
          x1={0}
          y1={0}
          x2={Math.sin((spinDeg * Math.PI) / 180) * 25}
          y2={-Math.cos((spinDeg * Math.PI) / 180) * 25}
          stroke={t.outline}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={0}
          x2={Math.sin(((spinDeg * 0.25) * Math.PI) / 180) * 16}
          y2={-Math.cos(((spinDeg * 0.25) * Math.PI) / 180) * 16}
          stroke={t.scrapRed}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle r={4} fill={t.outline} />
      </g>
      {/* Sun/moon orbit on right */}
      <g transform="translate(242 0)">
        <circle r={32} fill="none" stroke={t.textSoft} strokeWidth={2.5} strokeDasharray="5 5" opacity={0.5} />
        <circle cx={Math.cos(orbitRad) * 24} cy={Math.sin(orbitRad) * 24} r={11} fill={t.accent} />
        <circle cx={-Math.cos(orbitRad) * 24} cy={-Math.sin(orbitRad) * 24} r={8.5} fill={t.textSoft} />
      </g>
      <Outlined t={ft} x={2} y={20} size={58} text="15 TAHUN" color={t.accent} />
    </g>
  );
};
