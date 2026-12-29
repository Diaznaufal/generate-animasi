import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 780;
const s05Start = spec.scenes[4]?.startFrame ?? 1263;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

export type CastVariant =
  | "darman"
  | "darmanOld"
  | "collector"
  | "kidA"
  | "kidB"
  | "neighbor"
  | "visitorA"
  | "visitorB";

/** Semantic figure theme for Pak Darman, scrap-collector neighbor, kampung kids, and returning grown-ups. */
export const figureTheme = (t: Theme, variant: CastVariant = "darman"): FigureTheme => {
  const base = {
    outline: t.outline,
    skin: t.skin,
    strokeCharacter: t.strokeCharacter,
    trousers: t.darmanTrousers,
    skirt: t.darmanTrousers,
    shoe: t.outline,
    panel: t.panel,
    text: t.text,
    bubble: t.text,
    bubbleText: t.panel,
    fontDisplay: t.fontDisplay,
  };

  if (variant === "darmanOld") {
    return {
      ...base,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      masShirt: mixHex(t.darmanShirt, t.textSoft, 0.25),
      masCollar: t.text,
      wifeShirt: t.darmanShirt,
      wifeHijab: t.alleyWall,
    };
  }
  if (variant === "collector") {
    return {
      ...base,
      masShirt: t.neighborCollectorShirt,
      masCollar: t.textSoft,
      wifeShirt: t.neighborCollectorShirt,
      wifeHijab: t.alleyWall,
    };
  }
  if (variant === "kidA") {
    return {
      ...base,
      masShirt: t.kidShirtA,
      masCollar: t.bookPaper,
      wifeShirt: t.kidShirtA,
      wifeHijab: t.bookTeal,
    };
  }
  if (variant === "kidB") {
    return {
      ...base,
      masShirt: t.kidShirtB,
      masCollar: t.bookPaper,
      wifeShirt: t.kidShirtB,
      wifeHijab: t.bookYellow,
    };
  }
  if (variant === "neighbor") {
    return {
      ...base,
      masShirt: mixHex(t.bookBlue, t.alleyWall, 0.25),
      masCollar: t.textSoft,
      wifeShirt: t.accent2,
      wifeHijab: t.structure,
    };
  }
  if (variant === "visitorA") {
    return {
      ...base,
      masShirt: t.visitorShirtA,
      masCollar: t.bookTeal,
      wifeShirt: t.visitorShirtA,
      wifeHijab: t.bookTeal,
    };
  }
  if (variant === "visitorB") {
    return {
      ...base,
      masShirt: t.visitorShirtB,
      masCollar: t.visitorShirtA,
      wifeShirt: t.bookPaper,
      wifeHijab: t.woodWarm,
    };
  }
  // Default: Pak Darman (warm faded work shirt)
  return {
    ...base,
    masShirt: t.darmanShirt,
    masCollar: t.clothRag,
    wifeShirt: t.accent2,
    wifeHijab: t.structure,
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
