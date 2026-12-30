import spec from "../.motion/production-spec.json";
import styleTokens from "../.motion/style-tokens.json";
import type { FigureTheme } from "./art/Kit";
import { createTheme, mixHex } from "./kit/theme";

export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;
export { mixHex };

export const ALL_TOKENS: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};

const s02Start = spec.scenes[1].startFrame;
const s03Start = spec.scenes[2].startFrame;
const s05Start = spec.scenes[4].startFrame;

export const themeAt = themeTimeline([
  { light: "night" },
  { light: "warm", from: s02Start, blend: 20 },
  { light: "night", from: s03Start, blend: 20 },
  { light: "gold", from: s05Start, blend: 24 },
]);

export interface CharacterColors {
  shirt: string;
  collar?: string;
  trousers?: string;
  skirt?: string;
  hijab?: string;
  shoe?: string;
}

/** Builds a FigureTheme from semantic tokens for any cast member without hardcoding hex values. */
export const makeFigureTheme = (t: Theme, c: CharacterColors): FigureTheme => ({
  outline: t.outline,
  skin: t.skin,
  strokeCharacter: t.strokeCharacter,
  masShirt: c.shirt,
  masCollar: c.collar ?? mixHex(c.shirt, t.text, 0.35),
  wifeShirt: c.shirt,
  wifeHijab: c.hijab ?? t.motherJacket,
  trousers: c.trousers ?? t.darkTrousers,
  skirt: c.skirt ?? c.trousers ?? t.darkTrousers,
  shoe: c.shoe ?? t.woodDark,
  panel: t.panel,
  text: t.text,
  bubble: t.text,
  bubbleText: t.panel,
  fontDisplay: t.fontDisplay,
});
