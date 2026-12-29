import React from "react";
import { interpolate } from "remotion";
import { Foliage, GrassTuft, TexOver } from "../kit/cinema/Texture";
import { mixHex, type Theme } from "../theme";
import { RIG } from "./Kit";

/** Subtle cap or gray-hair silhouette pinned safely on top of Pak Darman's faceless head (no face marks). */
export const DarmanHeadTop: React.FC<{ t: Theme; kind: "cap" | "gray"; tilt?: number; look?: number }> = ({
  t,
  kind,
  tilt = 0,
  look = 0,
}) => {
  const cx = look * 12;
  return (
    <g transform={`translate(${cx} ${RIG.head + 52}) rotate(${tilt}) translate(0 -52)`}>
      {kind === "cap" ? (
        <g>
          <path
            d="M-56 -16 Q-50 -74 0 -76 Q52 -74 56 -16 Z"
            fill={t.darmanCap}
            stroke={t.outline}
            strokeWidth={t.strokeCharacter}
            strokeLinejoin="round"
          />
          <path
            d="M-12 -18 Q36 -24 76 -8 Q36 -2 -12 -10 Z"
            fill={mixHex(t.darmanCap, t.outline, 0.25)}
            stroke={t.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <path
          d="M-54 -14 Q-46 -68 0 -64 Q46 -68 54 -14 Q36 -38 0 -42 Q-36 -38 -54 -14 Z"
          fill={t.darmanHairGray}
          stroke={t.outline}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};

/** Single storybook volume (untextured so small props stay sharp and crisp). */
export const BookProp: React.FC<{
  t: Theme;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  color: string;
  rotate?: number;
  torn?: boolean;
}> = ({ t, x = 0, y = 0, w = 52, h = 68, color, rotate = 0, torn = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <rect
      x={-w / 2}
      y={-h / 2}
      width={w}
      height={h}
      rx={6}
      fill={color}
      stroke={t.outline}
      strokeWidth={3.5}
    />
    <rect
      x={-w / 2 + 5}
      y={-h / 2 + 4}
      width={10}
      height={h - 8}
      rx={3}
      fill={mixHex(color, t.outline, 0.28)}
    />
    <rect
      x={-w / 2 + 19}
      y={-h / 2 + 13}
      width={w - 27}
      height={10}
      rx={3}
      fill={t.bookPaper}
      opacity={0.9}
    />
    <line
      x1={-w / 2 + 19}
      y1={-h / 2 + 34}
      x2={w / 2 - 9}
      y2={-h / 2 + 34}
      stroke={t.bookPaper}
      strokeWidth={3}
      strokeLinecap="round"
      opacity={0.75}
    />
    {torn ? (
      <path
        d={`M${w / 2 - 14} ${-h / 2} L${w / 2 - 4} ${-h / 2 + 12} L${w / 2 - 11} ${-h / 2 + 22} L${w / 2} ${-h / 2 + 30} L${w / 2} ${-h / 2} Z`}
        fill={t.bookPaper}
        stroke={t.outline}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
    ) : null}
  </g>
);

/** Hanging iron scale + burlap sack stuffed with scrap books/paper. */
export const HangingScale: React.FC<{
  t: Theme;
  x: number;
  y: number;
  sway?: number;
  load?: "heavy" | "light" | "empty";
  scale?: number;
}> = ({ t, x, y, sway = 0, load = "heavy", scale = 1 }) => {
  const needleAngle = load === "heavy" ? 68 : load === "light" ? -26 : -58;
  const sackH = load === "heavy" ? 168 : load === "light" ? 118 : 96;
  const sackW = load === "heavy" ? 132 : load === "light" ? 104 : 88;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Overhead iron bracket */}
      <rect x={-12} y={-24} width={24} height={28} rx={4} fill={t.metalSteel} stroke={t.outline} strokeWidth={4} />
      <g transform={`rotate(${sway.toFixed(2)})`}>
        {/* Hanging rod */}
        <line x1={0} y1={0} x2={0} y2={48} stroke={t.outline} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={48} stroke={t.metalSteel} strokeWidth={4} strokeLinecap="round" />
        {/* Round brass/steel scale dial (untextured for clear reading) */}
        <circle cx={0} cy={86} r={42} fill={t.metalSteel} stroke={t.outline} strokeWidth={4.5} />
        <circle cx={0} cy={86} r={32} fill={t.bookPaper} stroke={t.outline} strokeWidth={3} />
        {[-60, -30, 0, 30, 60].map((a) => (
          <line
            key={a}
            x1={Math.sin((a * Math.PI) / 180) * 20}
            y1={86 - Math.cos((a * Math.PI) / 180) * 20}
            x2={Math.sin((a * Math.PI) / 180) * 28}
            y2={86 - Math.cos((a * Math.PI) / 180) * 28}
            stroke={t.outline}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        ))}
        <line
          x1={0}
          y1={86}
          x2={Math.sin((needleAngle * Math.PI) / 180) * 25}
          y2={86 - Math.cos((needleAngle * Math.PI) / 180) * 25}
          stroke={load === "light" ? t.bookRed : t.outline}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle cx={0} cy={86} r={5} fill={t.outline} />
        {/* Hook & chains */}
        <path d="M0 128 L0 152 Q0 166 12 166" fill="none" stroke={t.outline} strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={154} x2={-sackW * 0.34} y2={208} stroke={t.outline} strokeWidth={4} />
        <line x1={0} y1={154} x2={sackW * 0.34} y2={208} stroke={t.outline} strokeWidth={4} />
        {/* Burlap sack (textured fabric) */}
        <TexOver
          shape={
            <path
              d={`M${-sackW * 0.42} 204 L${sackW * 0.42} 204 L${sackW * 0.54} ${204 + sackH * 0.85} Q0 ${204 + sackH * 1.05} ${-sackW * 0.54} ${204 + sackH * 0.85} Z`}
              fill={t.sackCloth}
              stroke={t.outline}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
          }
          layers={["fabric", "slab"]}
          seed={41}
        />
        {/* Peeking scrap books/cardboard at sack mouth */}
        {load !== "empty" ? (
          <g>
            <rect x={-34} y={178} width={28} height={32} rx={3} fill={t.cardboard} stroke={t.outline} strokeWidth={3} transform="rotate(-12 -20 194)" />
            <rect x={-4} y={172} width={26} height={34} rx={3} fill={t.bookBlue} stroke={t.outline} strokeWidth={3} transform="rotate(6 9 189)" />
            {load === "heavy" ? (
              <rect x={16} y={180} width={24} height={28} rx={3} fill={t.bookRed} stroke={t.outline} strokeWidth={3} transform="rotate(18 28 194)" />
            ) : null}
          </g>
        ) : null}
      </g>
    </g>
  );
};

/** Multi-tier wooden bookshelf on Pak Darman's kampung porch. */
export const PorchBookShelf: React.FC<{
  t: Theme;
  x: number;
  y: number;
  w?: number;
  h?: number;
  variant?: "full" | "half" | "aged" | "new";
}> = ({ t, x, y, w = 236, h = 292, variant = "full" }) => {
  const frameColor =
    variant === "new" ? t.woodNew : variant === "aged" ? mixHex(t.woodWarm, t.alleyPaving, 0.35) : t.woodWarm;
  const backColor = mixHex(frameColor, t.woodDark, 0.45);
  const colors = [t.bookRed, t.bookTeal, t.bookYellow, t.bookBlue, t.accent2, t.bookTeal, t.bookRed, t.bookYellow];
  const rows = [0, 1, 2];

  return (
    <g transform={`translate(${x} ${y})`}>
      <TexOver
        shape={
          <rect
            x={-w / 2}
            y={-h}
            width={w}
            height={h}
            rx={8}
            fill={backColor}
            stroke={t.outline}
            strokeWidth={4.5}
          />
        }
        layers={["woodV", "under"]}
        seed={17}
      />
      {/* Side pillars */}
      <TexOver
        shape={<rect x={-w / 2} y={-h} width={18} height={h} rx={4} fill={frameColor} stroke={t.outline} strokeWidth={4} />}
        layers={["woodV"]}
        seed={18}
      />
      <TexOver
        shape={<rect x={w / 2 - 18} y={-h} width={18} height={h} rx={4} fill={frameColor} stroke={t.outline} strokeWidth={4} />}
        layers={["woodV"]}
        seed={19}
      />
      {/* Shelves + books */}
      {rows.map((row) => {
        const sy = -h + 86 + row * 86;
        const count = variant === "full" || variant === "new" ? 7 : variant === "half" ? 4 : 3;
        return (
          <g key={row}>
            {Array.from({ length: count }, (_, idx) => {
              const bw = 20 + ((idx * 7 + row * 5) % 9);
              const bh = 54 + ((idx * 11 + row * 3) % 18);
              const bx = -w / 2 + 24 + idx * 27;
              const col = colors[(idx + row * 3) % colors.length];
              const tilt = variant === "aged" && idx === count - 1 ? 14 : 0;
              return (
                <g key={idx} transform={`translate(${bx + bw / 2} ${sy - bh / 2}) rotate(${tilt})`}>
                  <rect
                    x={-bw / 2}
                    y={-bh / 2}
                    width={bw}
                    height={bh}
                    rx={3}
                    fill={variant === "aged" ? mixHex(col, t.alleyPaving, 0.35) : col}
                    stroke={t.outline}
                    strokeWidth={3}
                  />
                  <line
                    x1={-bw / 2 + 4}
                    y1={-bh / 2 + 10}
                    x2={bw / 2 - 4}
                    y2={-bh / 2 + 10}
                    stroke={t.bookPaper}
                    strokeWidth={2.5}
                    opacity={0.75}
                  />
                </g>
              );
            })}
            <TexOver
              shape={<rect x={-w / 2 + 4} y={sy} width={w - 8} height={15} rx={3} fill={frameColor} stroke={t.outline} strokeWidth={3.5} />}
              layers={["wood"]}
              seed={20 + row}
            />
          </g>
        );
      })}
      {/* Top crown plank */}
      <TexOver
        shape={<rect x={-w / 2 - 8} y={-h - 10} width={w + 16} height={18} rx={5} fill={frameColor} stroke={t.outline} strokeWidth={4} />}
        layers={["wood"]}
        seed={24}
      />
    </g>
  );
};

/** Classic Indonesian wooden handcart (gerobak loak) loaded with tied cardboard or parked empty. */
export const WoodenHandcart: React.FC<{
  t: Theme;
  x: number;
  y: number;
  scale?: number;
  loaded?: boolean;
  aged?: boolean;
  wheelAngle?: number;
}> = ({ t, x, y, scale = 1, loaded = true, aged = false, wheelAngle = 0 }) => {
  const woodCol = aged ? mixHex(t.woodWarm, t.alleyPaving, 0.38) : t.woodWarm;
  const darkCol = aged ? mixHex(t.woodDark, t.alleyPaving, 0.35) : t.woodDark;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Ground shadow */}
      <ellipse cx={0} cy={4} rx={158} ry={20} fill={t.panel} opacity={0.34} />
      {/* Handle bars */}
      <line x1={120} y1={-118} x2={228} y2={-136} stroke={t.outline} strokeWidth={15} strokeLinecap="round" />
      <line x1={120} y1={-118} x2={228} y2={-136} stroke={darkCol} strokeWidth={8} strokeLinecap="round" />
      {/* Support leg */}
      <line x1={110} y1={-88} x2={122} y2={-6} stroke={t.outline} strokeWidth={12} strokeLinecap="round" />
      <line x1={110} y1={-88} x2={122} y2={-6} stroke={darkCol} strokeWidth={6} strokeLinecap="round" />
      {/* Loaded cardboard bundles + peeking books */}
      {loaded ? (
        <g>
          <TexOver
            shape={<rect x={-124} y={-232} width={130} height={82} rx={6} fill={t.cardboard} stroke={t.outline} strokeWidth={4} />}
            layers={["sand", "slab"]}
            seed={61}
          />
          <line x1={-124} y1={-194} x2={6} y2={-194} stroke={t.cardboardDark} strokeWidth={4} />
          <line x1={-60} y1={-232} x2={-60} y2={-150} stroke={t.cardboardDark} strokeWidth={4} />
          <TexOver
            shape={<rect x={-6} y={-216} width={118} height={68} rx={6} fill={mixHex(t.cardboard, t.cardboardDark, 0.25)} stroke={t.outline} strokeWidth={4} />}
            layers={["sand", "slab"]}
            seed={62}
          />
          <BookProp t={t} x={-36} y={-248} w={42} h={52} color={t.bookTeal} rotate={-14} />
          <BookProp t={t} x={18} y={-240} w={40} h={50} color={t.bookYellow} rotate={11} />
          <BookProp t={t} x={58} y={-234} w={38} h={48} color={t.bookRed} rotate={22} />
        </g>
      ) : null}
      {/* Cart wooden box */}
      <TexOver
        shape={
          <path
            d="M-148 -174 L132 -174 L120 -78 L-136 -78 Z"
            fill={woodCol}
            stroke={t.outline}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
        }
        layers={["wood", "slab"]}
        seed={63}
      />
      <line x1={-140} y1={-126} x2={126} y2={-126} stroke={t.outline} strokeWidth={3.5} />
      <line x1={-56} y1={-174} x2={-52} y2={-78} stroke={t.outline} strokeWidth={3.5} />
      <line x1={42} y1={-174} x2={38} y2={-78} stroke={t.outline} strokeWidth={3.5} />
      {/* Large spoked wheel */}
      <g transform={`translate(-18 -64) rotate(${wheelAngle.toFixed(1)})`}>
        <circle r={62} fill="none" stroke={t.outline} strokeWidth={15} />
        <circle r={62} fill="none" stroke={darkCol} strokeWidth={8} />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1={-56 * Math.cos((deg * Math.PI) / 180)}
            y1={-56 * Math.sin((deg * Math.PI) / 180)}
            x2={56 * Math.cos((deg * Math.PI) / 180)}
            y2={56 * Math.sin((deg * Math.PI) / 180)}
            stroke={t.outline}
            strokeWidth={5}
          />
        ))}
        <circle r={13} fill={t.metalSteel} stroke={t.outline} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Wall clock showing 17.00 (untextured for crystal clear readability). */
