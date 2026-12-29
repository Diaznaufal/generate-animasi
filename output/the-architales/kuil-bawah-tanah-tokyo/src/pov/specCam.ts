import type { GlowLight, LightBeat, MoodKey, MoveEase, RayLight } from "../components/Cinema";
import { makeCamera, type Impact, type Key, type ShotBase } from "./engine";
import { v } from "./proj";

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

export interface SpecLighting {
  mood: { at: number; mood: string }[] | string;
  lights?: { x: number; y: number; radius: number; color: string; intensity?: number; flicker?: number; kind?: string }[];
  rays?: { x: number; y: number; angle: number; length: number; spread: number; count?: number; color: string; intensity?: number }[];
  beats?: { at: number; kind: string; color?: string; length?: number; intensity?: number }[];
}

export interface SpecScene {
  id: string;
  startFrame: number;
  durationInFrames: number;
  shots?: SpecShot[];
  impacts?: number[];
  lighting: SpecLighting;
}

export const DEFAULT_FOCAL = 935;

export function buildSceneCamera(scene: SpecScene) {
  const rawShots = scene.shots ?? [];
  const starts = rawShots.map((s) => s.keys[0]?.at ?? scene.startFrame);
  const shots: ShotBase[] = rawShots.map((s) => ({
    drift: s.drift ?? 1.5,
    focus: s.focus ?? 14,
    dof: s.dof ?? 0.18,
    keys: s.keys.map(
      (pt): Key => ({
        at: pt.at,
        pos: v(pt.pos[0], pt.pos[1], pt.pos[2]),
        target: v(pt.target[0], pt.target[1], pt.target[2]),
        f: pt.f ?? DEFAULT_FOCAL,
        roll: pt.roll ?? 0,
        ease: (pt.ease as MoveEase | undefined) ?? "glide",
      }),
    ),
  }));
  const impacts: Impact[] = (scene.impacts ?? []).map((rel) => ({
    at: scene.startFrame + rel,
    amp: 0.75,
  }));
  return {
    cam: makeCamera(shots, starts, { impacts }),
    starts,
    shotIds: rawShots.map((s) => s.id),
  };
}

export function sceneLightingProps(scene: SpecScene): {
  mood: MoodKey[];
  lights: GlowLight[];
  rays: RayLight[];
  beats: LightBeat[];
} {
  const L = scene.lighting;
  const mood: MoodKey[] =
    typeof L.mood === "string"
      ? [{ at: 0, mood: L.mood as MoodKey["mood"] }]
      : L.mood.map((m) => ({ at: m.at, mood: m.mood as MoodKey["mood"] }));
  const lights: GlowLight[] = (L.lights ?? []).map((l) => ({
    x: l.x,
    y: l.y,
    radius: l.radius,
    color: l.color,
    intensity: l.intensity,
    flicker: l.flicker,
    kind: (l.kind as GlowLight["kind"]) ?? "glow",
  }));
  const rays: RayLight[] = (L.rays ?? []).map((r) => ({
    x: r.x,
    y: r.y,
    angle: r.angle,
    length: r.length,
    spread: r.spread,
    count: r.count,
    color: r.color,
    intensity: r.intensity,
  }));
  const beats: LightBeat[] = (L.beats ?? []).map((b) => ({
    at: b.at,
    kind: b.kind as LightBeat["kind"],
    color: b.color,
    length: b.length,
    intensity: b.intensity,
  }));
  return { mood, lights, rays, beats };
}
