import React from "react";
import { TexOver, type TexLayer } from "../components/Texture";
import { T, mixHex } from "../theme";
import { affineTo, k, makeCamera, strokeAt, texTf, type Env, type Impact, type Key, type Node, type ShotBase } from "./engine";
import { H, W, add, depthOf, norm, polyPts, project, scale, v, type CamSpace, type V3 } from "./proj";
import type { MoveEase } from "../components/Cinema";

export interface SpecShotKey {
  at: number;
  pos: number[];
  target: number[];
  ease?: string;
  roll?: number;
  f?: number;
}

export interface SpecShot {
  id: string;
  start: number;
  end: number;
  drift?: number;
  focus?: number;
  dof?: number;
  keys: SpecShotKey[];
}

export interface PovShot extends ShotBase {
  id: string;
  startFrame: number;
  endFrame: number;
}

const DEFAULT_FOCAL = 935;

/** Builds a makeCamera instance directly from a scene's `shots` array in production-spec.json. */
export function buildSceneCamera(specShots: SpecShot[], impacts: Impact[] = []) {
  const shots: PovShot[] = specShots.map((s) => ({
    id: s.id,
    startFrame: s.keys[0].at,
    endFrame: s.keys[s.keys.length - 1].at,
    drift: s.drift ?? 2,
    focus: s.focus ?? 14,
    dof: s.dof ?? 0.2,
    keys: s.keys.map((key): Key =>
      k(
        key.at,
        v(key.pos[0], key.pos[1], key.pos[2]),
        v(key.target[0], key.target[1], key.target[2]),
        key.f ?? DEFAULT_FOCAL,
        (key.ease as MoveEase | undefined) ?? "glide",
        key.roll ?? 0,
      ),
    ),
  }));
  const starts = shots.map((s) => s.startFrame);
  return { cam: makeCamera(shots, starts, { impacts }), shots };
}

/** Projects a 3D world polygon with world-locked TexOver grain (`tf={texTf(cs, pts)}`). */
export function texturedPoly(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  seed: number,
  key: string,
  strokeScale = 1,
  opacity = 1,
): React.ReactNode {
  const p = polyPts(cs, pts);
  if (!p) return null;
  const center = pts.reduce((acc, q) => add(acc, scale(q, 1 / pts.length)), v(0, 0, 0));
  const sw = strokeScale > 0 ? strokeAt(cs, depthOf(cs, center)) * strokeScale : 0;
  const shape = (
    <polygon
      points={p}
      fill={fill}
      stroke={sw > 0 ? T.outline : "none"}
      strokeWidth={sw}
      strokeLinejoin="round"
      opacity={opacity}
    />
  );
  const tf = texTf(cs, pts);
  return <TexOver key={key} seed={seed} shape={shape} layers={layers} tf={tf} />;
}

/** Textured world polygon wrapped as a depth-sorted Node. */
export function texturedNode(
  cs: CamSpace,
  pts: V3[],
  fill: string,
  layers: TexLayer[],
  seed: number,
  key: string,
  strokeScale = 1,
  opacity = 1,
  depthBias = 0,
): Node | null {
  const el = texturedPoly(cs, pts, fill, layers, seed, key, strokeScale, opacity);
  if (!el) return null;
  const center = pts.reduce((acc, q) => add(acc, scale(q, 1 / pts.length)), v(0, 0, 0));
  return { d: depthOf(cs, center) + depthBias, el };
}

