import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s03Start = spec.scenes[2]?.startFrame ?? 840;
const s05Start = spec.scenes[4]?.startFrame ?? 1314;

export const themeAt = themeTimeline([
  { light: "warm" },
  { light: "night", from: Math.max(0, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

export type CastVariant =
  | "lastri"
  | "lastriOld"
  | "neighborTailor"
  | "laborerParent"
  | "schoolChildWorn"
  | "schoolChildNeat"
  | "alumniTeacher"
  | "alumniNurse"
  | "alumniOffice";

/** Semantic figure theme for Bu Lastri, market neighbor, laborer family, school child, and adult alumni. */
export const figureTheme = (t: Theme, variant: CastVariant = "lastri"): FigureTheme => {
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

  if (variant === "lastriOld") {
    return {
      ...base,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      masShirt: mixHex(t.lastriBlouse, t.textSoft, 0.25),
      masCollar: t.text,
      wifeShirt: mixHex(t.lastriBlouse, t.textSoft, 0.22),
      wifeHijab: t.lastriHairGray,
      skirt: mixHex(t.panel, t.lastriHairGray, 0.12),
    };
  }
  if (variant === "neighborTailor") {
    return {
      ...base,
      masShirt: t.modernShopFrame,
      masCollar: t.gownCream,
      wifeShirt: t.gownRose,
      wifeHijab: t.gownCream,
      skirt: t.modernShopFrame,
    };
  }
  if (variant === "laborerParent") {
    return {
      ...base,
      masShirt: t.parentShirt,
      masCollar: t.scrapWhiteWorn,
      wifeShirt: t.parentShirt,
      wifeHijab: mixHex(t.parentShirt, t.kioskWoodDark, 0.3),
      skirt: t.kioskWoodDark,
    };
  }
  if (variant === "schoolChildWorn") {
    return {
      ...base,
      masShirt: t.scrapWhiteWorn,
      masCollar: t.scrapRedDark,
      trousers: t.scrapRedDark,
      wifeShirt: t.scrapWhiteWorn,
      wifeHijab: t.scrapWhiteWorn,
      skirt: t.scrapRedDark,
    };
  }
  if (variant === "schoolChildNeat") {
    return {
      ...base,
      masShirt: t.scrapWhite,
      masCollar: t.scrapRed,
      trousers: t.scrapRed,
      wifeShirt: t.scrapWhite,
      wifeHijab: t.scrapWhite,
      skirt: t.scrapRed,
    };
  }
  if (variant === "alumniTeacher") {
    return {
      ...base,
      masShirt: t.uniformKhaki,
      masCollar: t.scrapWhite,
      trousers: mixHex(t.uniformKhaki, t.panel, 0.45),
      wifeShirt: t.uniformKhaki,
      wifeHijab: mixHex(t.uniformKhaki, t.kioskWoodDark, 0.35),
      skirt: mixHex(t.uniformKhaki, t.panel, 0.45),
    };
  }
  if (variant === "alumniNurse") {
    return {
      ...base,
      masShirt: t.uniformNurse,
      masCollar: t.sewingNewAccent,
      trousers: t.uniformNurse,
      wifeShirt: t.uniformNurse,
      wifeHijab: t.uniformNurse,
      skirt: mixHex(t.uniformNurse, t.modernShopGlass, 0.25),
    };
  }
  if (variant === "alumniOffice") {
    return {
      ...base,
      masShirt: t.uniformOffice,
      masCollar: t.scrapWhite,
      trousers: t.panel,
      wifeShirt: t.uniformOffice,
      wifeHijab: t.gownCream,
      skirt: t.panel,
    };
  }
  // Default: Bu Lastri (warm sage-teal work blouse, cream headscarf, dark skirt)
  return {
    ...base,
    masShirt: t.lastriBlouse,
    masCollar: t.scrapWhite,
    wifeShirt: t.lastriBlouse,
    wifeHijab: t.gownCream,
    skirt: t.panel,
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