export const WallClock1700: React.FC<{ t: Theme; x: number; y: number; frame: number; scale?: number }> = ({
  t,
  x,
  y,
  frame,
  scale = 1,
}) => {
  const secDeg = (frame * 6) % 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r={54} fill={t.panel} stroke={t.outline} strokeWidth={4.5} />
      <circle r={44} fill={t.text} stroke={t.outline} strokeWidth={3} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
        <line
          key={a}
          x1={Math.sin((a * Math.PI) / 180) * 32}
          y1={-Math.cos((a * Math.PI) / 180) * 32}
          x2={Math.sin((a * Math.PI) / 180) * 39}
          y2={-Math.cos((a * Math.PI) / 180) * 39}
          stroke={t.outline}
          strokeWidth={a % 90 === 0 ? 4 : 2}
          strokeLinecap="round"
        />
      ))}
      {/* 5:00 hour hand */}
      <line x1={0} y1={0} x2={12} y2={20} stroke={t.outline} strokeWidth={5.5} strokeLinecap="round" />
      {/* 12:00 minute hand */}
      <line x1={0} y1={0} x2={0} y2={-30} stroke={t.outline} strokeWidth={4} strokeLinecap="round" />
      {/* Second hand */}
      <line
        x1={0}
        y1={0}
        x2={Math.sin((secDeg * Math.PI) / 180) * 33}
        y2={-Math.cos((secDeg * Math.PI) / 180) * 33}
        stroke={t.bookRed}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <circle r={5} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
      <rect x={-52} y={64} width={104} height={36} rx={12} fill={t.panel} stroke={t.outline} strokeWidth={3.5} />
      <text
        x={0}
        y={89}
        textAnchor="middle"
        fontFamily={t.fontDisplay}
        fontWeight={900}
        fontSize={24}
        fill={t.accent}
      >
        17.00
      </text>
    </g>
  );
};

