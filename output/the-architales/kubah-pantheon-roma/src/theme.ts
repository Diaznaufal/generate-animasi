import styleTokens from "../.motion/style-tokens.json";
import { createTheme, mixHex } from "./kit/theme";

export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;
export { mixHex };

export const mergedStyleTokens: Record<string, string | number> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};

const warm = getTheme("warm");
const night = getTheme("night");
const ext = styleTokens.projectExtensions as Record<string, string>;

/** Global theme consumed by pov/engine.tsx, pov/Figure.tsx, and art/Kit.tsx. All values come from style-tokens.json. */
export const T = {
  outline: warm.outline,
  skin: warm.skin,
  stroke: warm.strokeCharacter,
  strokeEnv: warm.strokeEnvironment,
  panel: warm.panel,
  text: warm.text,
  font: warm.fontDisplay,
  c: {
    skyTop: ext["color.prop.skyTop"],
    skyDeep: ext["color.prop.skyDeep"],
    skyLow: ext["color.prop.skyLow"],
    sunLight: ext["color.prop.sunLight"],
    shadeCool: night.horizon,
    lampWarm: warm.accent,
    groundShadow: night.panel,
    freeze: ext["color.prop.forceLock"],
    // Present-day museum visitors (Kit.tsx Person rig)
    kamuJacket: warm.sky,
    kamuCollar: warm.text,
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forceLock"],
    // Pantheon architectural & analytical tokens
    travertine: ext["color.prop.travertine"],
    tuffStone: ext["color.prop.tuffStone"],
    romanBrick: ext["color.prop.romanBrick"],
    pumiceLight: ext["color.prop.pumiceLight"],
    cofferShadow: ext["color.prop.cofferShadow"],
    marbleLight: ext["color.prop.marbleLight"],
    marbleOchre: ext["color.prop.marbleOchre"],
    marbleDark: ext["color.prop.marbleDark"],
    rainDrop: ext["color.prop.rainDrop"],
    forceStress: ext["color.prop.forceStress"],
    forceLock: ext["color.prop.forceLock"],
    romanFoliage: ext["color.prop.romanFoliage"],
    clothAccent: ext["color.prop.clothAccent"],
    woodBench: warm.floor,
    accent: warm.accent,
    accentSecondary: warm.accent2,
    panel: warm.panel,
    panelNight: night.panel,
    text: warm.text,
    textSecondary: warm.textSoft,
    nightSkyTop: night.sky,
    nightSkyLow: night.horizon,
  } as Record<string, string>,
};
