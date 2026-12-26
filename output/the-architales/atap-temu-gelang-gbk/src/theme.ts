import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 471;
const s05Start = spec.scenes[4]?.startFrame ?? 1245;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

/** Maps semantic theme tokens into Kit.tsx FigureTheme without hardcoding hex colours. */
export const figureTheme = (t: Theme): FigureTheme => ({
  outline: t.outline,
  skin: t.skin,
  strokeCharacter: t.strokeCharacter,
  masShirt: t.sky,
  masCollar: t.textSoft,
  wifeShirt: t.accent2,
  wifeHijab: t.structure,
  trousers: t.panel,
  skirt: t.panel,
  shoe: t.outline,
  panel: t.panel,
  text: t.text,
  bubble: t.text,
  bubbleText: t.panel,
  fontDisplay: t.fontDisplay,
});

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