/** Wooden bench with thin bills and 2 torn books for S03 night rain scene. */
export const TornBooksAndMoney: React.FC<{ t: Theme; x: number; y: number; popVal?: number }> = ({
  t,
  x,
  y,
  popVal = 1,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Wooden bench */}
    <TexOver
      shape={<rect x={-165} y={0} width={330} height={30} rx={8} fill={t.woodDark} stroke={t.outline} strokeWidth={4.5} />}
      layers={["wood", "slab"]}
      seed={71}
    />
    <TexOver
      shape={<rect x={-136} y={30} width={24} height={96} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
      layers={["woodV"]}
      seed={72}
    />
    <TexOver
      shape={<rect x={112} y={30} width={24} height={96} rx={5} fill={t.woodDark} stroke={t.outline} strokeWidth={4} />}
      layers={["woodV"]}
      seed={73}
    />
    {/* Thin crumpled banknotes */}
    <g transform="translate(-88 -16) rotate(-6)">
      <rect x={-38} y={-14} width={76} height={30} rx={4} fill={t.moneyNote} stroke={t.outline} strokeWidth={3} />
      <circle cx={0} cy={1} r={7} fill={t.bookPaper} opacity={0.7} />
    </g>
    <g transform="translate(-66 -22) rotate(5)">
      <rect x={-36} y={-13} width={72} height={28} rx={4} fill={mixHex(t.moneyNote, t.bookPaper, 0.25)} stroke={t.outline} strokeWidth={3} />
      <circle cx={0} cy={1} r={6} fill={t.bookPaper} opacity={0.7} />
    </g>
    {/* Two torn-cover books */}
    <BookProp t={t} x={34} y={-24} w={54} h={64} color={t.bookRed} rotate={-10} torn />
    <BookProp t={t} x={100} y={-22} w={52} h={62} color={t.bookBlue} rotate={12} torn />
    {/* Clean untextured badge "2" */}
    <g transform={`translate(72 -96) scale(${popVal.toFixed(3)})`}>
      <circle r={26} fill={t.panel} stroke={t.outline} strokeWidth={4} />
      <text x={0} y={9} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={30} fill={t.accent}>
        2
      </text>
    </g>
  </g>
);

/** Large clean 18 TAHUN time-leap card with spinning clock & orbiting sun/moon (untextured). */
export const TimeLeapCard18Y: React.FC<{ t: Theme; x: number; y: number; frame: number; popVal: number }> = ({
  t,
  x,
  y,
  frame,
  popVal,
}) => {
  const spin = frame * 18;
  const orbit = (frame * 7 * Math.PI) / 180;
  return (
    <g transform={`translate(${x} ${y}) scale(${popVal.toFixed(3)})`}>
      <rect x={-230} y={-86} width={460} height={172} rx={28} fill={t.panel} stroke={t.outline} strokeWidth={5} />
      <rect x={-216} y={-72} width={432} height={144} rx={20} fill="none" stroke={t.accent} strokeWidth={3} opacity={0.55} />
      {/* Spinning clock on left */}
      <g transform="translate(-140 0)">
        <circle r={44} fill={t.text} stroke={t.outline} strokeWidth={4} />
        <line
          x1={0}
          y1={0}
          x2={Math.sin((spin * Math.PI) / 180) * 30}
          y2={-Math.cos((spin * Math.PI) / 180) * 30}
          stroke={t.outline}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={0}
          x2={Math.sin((spin * 0.25 * Math.PI) / 180) * 20}
          y2={-Math.cos((spin * 0.25 * Math.PI) / 180) * 20}
          stroke={t.bookRed}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle r={5} fill={t.accent} stroke={t.outline} strokeWidth={2} />
      </g>
      {/* Text 18 TAHUN */}
      <text x={32} y={-4} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={68} fill={t.accent}>
        18
      </text>
      <text x={32} y={44} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={36} fill={t.text} letterSpacing={4}>
        TAHUN
      </text>
      {/* Sun/moon cycle icon on right */}
      <g transform="translate(154 0)">
        <circle r={34} fill="none" stroke={t.textSoft} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.55} />
        <circle cx={Math.cos(orbit) * 34} cy={Math.sin(orbit) * 34} r={11} fill={t.accent} stroke={t.outline} strokeWidth={2.5} />
        <circle cx={-Math.cos(orbit) * 34} cy={-Math.sin(orbit) * 34} r={9} fill={t.textSoft} stroke={t.outline} strokeWidth={2.5} />
      </g>
    </g>
  );
};

