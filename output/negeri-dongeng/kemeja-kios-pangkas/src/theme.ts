import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 826;
const s05Start = spec.scenes[4]?.startFrame ?? 1302;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

export type CastVariant =
  | "karno"
  | "karnoOld"
  | "applicant"
  | "applicantWhite"
  | "workerA"
  | "workerB"
  | "citizen";

/** Semantic figure theme for Pak Karno, young job applicants, alley citizens, and returning office workers. */
export const figureTheme = (t: Theme, variant: CastVariant = "karno"): FigureTheme => {
  const base = {
    outline: t.outline,
    skin: t.skin,
    strokeCharacter: t.strokeCharacter,
    trousers: t.panel,
    skirt: t.panel,
    shoe: t.outline,
    panel: t.panel,
    text: t.text,
    bubble: t.text,
    bubbleText: t.panel,
    fontDisplay: t.fontDisplay,
  };

  if (variant === "karnoOld") {
    return {
      ...base,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      masShirt: mixHex(t.karnoShirt, t.textSoft, 0.22),
      masCollar: t.text,
      wifeShirt: t.karnoShirt,
      wifeHijab: t.alleyWall,
    };
  }
  if (variant === "applicant") {
    return {
      ...base,
      masShirt: t.applicantShirt,
      masCollar: t.shirtCreased,
      wifeShirt: t.applicantShirt,
      wifeHijab: t.alleyWall,
    };
  }
  if (variant === "applicantWhite") {
    return {
      ...base,
      masShirt: t.shirtWhite,
      masCollar: t.textSoft,
      wifeShirt: t.shirtWhite,
      wifeHijab: t.curtainTeal,
    };
  }
  if (variant === "workerA") {
    return {
      ...base,
      masShirt: t.shirtWhite,
      masCollar: t.modernShopGlass,
      wifeShirt: t.shirtWhite,
      wifeHijab: t.barberApron,
    };
  }
  if (variant === "workerB") {
    return {
      ...base,
      masShirt: mixHex(t.modernShopGlass, t.shirtWhite, 0.45),
      masCollar: t.shirtWhite,
      wifeShirt: t.envelopeCream,
      wifeHijab: t.curtainTeal,
    };
  }
  if (variant === "citizen") {
    return {
      ...base,
      masShirt: t.curtainTeal,
      masCollar: t.textSoft,
      wifeShirt: t.accent2,
      wifeHijab: t.structure,
    };
  }
  // Default: Pak Karno (warm work shirt; apron drawn via pin overlay)
  return {
    ...base,
    masShirt: t.karnoShirt,
    masCollar: t.shirtWhite,
    wifeShirt: t.accent2,
    wifeHijab: t.structure,
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
