import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 873;
const s05Start = spec.scenes[4]?.startFrame ?? 1349;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

export type CastVariant =
  | "sri"
  | "sriOld"
  | "villager"
  | "mother"
  | "doctor"
  | "nurse"
  | "carpenter";

/** Semantic figure theme for Bidan Sri, night villagers, village mother, and grown village children. */
export const figureTheme = (t: Theme, variant: CastVariant = "sri"): FigureTheme => {
  const base = {
    outline: t.outline,
    skin: t.skin,
    strokeCharacter: t.strokeCharacter,
    trousers: t.darkTrousers,
    skirt: mixHex(t.darkTrousers, t.woodDark, 0.3),
    shoe: t.outline,
    panel: t.panel,
    text: t.text,
    bubble: t.text,
    bubbleText: t.panel,
    fontDisplay: t.fontDisplay,
  };

  if (variant === "sriOld") {
    return {
      ...base,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      masShirt: mixHex(t.bidanCoat, t.textSoft, 0.18),
      masCollar: t.bidanScarf,
      wifeShirt: mixHex(t.bidanCoat, t.textSoft, 0.18),
      wifeHijab: t.sriHairGray,
    };
  }
  if (variant === "villager") {
    return {
      ...base,
      masShirt: t.villagerJacket,
      masCollar: t.textSoft,
      trousers: t.darkTrousers,
      wifeShirt: t.villagerJacket,
      wifeHijab: t.woodDark,
    };
  }
  if (variant === "mother") {
    return {
      ...base,
      masShirt: t.motherShirt,
      masCollar: t.textSoft,
      wifeShirt: t.motherShirt,
      wifeHijab: mixHex(t.woodWarm, t.motherShirt, 0.35),
    };
  }
  if (variant === "doctor") {
    return {
      ...base,
      masShirt: t.doctorCoat,
      masCollar: t.nurseShirt,
      trousers: t.darkTrousers,
      wifeShirt: t.doctorCoat,
      wifeHijab: t.nurseShirt,
    };
  }
  if (variant === "nurse") {
    return {
      ...base,
      masShirt: t.nurseShirt,
      masCollar: t.doctorCoat,
      trousers: t.darkTrousers,
      wifeShirt: t.nurseShirt,
      wifeHijab: t.doctorCoat,
    };
  }
  if (variant === "carpenter") {
    return {
      ...base,
      masShirt: t.carpenterShirt,
      masCollar: t.woodNew,
      trousers: t.woodDark,
      wifeShirt: t.carpenterShirt,
      wifeHijab: t.woodWarm,
    };
  }
  // Default: Bidan Sri (Indonesian village midwife modern uniform & soft blue scarf)
  return {
    ...base,
    masShirt: t.bidanCoat,
    masCollar: t.bidanScarf,
    wifeShirt: t.bidanCoat,
    wifeHijab: t.bidanScarf,
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
