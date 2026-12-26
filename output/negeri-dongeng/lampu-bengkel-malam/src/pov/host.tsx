// Project bridge for motion-kit/pov/engine.tsx. Reads all colours from src/theme.ts (semantic tokens).
export { T, mixHex } from "../theme";

export const frostFilter = (fz: number) =>
  fz > 0.001
    ? `saturate(${(1 - 0.72 * fz).toFixed(3)}) brightness(${(1 + 0.06 * fz).toFixed(3)}) hue-rotate(${(-12 * fz).toFixed(1)}deg)`
    : undefined;