/** Open cardboard box brimming with clean colorful books. */
export const CardboardBookBox: React.FC<{ t: Theme; x: number; y: number; scale?: number }> = ({
  t,
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <BookProp t={t} x={-32} y={-68} w={36} h={52} color={t.bookRed} rotate={-8} />
    <BookProp t={t} x={4} y={-74} w={38} h={56} color={t.bookTeal} rotate={3} />
    <BookProp t={t} x={38} y={-66} w={34} h={50} color={t.bookYellow} rotate={10} />
    <TexOver
      shape={<rect x={-72} y={-62} width={144} height={74} rx={6} fill={t.cardboard} stroke={t.outline} strokeWidth={4} />}
      layers={["sand", "slab"]}
      seed={82}
    />
    <path d="M-72 -62 L-92 -42 L-64 -42 Z" fill={t.cardboardDark} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M72 -62 L92 -42 L64 -42 Z" fill={t.cardboardDark} stroke={t.outline} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);

/** Wooden signboard "Taman Baca Pak Darman" (board textured, lettering crisp untextured). */
export const TamanBacaSignboard: React.FC<{ t: Theme; x: number; y: number; popVal?: number; gleam?: number }> = ({
  t,
  x,
  y,
  popVal = 1,
  gleam = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${popVal.toFixed(3)})`}>
    {/* Hanging ropes / brackets */}
    <line x1={-168} y1={-96} x2={-168} y2={-64} stroke={t.outline} strokeWidth={6} strokeLinecap="round" />
    <line x1={168} y1={-96} x2={168} y2={-64} stroke={t.outline} strokeWidth={6} strokeLinecap="round" />
    {/* Wooden plank */}
    <TexOver
      shape={<rect x={-212} y={-66} width={424} height={132} rx={18} fill={t.signBoard} stroke={t.outline} strokeWidth={5} />}
      layers={["wood", "slab"]}
      seed={91}
    />
    <rect x={-196} y={-52} width={392} height={104} rx={12} fill="none" stroke={t.woodDark} strokeWidth={3.5} />
    {/* Nail heads */}
    <circle cx={-180} cy={-38} r={5} fill={t.metalSteel} stroke={t.outline} strokeWidth={2.5} />
    <circle cx={180} cy={-38} r={5} fill={t.metalSteel} stroke={t.outline} strokeWidth={2.5} />
    {/* Clean untextured signboard text */}
    <text x={0} y={-8} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={36} fill={t.woodDark}>
      TAMAN BACA
    </text>
    <text x={0} y={36} textAnchor="middle" fontFamily={t.fontDisplay} fontWeight={900} fontSize={40} fill={t.outline}>
      Pak Darman
    </text>
    {gleam > 0.01 ? (
      <rect
        x={interpolate(gleam, [0, 1], [-220, 190])}
        y={-60}
        width={42}
        height={120}
        rx={12}
        fill={t.text}
        opacity={0.35 * Math.sin(gleam * Math.PI)}
      />
    ) : null}
  </g>
);

/** Shared multi-plane Kampung Sky (k = 40). */
export const KampungSky: React.FC<{
  t: Theme;
  frame: number;
  sunX?: number;
  sunY?: number;
  night?: boolean;
  gold?: boolean;
}> = ({ t, frame, sunX = 780, sunY = 390, night = false, gold = false }) => {
  const drift = (frame * 0.45) % 1300;
  return (
    <g>
      <defs>
        <linearGradient id={`sky-grad-${night ? "n" : gold ? "g" : "d"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.sky} />
          <stop offset="68%" stopColor={t.horizon} />
          <stop offset="100%" stopColor={mixHex(t.horizon, t.text, night ? 0.06 : 0.22)} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#sky-grad-${night ? "n" : gold ? "g" : "d"})`} />
      {/* Sun or crescent moon */}
      <circle
        cx={sunX}
        cy={sunY}
        r={night ? 46 : gold ? 92 : 68}
        fill={night ? t.textSoft : t.accent}
        opacity={night ? 0.55 : gold ? 0.9 : 0.82}
      />
      {/* Drifting soft clouds */}
      {!night ? (
        <g opacity={gold ? 0.45 : 0.58}>
          {[
            { bx: 160, y: 340, s: 1.0 },
            { bx: 690, y: 450, s: 0.82 },
            { bx: 1020, y: 310, s: 0.92 },
          ].map((c, i) => {
            const cx = ((c.bx + drift * (0.6 + i * 0.15)) % 1480) - 200;
            return (
              <g key={i} transform={`translate(${cx.toFixed(1)} ${c.y}) scale(${c.s})`}>
                <ellipse cx={0} cy={0} rx={92} ry={28} fill={t.text} />
                <ellipse cx={-34} cy={-16} rx={48} ry={24} fill={t.text} />
                <ellipse cx={30} cy={-12} rx={54} ry={22} fill={t.text} />
              </g>
            );
          })}
        </g>
      ) : null}
    </g>
  );
};

/** Far kampung tile roofs & distant trees (k = 5.5). */
export const FarKampungRoofs: React.FC<{ t: Theme; y?: number; night?: boolean }> = ({
  t,
  y = 870,
  night = false,
}) => {
  const roofCol = night ? mixHex(t.structure, t.panel, 0.55) : mixHex(t.structure, t.sky, 0.25);
  const wallCol = night ? mixHex(t.alleyWall, t.panel, 0.62) : mixHex(t.alleyWall, t.horizon, 0.35);
  return (
    <g>
      {/* Distant green canopy */}
      <Foliage cx={90} cy={y - 70} r={88} fill={mixHex(t.foliageGreen, t.sky, night ? 0.55 : 0.25)} seed={11} />
      <Foliage cx={530} cy={y - 84} r={96} fill={mixHex(t.foliageGreen, t.sky, night ? 0.55 : 0.22)} seed={12} />
      <Foliage cx={980} cy={y - 72} r={92} fill={mixHex(t.foliageGreen, t.sky, night ? 0.55 : 0.25)} seed={13} />
      {/* Roofline silhouettes */}
      {[
        { x: -120, w: 280, h: 160 },
        { x: 180, w: 240, h: 190 },
        { x: 440, w: 270, h: 170 },
        { x: 720, w: 260, h: 185 },
        { x: 960, w: 260, h: 165 },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={y - b.h + 56} width={b.w} height={b.h + 180} fill={wallCol} stroke={t.outline} strokeWidth={3} opacity={0.92} />
          <path
            d={`M${b.x - 16} ${y - b.h + 62} L${b.x + b.w / 2} ${y - b.h} L${b.x + b.w + 16} ${y - b.h + 62} Z`}
            fill={roofCol}
            stroke={t.outline}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>
      ))}
      {/* Utility pole & wire */}
      <line x1={380} y1={y - 310} x2={380} y2={y + 80} stroke={t.outline} strokeWidth={8} opacity={0.55} />
      <path d={`M-160 ${y - 260} Q380 ${y - 210} 1240 ${y - 270}`} fill="none" stroke={t.outline} strokeWidth={3} opacity={0.4} />
    </g>
  );
};