/** Atmospheric sky for golden sunset (S05), storm tension (S03), or analytical twilight (S04). */
export function moodSky(
  cs: CamSpace,
  f: number,
  mode: "gold" | "tension" | "aha",
  sunDir: V3,
  key: string,
): React.ReactNode[] {
  const C = T.c;
  const out: React.ReactNode[] = [];
  const cp = cs.cam.pos;
  const hf = norm(v(cs.fwd.x, 0, cs.fwd.z));
  const hz = project(cs, add(cp, scale(hf, 4000)));
  const up = project(cs, add(cp, add(scale(hf, 4000), v(0, 2600, 0))));
  const x1 = hz ? hz.x : W / 2;
  const y1 = hz ? hz.y : H;
  const x2 = up ? up.x : W / 2;
  const y2 = up ? up.y : y1 - 1800;

  const palette =
    mode === "gold"
      ? { low: C.sunLight, mid: C.accentSecondary, top: C.romanBrick, cloud: C.sunLight, cloudBelly: C.accentSecondary }
      : mode === "tension"
        ? { low: C.shadeCool, mid: C.nightSkyLow, top: C.nightSkyTop, cloud: C.nightSkyLow, cloudBelly: C.panelNight }
        : { low: C.nightSkyLow, mid: C.nightSkyTop, top: C.panelNight, cloud: C.shadeCool, cloudBelly: C.nightSkyTop };

  const gid = `${key}-g`;
  out.push(
    <g key={key}>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0" stopColor={palette.low} />
          <stop offset="0.45" stopColor={palette.mid} />
          <stop offset="1" stopColor={palette.top} />
        </linearGradient>
        <radialGradient id={`${key}-sun`}>
          <stop offset="0" stopColor={C.text} stopOpacity={mode === "gold" ? 0.92 : 0.35} />
          <stop offset="0.35" stopColor={mode === "gold" ? C.sunLight : C.forceLock} stopOpacity={mode === "gold" ? 0.55 : 0.18} />
          <stop offset="1" stopColor={palette.mid} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${gid})`} />
    </g>,
  );

  const sp = project(cs, add(cp, scale(norm(sunDir), 3000)));
  if (sp && sp.x > -900 && sp.x < W + 900 && sp.y > -900 && sp.y < H + 900) {
    out.push(<circle key={`${key}-s`} cx={sp.x} cy={sp.y} r={mode === "gold" ? 620 : 420} fill={`url(#${key}-sun)`} />);
  }

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + ((i * 5) % 4) * 0.11 + f * 0.00018;
    const dist = 860;
    const h = 85 + ((i * 29) % 7) * 26;
    const c = v(cp.x + Math.cos(a) * dist, cp.y + h, cp.z + Math.sin(a) * dist);
    const q = project(cs, c);
    if (!q) continue;
    const R = (cs.cam.f * (42 + ((i * 11) % 4) * 10)) / q.z;
    if (q.x < -R * 3 || q.x > W + R * 3 || q.y < -R * 2 || q.y > H + R) continue;
    out.push(
      <g key={`${key}-cl-${i}`} opacity={mode === "gold" ? 0.72 : 0.55}>
        <ellipse cx={q.x} cy={q.y} rx={R * 1.9} ry={R * 0.55} fill={palette.cloudBelly} />
        <ellipse cx={q.x + R * 0.18} cy={q.y - R * 0.18} rx={R * 1.5} ry={R * 0.45} fill={mixHex(palette.cloud, C.text, 0.25)} />
      </g>,
    );
  }
  return out;
}

export const DAY_ENV: Env = {
  mode: "sun",
  light: norm(v(0.32, 0.88, -0.35)),
  warm: T.c.sunLight,
};

export const GOLD_ENV: Env = {
  mode: "sun",
  light: norm(v(-0.42, 0.65, -0.58)),
  warm: T.c.accent,
};

export const NIGHT_ENV: Env = {
  mode: "room",
  light: norm(v(0.25, 0.92, -0.28)),
  warm: T.c.forceLock,
  warmAmt: 0.08,
};

/**
 * Affine SVG transform mapping a local pixel canvas [0..wPx, 0..hPx] cleanly onto a 3D world quad
 * `o + U*(x/wPx) + V*(y/hPx)`. Keep wPx/hPx matching |U|/|V| so text never stretches or overflows.
 */
export function cardAffine(cs: CamSpace, o: V3, U: V3, V: V3, wPx: number, hPx: number): string | null {
  return affineTo(cs, o, scale(U, 1 / wPx), scale(V, 1 / hPx));
}
