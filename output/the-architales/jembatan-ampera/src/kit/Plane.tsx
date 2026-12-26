import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { cameraAt, type ShotKey } from "./Camera";

const W = 1080;
const H = 1920;

/**
 * One parallax plane of the virtual camera, drawn as an SVG transform, so zooms past 3x stay sharp.
 * `depth` scales pan and zoom the same way as `Layer` in Camera.tsx.
 */
export const Plane: React.FC<{ keys: ShotKey[]; depth?: number; children: React.ReactNode }> = ({ keys, depth = 1, children }) => {
  const camera = cameraAt(keys, useCurrentFrame());
  const cx = W / 2 + (camera.cx - W / 2) * depth;
  const cy = H / 2 + (camera.cy - H / 2) * depth;
  const z = 1 + (camera.zoom - 1) * depth;
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", overflow: "hidden" }}>
        <g transform={`translate(${(W / 2 - cx * z).toFixed(2)} ${(H / 2 - cy * z).toFixed(2)}) scale(${z.toFixed(4)})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};
