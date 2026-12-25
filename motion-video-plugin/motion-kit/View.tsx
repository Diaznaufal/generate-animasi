import React from "react";
import { useCurrentFrame } from "remotion";
import { cameraAt, type ShotKey } from "./Camera";

/** Zoom of the camera at the current frame. */
export const useZoom = (keys: ShotKey[]) => cameraAt(keys, useCurrentFrame()).zoom;

/** A camera drawn as an SVG transform, so deep zooms into the womb stay sharp. */
export const View: React.FC<{ keys: ShotKey[]; children: React.ReactNode }> = ({ keys, children }) => {
  const { cx, cy, zoom: z } = cameraAt(keys, useCurrentFrame());
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform={`translate(${(540 - cx * z).toFixed(2)} ${(960 - cy * z).toFixed(2)}) scale(${z.toFixed(4)})`}>{children}</g>
    </svg>
  );
};
