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
  fontBody: warm.fontBody,
  c: {
    skyTop: ext["color.prop.skyTop"],
    skyDeep: ext["color.prop.skyDeep"],
    skyLow: ext["color.prop.skyLow"],
    sunLight: ext["color.prop.sunLight"],
    shadeCool: night.horizon,
    lampWarm: warm.accent,
    groundShadow: night.panel,
    freeze: ext["color.prop.forceFlow"],
    // Modern technician & visitors (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.turbineSteel"],
    kamuCollar: ext["color.prop.safetyYellow"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forceFlow"],
    // Kuil Bawah Tanah Tokyo architectural, water & subterranean tokens
    concreteLight: ext["color.prop.concreteLight"],
    concreteMid: ext["color.prop.concreteMid"],
    concreteDark: ext["color.prop.concreteDark"],
    concreteWet: ext["color.prop.concreteWet"],
    pitchGrass: ext["color.prop.pitchGrass"],
    pitchDark: ext["color.prop.pitchDark"],
    pitchLine: ext["color.prop.pitchLine"],
    soilCross: ext["color.prop.soilCross"],
    soilDeep: ext["color.prop.soilDeep"],
    floodWater: ext["color.prop.floodWater"],
    floodFoam: ext["color.prop.floodFoam"],
    groundWater: ext["color.prop.groundWater"],
    stormCloud: ext["color.prop.stormCloud"],
    turbineSteel: ext["color.prop.turbineSteel"],
    turbineAccent: ext["color.prop.turbineAccent"],
    safetyYellow: ext["color.prop.safetyYellow"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothAccent: ext["color.prop.clothAccent"],
    forceUplift: ext["color.prop.forceUplift"],
    forceFlow: ext["color.prop.forceFlow"],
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
