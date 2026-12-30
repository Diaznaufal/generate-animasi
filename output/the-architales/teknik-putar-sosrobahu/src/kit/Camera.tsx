import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { curveAt } from "./keyCurve";

export interface ShotKey {
  at: number;
  cx: number;
  cy: number;
  zoom: number;
}

export interface LayerProps {
  keys: ShotKey[];
  depth?: number;
  blur?: number;
  creep?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const GLIDE = Easing.bezier(0.33, 0, 0.67, 1);
const STAGE_WIDTH = 1080;
const STAGE_HEIGHT = 1920;

/**
 * Where the camera is at `frame`. Every move is a glide. Two moves in a row that keep going the same way pass the
 * key between them at speed (keyCurve.ts, copy it next to this file); a hold or a turn back still rests at the key.
 */
export const cameraAt = (keys: ShotKey[], frame: number) => {
  const ats = keys.map((key) => key.at);
  const curve = (values: number[]) => curveAt(ats, values, [], frame, { glide: GLIDE });
  return { cx: curve(keys.map((key) => key.cx)), cy: curve(keys.map((key) => key.cy)), zoom: curve(keys.map((key) => key.zoom)) };
};

/** One parallax plane of the virtual camera. Each key says where the camera looks at a frame. */
export const Layer: React.FC<LayerProps> = ({ keys, depth = 1, blur = 0, creep = 0, style, children }) => {
  const frame = useCurrentFrame();
  const camera = cameraAt(keys, frame);
  const cx = STAGE_WIDTH / 2 + (camera.cx - STAGE_WIDTH / 2) * depth;
  const cy = STAGE_HEIGHT / 2 + (camera.cy - STAGE_HEIGHT / 2) * depth;
  const zoom = (1 + (camera.zoom - 1) * depth) * (1 + frame * creep * depth);

  return (
    <AbsoluteFill
      style={{
        transformOrigin: "0 0",
        translate: `${(STAGE_WIDTH / 2 - cx * zoom).toFixed(2)}px ${(STAGE_HEIGHT / 2 - cy * zoom).toFixed(2)}px`,
        scale: `${zoom.toFixed(4)}`,
        filter: blur > 0 ? `blur(${blur.toFixed(1)}px)` : undefined,
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
        width={STAGE_WIDTH}
        height={STAGE_HEIGHT}
        style={{ overflow: "visible", position: "absolute" }}
      >
        {children}
      </svg>
    </AbsoluteFill>
  );
};

export const ease = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.67, 1),
  });
