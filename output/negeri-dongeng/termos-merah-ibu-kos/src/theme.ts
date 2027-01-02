import styleTokens from "../.motion/style-tokens.json";
import spec from "../.motion/production-spec.json";
import { createTheme, mixHex } from "./kit/theme";
import type { FigureTheme } from "./art/Kit";

export { mixHex };
export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

const s02Start = spec.scenes[1]?.startFrame ?? 347;
const s03Start = spec.scenes[2]?.startFrame ?? 850;
const s05Start = spec.scenes[4]?.startFrame ?? 1331;

export const themeAt = themeTimeline([
  { light: "night" },
  { light: "warm", from: Math.max(0, s02Start - 8), blend: 14 },
  { light: "night", from: Math.max(s02Start + 40, s03Start - 8), blend: 16 },
  { light: "gold", from: Math.max(s03Start + 40, s05Start - 6), blend: 18 },
]);

export type CastVariant =
  | "ratna"
  | "ratnaOld"
  | "modernTenant"
  | "perantauRain"
  | "perantauSick"
  | "neighbor"
  | "alumniCream"
  | "alumniTeal"
  | "alumniTerracotta";

/** Semantic figure theme for Bu Ratna, perantau tenants, neighbor, and adult Lebaran alumni. */
export const figureTheme = (t: Theme, variant: CastVariant = "ratna"): FigureTheme => {
  const base = {
    outline: t.outline,
    skin: t.skin,
    strokeCharacter: t.strokeCharacter,
    trousers: t.panel,
    skirt: t.ratnaSarung,
    shoe: t.outline,
    panel: t.panel,
    text: t.text,
    bubble: t.text,
    bubbleText: t.panel,
    fontDisplay: t.fontDisplay,
  };

  if (variant === "ratnaOld") {
    return {
      ...base,
      skin: mixHex(t.skin, t.textSoft, 0.14),
      masShirt: mixHex(t.ratnaBlouse, t.textSoft, 0.22),
      masCollar: t.text,
      wifeShirt: mixHex(t.ratnaBlouse, t.textSoft, 0.2),
      wifeHijab: t.ratnaHairGray,
      skirt: mixHex(t.ratnaSarung, t.ratnaHairGray, 0.14),
    };
  }
  if (variant === "modernTenant") {
    return {
      ...base,
      masShirt: t.modernKosFrame,
      masCollar: t.modernKosWall,
      wifeShirt: t.modernKosFrame,
      wifeHijab: t.modernKosWall,
      trousers: t.panel,
      skirt: t.panel,
    };
  }
  if (variant === "perantauRain") {
    return {
      ...base,
      masShirt: t.rainJacketNavy,
      masCollar: t.modernKosGlass,
      trousers: mixHex(t.panel, t.rainJacketNavy, 0.35),
      wifeShirt: t.rainJacketNavy,
      wifeHijab: t.modernKosGlass,
      skirt: t.panel,
    };
  }
  if (variant === "perantauSick") {
    return {
      ...base,
      masShirt: mixHex(t.kosPlaster, t.text, 0.35),
      masCollar: t.compressCloth,
      trousers: t.ratnaSarung,
      wifeShirt: mixHex(t.kosPlaster, t.text, 0.35),
      wifeHijab: t.compressCloth,
      skirt: t.ratnaSarung,
    };
  }
  if (variant === "neighbor") {
    return {
      ...base,
      masShirt: t.neighborShirt,
      masCollar: t.kosPlaster,
      trousers: t.kosWoodDark,
      wifeShirt: t.neighborShirt,
      wifeHijab: mixHex(t.neighborShirt, t.kosWoodDark, 0.25),
      skirt: t.kosWoodDark,
    };
  }
  if (variant === "alumniCream") {
    return {
      ...base,
      masShirt: t.lebaranCream,
      masCollar: t.accent,
      trousers: mixHex(t.kosWoodDark, t.panel, 0.45),
      wifeShirt: t.lebaranCream,
      wifeHijab: mixHex(t.lebaranCream, t.accent, 0.22),
      skirt: mixHex(t.kosWoodDark, t.panel, 0.35),
    };
  }
  if (variant === "alumniTeal") {
    return {
      ...base,
      masShirt: t.lebaranTeal,
      masCollar: t.lebaranCream,
      trousers: t.panel,
      wifeShirt: t.lebaranTeal,
      wifeHijab: t.lebaranCream,
      skirt: mixHex(t.lebaranTeal, t.panel, 0.35),
    };
  }
  if (variant === "alumniTerracotta") {
    return {
      ...base,
      masShirt: t.lebaranTerracotta,
      masCollar: t.lebaranCream,
      trousers: t.ratnaSarung,
      wifeShirt: t.lebaranTerracotta,
      wifeHijab: t.lebaranCream,
      skirt: t.ratnaSarung,
    };
  }
  // Default: Bu Ratna (warm sage house blouse, warm cream scarf, dark skirt)
  return {
    ...base,
    masShirt: t.ratnaBlouse,
    masCollar: t.lebaranCream,
    wifeShirt: t.ratnaBlouse,
    wifeHijab: t.lebaranCream,
    skirt: t.ratnaSarung,
  };
};

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};
