import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 840;
const s05Start = spec.scenes[4]?.startFrame ?? 1303;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

export type CastVariant =
  | "marni"
  | "marniOld"
  | "migrant"
  | "neighborVendor"
  | "adultA"
  | "adultB";

/** Semantic figure theme for Bu Marni, migrant workers/students, neighboring stall vendor, and returning adults. */
export const figureTheme = (t: Theme, variant: CastVariant = "marni"): FigureTheme => {
  const base = {
    outline: t.outline,
    skin: t.skin,
    strokeCharacter: t.strokeCharacter,
    trousers: t.panel,
    skirt: mixHex(t.woodDark, t.panel, 0.35),
    shoe: t.outline,
    panel: t.panel,
    text: t.text,
    bubble: t.text,
    bubbleText: t.panel,
    fontDisplay: t.fontDisplay,
  };

  if (variant === "marniOld") {
    return {
      ...base,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      masShirt: mixHex(t.marniShirt, t.textSoft, 0.24),
      masCollar: t.text,
      wifeShirt: mixHex(t.marniShirt, t.textSoft, 0.24),
      wifeHijab: t.marniHairGray,
    };
  }
  if (variant === "migrant") {
    return {
      ...base,
      masShirt: t.migrantShirtA,
      masCollar: t.textSoft,
      trousers: t.migrantBag,
      wifeShirt: t.migrantShirtA,
      wifeHijab: t.alleyWall,
    };
  }
  if (variant === "neighborVendor") {
    return {
      ...base,
      masShirt: t.neighborVendorShirt,
      masCollar: t.priceNote,
      wifeShirt: t.neighborVendorShirt,
      wifeHijab: t.woodWarm,
    };
  }
  if (variant === "adultA") {
    return {
      ...base,
      masShirt: t.adultShirtA,
      masCollar: t.adultShirtB,
      trousers: t.panel,
      wifeShirt: t.adultShirtA,
      wifeHijab: t.adultShirtB,
    };
  }
  if (variant === "adultB") {
    return {
      ...base,
      masShirt: t.adultShirtB,
      masCollar: t.adultShirtA,
      trousers: t.migrantBag,
      wifeShirt: t.adultShirtA,
      wifeHijab: t.woodWarm,
    };
  }
  // Default: Bu Marni (calm sage green modern Indonesian home top & warm headscarf)
  return {
    ...base,
    masShirt: t.marniShirt,
    masCollar: t.marniApron,
    wifeShirt: t.marniShirt,
    wifeHijab: mixHex(t.woodWarm, t.marniApron, 0.32),
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