/** Foreground kampung porch floor band + potted foliage filling lower third outside caption band (k = 0.62). */
export const ForegroundPorch: React.FC<{ t: Theme; frame: number; matSpread?: boolean; night?: boolean }> = ({
  t,
  frame,
  matSpread = false,
  night = false,
}) => {
  const leafSway = Math.sin(frame / 28) * 3.5;
  const tileCol = night ? mixHex(t.ground, t.panel, 0.35) : mixHex(t.ground, t.alleyWall, 0.25);
  return (
    <g>
      {/* Near terrace floor band below caption zone (y 1490..2350) */}
      <TexOver
        shape={<rect x={-360} y={1490} width={1800} height={860} fill={tileCol} stroke={t.outline} strokeWidth={4.5} />}
        layers={["patches", "stone", "under"]}
        seed={95}
      />
      {/* Woven mat edge near foreground when spread */}
      {matSpread ? (
        <TexOver
          shape={<path d="M120 1510 L960 1510 L1020 1640 L60 1640 Z" fill={t.matWoven} stroke={t.outline} strokeWidth={4} />}
          layers={["fabric"]}
          seed={96}
        />
      ) : null}
      {/* Potted plant on far-left corner & grass tufts on right edge (clear of caption band y≈1344) */}
      <g transform={`translate(78 1560) rotate(${leafSway.toFixed(2)})`}>
        <Foliage cx={0} cy={-55} r={66} fill={night ? mixHex(t.foliageGreen, t.panel, 0.45) : t.foliageGreen} stroke={t.outline} strokeWidth={4} seed={97} />
        <path d="M-42 -12 L42 -12 L30 56 L-30 56 Z" fill={t.structure} stroke={t.outline} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g transform={`translate(990 1595) rotate(${(-leafSway * 0.8).toFixed(2)})`}>
        <GrassTuft x={0} y={0} fill={night ? mixHex(t.foliageGreen, t.panel, 0.45) : t.foliageGreen} width={150} height={115} seed={98} />
      </g>
    </g>
  );
};
