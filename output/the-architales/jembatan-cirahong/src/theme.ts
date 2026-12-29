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
    freeze: ext["color.prop.forceFlow"],
    // Modern rider & pedestrian (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.motoBody"],
    kamuCollar: warm.text,
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forceFlow"],
    // Jembatan Cirahong architectural & valley tokens
    trussSteel: ext["color.prop.trussSteel"],
    trussSteelLight: ext["color.prop.trussSteelLight"],
    trussArch: ext["color.prop.trussArch"],
    stonePier: ext["color.prop.stonePier"],
    stonePierDark: ext["color.prop.stonePierDark"],
    woodDeck: ext["color.prop.woodDeck"],
    woodDark: ext["color.prop.woodDark"],
    railSteel: ext["color.prop.railSteel"],
    trainBody: ext["color.prop.trainBody"],
    trainCream: ext["color.prop.trainCream"],
    motoBody: ext["color.prop.motoBody"],
    valleyGrass: ext["color.prop.valleyGrass"],
    valleyDark: ext["color.prop.valleyDark"],
    riverWater: ext["color.prop.riverWater"],
    riverFoam: ext["color.prop.riverFoam"],
    cliffEarth: ext["color.prop.cliffEarth"],
    forceStress: ext["color.prop.forceStress"],
    forceFlow: ext["color.prop.forceFlow"],
    clothAccent: ext["color.prop.clothAccent"],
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
