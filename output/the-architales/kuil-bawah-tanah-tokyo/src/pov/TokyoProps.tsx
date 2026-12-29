import React from "react";
import { TexOver } from "../components/Texture";
import { T, mixHex } from "../theme";
import { affineTo, box, cylinder, flat, flatNode, lightFace, strokeAt, texTf, type Env, type Node } from "./engine";
import { add, depthOf, polyPts, project, scale, sub, v, type CamSpace, type V3 } from "./proj";

const C = T.c;

/** Clamp an overlay screen point into the safe visual window (clear of CoverBadge top and NarrationCaptions bottom). */
export const safeOverlayPos = (x: number, y: number, padX = 165, topY = 305, botY = 1140) => ({
  x: Math.max(padX, Math.min(1080 - padX, x)),
  y: Math.max(topY, Math.min(botY, y)),
});

/** World polygon with storybook texture pinned to its 3D plane via texTf. */
export const texQuad = (
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: ("plaster" | "stone" | "patches" | "sand" | "wood" | "woodV" | "fabric" | "grass" | "slab")[],
  key: string,
  seed: number,
  stroke = 0,
  opacity = 1,
): React.ReactNode => {
  const poly = polyPts(cs, pts);
  if (!poly) return null;
  const shape = (
    <polygon
      points={poly}
      fill={fill}
      stroke={stroke ? T.outline : "none"}
      strokeWidth={stroke}
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={texTf(cs, pts)} />;
};

/** World-anchored clean info chip (untextured, always readable inside safe zones). */
export const worldChip = (
  cs: CamSpace,
  anchor: V3,
  title: string,
  subText: string,
  accent: string,
  key: string,
  progress: number,
  dx = 0,
  dy = -70,
): React.ReactNode => {
  if (progress <= 0.02) return null;
  const p = project(cs, anchor);
  if (!p) return null;
  const w = Math.max(300, Math.max(title.length * 19.5, subText.length * 13.5) + 68);
  const h = subText ? 90 : 60;
  const pos = safeOverlayPos(p.x + dx, p.y + dy, Math.ceil(w / 2) + 46, 315, 1135);
  const sc = 0.72 + 0.28 * progress;
  return (
    <g key={key} opacity={Math.min(1, progress * 1.25)}>
      <line
        x1={p.x}
        y1={p.y}
        x2={pos.x}
        y2={pos.y}
        stroke={accent}
        strokeWidth={3.5}
        strokeDasharray="8 6"
        opacity={0.85}
      />
      <circle cx={p.x} cy={p.y} r={7} fill={accent} stroke={T.outline} strokeWidth={2.5} />
      <g transform={`translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) scale(${sc.toFixed(3)})`}>
        <rect
          x={-w / 2}
          y={-h / 2}
          width={w}
          height={h}
          rx={16}
          fill={T.panel}
          stroke={accent}
          strokeWidth={4}
        />
        <text
          x={0}
          y={subText ? -6 : 9}
          textAnchor="middle"
          fontFamily={T.font}
          fontWeight={900}
          fontSize={29}
          fill={accent}
        >
          {title}
        </text>
        {subText ? (
          <text
            x={0}
            y={25}
            textAnchor="middle"
            fontFamily={T.fontBody}
            fontWeight={700}
            fontSize={22}
            fill={T.text}
          >
            {subText}
          </text>
        ) : null}
      </g>
    </g>
  );
};

/** World-anchored engineering dimension ruler between two 3D points. */
export const worldRuler = (
  cs: CamSpace,
  a: V3,
  b: V3,
  label: string,
  accent: string,
  key: string,
  progress: number,
  labelDx = 0,
  labelDy = 0,
): React.ReactNode => {
  if (progress <= 0.02) return null;
  const pa = project(cs, a);
  const pb = project(cs, b);
  if (!pa || !pb) return null;
  const bx = pa.x + (pb.x - pa.x) * progress;
  const by = pa.y + (pb.y - pa.y) * progress;
  const mid = safeOverlayPos((pa.x + pb.x) / 2 + labelDx, (pa.y + pb.y) / 2 + labelDy, 145, 310, 1135);
  const dx = pb.x - pa.x;
  const dy = pb.y - pa.y;
  const l = Math.hypot(dx, dy) || 1;
  const nx = (-dy / l) * 14;
  const ny = (dx / l) * 14;
  const lw = Math.max(150, label.length * 17 + 36);
  return (
    <g key={key} opacity={Math.min(1, progress * 1.2)}>
      <line x1={pa.x} y1={pa.y} x2={bx} y2={by} stroke={accent} strokeWidth={5} strokeLinecap="round" />
      <line x1={pa.x - nx} y1={pa.y - ny} x2={pa.x + nx} y2={pa.y + ny} stroke={accent} strokeWidth={5} />
      <line x1={bx - nx} y1={by - ny} x2={bx + nx} y2={by + ny} stroke={accent} strokeWidth={5} />
      <g transform={`translate(${mid.x.toFixed(1)} ${mid.y.toFixed(1)})`}>
        <rect x={-lw / 2} y={-28} width={lw} height={56} rx={14} fill={T.panel} stroke={accent} strokeWidth={3.5} />
        <text x={0} y={10} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={30} fill={accent}>
          {label}
        </text>
      </g>
    </g>
  );
};

/** 3D-projected bold engineering force or water-flow arrow. */
export const worldForceArrow = (
  cs: CamSpace,
  from: V3,
  to: V3,
  color: string,
  key: string,
  progress = 1,
  width = 10,
): React.ReactNode => {
  if (progress <= 0.02) return null;
  const tipWorld = add(from, scale(sub(to, from), progress));
  const p0 = project(cs, from);
  const p1 = project(cs, tipWorld);
  if (!p0 || !p1) return null;
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const l = Math.hypot(dx, dy);
  if (l < 8) return null;
  const ux = dx / l;
  const uy = dy / l;
  const head = Math.min(26, l * 0.42);
  const side = head * 0.58;
  const bx = p1.x - ux * head;
  const by = p1.y - uy * head;
  return (
    <g key={key}>
      <line x1={p0.x} y1={p0.y} x2={bx} y2={by} stroke={T.outline} strokeWidth={width + 5} strokeLinecap="round" />
      <line x1={p0.x} y1={p0.y} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon
        points={`${p1.x.toFixed(1)},${p1.y.toFixed(1)} ${(bx - uy * side).toFixed(1)},${(by + ux * side).toFixed(1)} ${(bx + uy * side).toFixed(1)},${(by - ux * side).toFixed(1)}`}
        fill={color}
        stroke={T.outline}
        strokeWidth={3}
        strokeLinejoin="round"
      />
    </g>
  );
};

/** Compact citation badge inside safe zone (untextured). */
export const sourceCard = (text: string, opacity: number, key = "src-card"): React.ReactNode => {
  if (opacity <= 0.02) return null;
  const w = Math.max(360, text.length * 12.2 + 44);
  return (
    <g key={key} opacity={opacity} transform="translate(540 1168)">
      <rect x={-w / 2} y={-24} width={w} height={48} rx={12} fill={T.panel} stroke={C.textSecondary} strokeWidth={2.5} />
      <text x={0} y={8} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={21} fill={C.textSecondary}>
        {text}
      </text>
    </g>
  );
};

/** Flat plaque mounted on a 3D wall or surface via affineTo (untextured text). */
export const worldPlaque = (
  cs: CamSpace,
  o: V3,
  U: V3,
  V: V3,
  headline: string,
  subLine: string,
  accent: string,
  key: string,
  opacity = 1,
): Node | null => {
  if (opacity <= 0.02) return null;
  const mat = affineTo(cs, o, scale(U, 1 / 400), scale(V, 1 / 180));
  if (!mat) return null;
  const center = add(o, add(scale(U, 0.5), scale(V, 0.5)));
  return {
    d: depthOf(cs, center) - 0.04,
    el: (
      <g key={key} transform={mat} opacity={opacity}>
        <rect x={0} y={0} width={400} height={180} rx={18} fill={T.panel} stroke={accent} strokeWidth={10} />
        <text x={200} y={80} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={40} fill={accent}>
          {headline}
        </text>
        <text x={200} y={136} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={27} fill={T.text}>
          {subLine}
        </text>
      </g>
    ),
  };
};

/** Greater Tokyo / Kasukabe, Saitama map lying flat on the wooden control table via affineTo (S02a). */
export const japanMapSurface = (
  cs: CamSpace,
  tableCenter: V3,
  tableTopY: number,
  frame: number,
  pinProgress: number,
  badgeProgress: number,
): Node | null => {
  const o = v(tableCenter.x - 0.82, tableTopY + 0.015, tableCenter.z + 0.46);
  const U = v(1.64, 0, 0);
  const V = v(0, 0, -0.92);
  const mat = affineTo(cs, o, scale(U, 1 / 820), scale(V, 1 / 460));
  if (!mat) return null;
  const pulse = 1 + 0.25 * Math.sin(frame * 0.18);
  return {
    d: depthOf(cs, v(tableCenter.x, tableTopY + 0.02, tableCenter.z)) - 0.06,
    el: (
      <g key="kasukabe-map-flat" transform={mat}>
        {/* Parchment-clean blueprint map sheet */}
        <rect x={0} y={0} width={820} height={460} rx={16} fill={C.text} stroke={T.outline} strokeWidth={8} />
        {/* Ocean bay */}
        <path d="M 480 460 L 530 330 L 635 310 L 670 390 L 820 380 L 820 460 Z" fill={mixHex(C.skyTop, C.text, 0.35)} />
        {/* Stylized Kanto Plain & Honshu coast */}
        <path
          d="M 40 340 L 145 270 L 245 140 L 420 72 L 620 96 L 745 180 L 700 325 L 605 290 L 518 320 L 470 430 L 220 430 Z"
          fill={mixHex(C.pitchGrass, C.text, 0.58)}
          stroke={T.outline}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {/* Edo River & Nakagawa river veins */}
        <path d="M 380 110 Q 430 190 465 265 T 535 345" fill="none" stroke={C.floodWater} strokeWidth={12} strokeLinecap="round" />
        <path d="M 340 165 Q 395 210 432 248" fill="none" stroke={C.forceFlow} strokeWidth={8} strokeDasharray="10 8" />
        {/* Grid lines */}
        {[160, 320, 480, 640].map((gx) => (
          <line key={gx} x1={gx} y1={16} x2={gx} y2={444} stroke={T.outline} strokeWidth={1.5} opacity={0.14} />
        ))}
        {/* Tokyo label */}
        <circle cx={475} cy={318} r={10} fill={T.panel} />
        <text x={445} y={356} fontFamily={T.fontBody} fontWeight={800} fontSize={26} fill={T.panel}>
          TOKYO
        </text>
        <text x={552} y={295} fontFamily={T.fontBody} fontWeight={700} fontSize={22} fill={C.floodWater}>
          Sungai Edo
        </text>
        {/* Kasukabe, Saitama pulsing pin */}
        {pinProgress > 0.05 && (
          <g transform={`translate(432 215) scale(${(0.5 + 0.5 * pinProgress).toFixed(3)})`}>
            <circle cx={0} cy={0} r={34 * pulse} fill="none" stroke={C.accent} strokeWidth={6} opacity={0.65} />
            <circle cx={0} cy={0} r={16} fill={C.forceUplift} stroke={T.outline} strokeWidth={5} />
            <rect x={28} y={-44} width={310} height={80} rx={14} fill={T.panel} stroke={C.accent} strokeWidth={5} />
            <text x={183} y={-8} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={30} fill={C.accent}>
              KASUKABE
            </text>
            <text x={183} y={24} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={22} fill={T.text}>
              Prefektur Saitama
            </text>
          </g>
        )}
        {/* Year 2006 & Hall Dimensions cards lying flat on table corner */}
        {badgeProgress > 0.05 && (
          <g opacity={badgeProgress}>
            <rect x={34} y={34} width={220} height={104} rx={14} fill={T.panel} stroke={C.accent} strokeWidth={6} />
            <text x={144} y={82} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={44} fill={C.accent}>
              2006
            </text>
            <text x={144} y={118} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={22} fill={T.text}>
              RAMPUNG PENUH
            </text>
            <rect x={34} y={336} width={310} height={90} rx={14} fill={T.panel} stroke={C.forceFlow} strokeWidth={5} />
            <text x={189} y={376} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={30} fill={C.forceFlow}>
              177 x 78 x 18 m
            </text>
            <text x={189} y={408} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={21} fill={T.text}>
              AULA PENYEIMBANG
            </text>
          </g>
        )}
      </g>
    ),
  };
};

/** 3D Tabletop demonstration model of the empty-bucket buoyancy analogy (S04c). */
export const bucketAnalogyNodes = (
  cs: CamSpace,
  env: Env,
  tableCenter: V3,
  tableTopY: number,
  frame: number,
  weightProg: number,
): { nodes: Node[]; overlay: React.ReactNode } => {
  const nodes: Node[] = [];
  const cx = tableCenter.x;
  const cz = tableCenter.z;
  const y0 = tableTopY + 0.02;

  // Transparent-feel water tub walls & blue water fill
  nodes.push(
    box(
      cs,
      { x0: cx - 0.56, x1: cx + 0.56, y0, y1: y0 + 0.36, z0: cz - 0.38, z1: cz + 0.38, color: C.floodWater, opacity: 0.72, line: 0.9 },
      "tub-water",
      env,
    ),
  );
  // Tub rim frame
  nodes.push(
    box(
      cs,
      { x0: cx - 0.6, x1: cx + 0.6, y0: y0 + 0.35, y1: y0 + 0.4, z0: cz - 0.42, z1: cz + 0.42, color: C.turbineSteel, line: 0.8 },
      "tub-rim",
      env,
    ),
  );

  // Empty bucket bobs upward from buoyancy, then settles down when stone ballast drops in!
  const bob = (1 - weightProg) * (0.14 + 0.04 * Math.sin(frame * 0.32));
  const bucketY0 = y0 + 0.08 + bob;
  const bucketY1 = bucketY0 + 0.32;
  const bNode = cylinder(cs, env, v(cx, bucketY0, cz), 0.21, bucketY0, bucketY1, C.concreteLight, "analogy-bucket", {
    top: C.concreteDark,
    seg: 16,
  });
  if (bNode) nodes.push(bNode);

  // Heavy ballast blocks inside/descending into bucket
  if (weightProg > 0.05) {
    const dropY = bucketY0 + 0.14 + (1 - weightProg) * 0.52;
    nodes.push(
      box(
        cs,
        {
          x0: cx - 0.11,
          x1: cx + 0.11,
          y0: dropY,
          y1: dropY + 0.2,
          z0: cz - 0.1,
          z1: cz + 0.1,
          color: C.concreteMid,
          tex: true,
        },
        "analogy-stone-weight",
        env,
      ),
    );
  }

  // Flat label sheet beside the tub on the table
  const noteO = v(cx + 0.58, y0, cz + 0.38);
  const noteMat = affineTo(cs, noteO, scale(v(0.36, 0, 0), 1 / 220), scale(v(0, 0, -0.76), 1 / 360));
  if (noteMat) {
    nodes.push({
      d: depthOf(cs, v(cx + 0.76, y0 + 0.02, cz)) - 0.05,
      el: (
        <g key="analogy-card-flat" transform={noteMat}>
          <rect x={0} y={0} width={220} height={360} rx={16} fill={T.panel} stroke={C.accent} strokeWidth={8} />
          <text x={110} y={64} textAnchor="middle" fontFamily={T.font} fontWeight={900} fontSize={32} fill={C.accent}>
            ANALOGI
          </text>
          <text x={110} y={120} textAnchor="middle" fontFamily={T.fontBody} fontWeight={800} fontSize={26} fill={T.text}>
            Ember Kosong
          </text>
          <text x={110} y={158} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={22} fill={C.forceUplift}>
            Naik Didorong Air
          </text>
          <line x1={26} y1={194} x2={194} y2={194} stroke={C.textSecondary} strokeWidth={3} opacity={0.4} />
          <text x={110} y={244} textAnchor="middle" fontFamily={T.fontBody} fontWeight={800} fontSize={26} fill={C.forceFlow}>
            + Pemberat
          </text>
          <text x={110} y={282} textAnchor="middle" fontFamily={T.fontBody} fontWeight={700} fontSize={22} fill={T.text}>
            Terkunci Stabil
          </text>
        </g>
      ),
    });
  }

  // Upward buoyancy arrows vs downward ballast arrow in overlay
  const overlay = (
    <g>
      {worldForceArrow(cs, v(cx - 0.24, y0 + 0.04, cz), v(cx - 0.24, y0 + 0.34, cz), C.forceUplift, "arr-buoy-l", 1 - weightProg * 0.45, 7)}
      {worldForceArrow(cs, v(cx + 0.24, y0 + 0.04, cz), v(cx + 0.24, y0 + 0.34, cz), C.forceUplift, "arr-buoy-r", 1 - weightProg * 0.45, 7)}
      {weightProg > 0.15
        ? worldForceArrow(cs, v(cx, y0 + 0.85, cz), v(cx, y0 + 0.42, cz), C.accent, "arr-weight-dn", weightProg, 9)
        : null}
      {sourceCard("Sumber: MLIT Edogawa River Office · Ebara", 0.92, "src-s04c")}
    </g>
  );

  return { nodes, overlay };
};

/** Helper to draw a textured vertical concrete face with Lambert shading. */
export const shadedTexWall = (
  cs: CamSpace,
  env: Env,
  pts: V3[],
  normal: V3,
  baseColor: string,
  layers: ("plaster" | "stone" | "patches" | "wood" | "fabric")[],
  key: string,
  seed: number,
): Node | null => {
  const c = pts.reduce((a, p) => add(a, scale(p, 1 / pts.length)), v(0, 0, 0));
  const d = depthOf(cs, c);
  const fill = lightFace(baseColor, normal, env);
  const sw = strokeAt(cs, d);
  const el = texQuad(cs, pts, fill, layers, key, seed, sw);
  return el ? { d, el } : null;
};

/** Flat ground polygon with optional stroke (wrapper re-exported for cleanliness). */
export { flat, flatNode };
