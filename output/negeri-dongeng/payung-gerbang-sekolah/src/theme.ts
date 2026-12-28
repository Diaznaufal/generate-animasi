import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 816;
const s05Start = spec.scenes[4]?.startFrame ?? 1313;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

/** Base figure theme for Pak Yanto (school janitor work shirt) & adult modern figures. */
export const figureTheme = (t: Theme, variant: "janitor" | "old" | "student" | "citizen" = "janitor"): FigureTheme => {
  if (variant === "student") {
    return {
      outline: t.outline,
      skin: t.skin,
      strokeCharacter: t.strokeCharacter,
      masShirt: t.uniformWhite,
      masCollar: t.uniformRed,
      wifeShirt: t.uniformWhite,
      wifeHijab: t.uniformWhite,
      trousers: t.uniformRed,
      skirt: t.uniformRed,
      shoe: t.outline,
      panel: t.panel,
      text: t.text,
      bubble: t.text,
      bubbleText: t.panel,
      fontDisplay: t.fontDisplay,
    };
  }
  if (variant === "old") {
    return {
      outline: t.outline,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      strokeCharacter: t.strokeCharacter,
      masShirt: mixHex(t.textSoft, t.janitorShirt, 0.25),
      masCollar: t.text,
      wifeShirt: t.umbrellaOchre,
      wifeHijab: t.alleyWall,
      trousers: t.panel,
      skirt: t.panel,
      shoe: t.outline,
      panel: t.panel,
      text: t.text,
      bubble: t.text,
      bubbleText: t.panel,
      fontDisplay: t.fontDisplay,
    };
  }
  if (variant === "citizen") {
    return {
      outline: t.outline,
      skin: t.skin,
      strokeCharacter: t.strokeCharacter,
      masShirt: t.umbrellaTeal,
      masCollar: t.text,
      wifeShirt: t.umbrellaOchre,
      wifeHijab: t.umbrellaRed,
      trousers: t.panel,
      skirt: t.panel,
      shoe: t.outline,
      panel: t.panel,
      text: t.text,
      bubble: t.text,
      bubbleText: t.panel,
      fontDisplay: t.fontDisplay,
    };
  }
  return {
    outline: t.outline,
    skin: t.skin,
    strokeCharacter: t.strokeCharacter,
    masShirt: t.janitorShirt,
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
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
