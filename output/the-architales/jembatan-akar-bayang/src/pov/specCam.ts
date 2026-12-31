import type { GlowLight, LightBeat, MoodKey, MoveEase, RayLight } from "../components/Cinema";
import { k, makeCamera, type ShotBase } from "./engine";
import { v } from "./proj";

export interface SpecKey {
  at: number;
  pos: number[];
  target: number[];
  f?: number;
  roll?: number;
  ease?: string;
}

export interface SpecShot {
  id: string;
  start: number;
  end: number;
  drift: number;
  focus: number;
  dof: number;
  keys: SpecKey[];
}

export interface SpecScene {
  id: string;
  startFrame: number;
  durationInFrames: number;
  shots: SpecShot[];
  impacts?: number[];
  lighting: {
    mood: { at: number; mood: string }[];
    lights: {
      x: number;
      y: number;
      radius: number;
      color: string;
      intensity?: number;
      kind?: string;
    }[];
    rays?: {
      x: number;
      y: number;
      angle: number;
      length: number;
      spread: number;
      count?: number;
      color: string;
      intensity?: number;
    }[];
    beats?: {
      at: number;
      kind: string;
      color?: string;
      length?: number;
    }[];
  };
}

const DEFAULT_FOCAL_PX = 1040;

export function buildSceneCamera(scene: SpecScene) {
  const shots: ShotBase[] = scene.shots.map((s) => ({
    drift: s.drift,
    focus: s.focus,
    dof: s.dof,
    keys: s.keys.map((q) =>
      k(
        q.at,
        v(q.pos[0], q.pos[1], q.pos[2]),
        v(q.target[0], q.target[1], q.target[2]),
        q.f ?? DEFAULT_FOCAL_PX,
        (q.ease ?? "linear") as MoveEase,
        q.roll ?? 0,
      ),
    ),
  }));
  const starts = scene.shots.map((s) => s.keys[0].at);
  const shotIds = scene.shots.map((s) => s.id);
  const impacts = (scene.impacts ?? []).map((localAt) => ({ at: scene.startFrame + localAt, amp: 0.75 }));
  const cam = makeCamera(shots, starts, { impacts });
  return { cam, starts, shotIds };
}

export function sceneLightingProps(scene: SpecScene) {
  const mood: MoodKey[] = scene.lighting.mood.map((m) => ({
    at: m.at,
    mood: m.mood as MoodKey["mood"],
  }));
  const lights: GlowLight[] = scene.lighting.lights.map((l) => ({
    x: l.x,
    y: l.y,
    radius: l.radius,
    color: l.color,
    intensity: l.intensity ?? 0.32,
    kind: (l.kind ?? "glow") as GlowLight["kind"],
  }));
  const rays: RayLight[] = (scene.lighting.rays ?? []).map((r) => ({
    x: r.x,
    y: r.y,
    angle: r.angle,
    length: r.length,
    spread: r.spread,
    count: r.count ?? 4,
    color: r.color,
    intensity: r.intensity ?? 0.32,
  }));
  const beats: LightBeat[] = (scene.lighting.beats ?? []).map((b) => ({
    at: b.at,
    kind: b.kind as LightBeat["kind"],
    color: b.color,
    length: b.length,
  }));
  return { mood, lights, rays, beats };
}
