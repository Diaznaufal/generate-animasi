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
    freeze: ext["color.prop.forcePassive"],
    // Modern runway technician (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.safetyYellow"],
    kamuCollar: ext["color.prop.asphaltDark"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forcePassive"],
    // Fondasi Cakar Ayam runway, swamp, concrete, coconut palm & toll tokens
    asphaltDark: ext["color.prop.asphaltDark"],
    asphaltMid: ext["color.prop.asphaltMid"],
    runwayLine: ext["color.prop.runwayLine"],
    airplaneBody: ext["color.prop.airplaneBody"],
    airplaneWing: ext["color.prop.airplaneWing"],
    airplaneAccent: ext["color.prop.airplaneAccent"],
    concreteLight: ext["color.prop.concreteLight"],
    concreteMid: ext["color.prop.concreteMid"],
    concreteDark: ext["color.prop.concreteDark"],
    rebarSteel: ext["color.prop.rebarSteel"],
    swampWater: ext["color.prop.swampWater"],
    swampMudLight: ext["color.prop.swampMudLight"],
    swampMudDark: ext["color.prop.swampMudDark"],
    swampGrass: ext["color.prop.swampGrass"],
    swampGrassDark: ext["color.prop.swampGrassDark"],
    palmTrunk: ext["color.prop.palmTrunk"],
    palmFrond: ext["color.prop.palmFrond"],
    palmRoot: ext["color.prop.palmRoot"],
    towerSteel: ext["color.prop.towerSteel"],
    towerSteelDark: ext["color.prop.towerSteelDark"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothAccent: ext["color.prop.clothAccent"],
    mapPaper: ext["color.prop.mapPaper"],
    mapWater: ext["color.prop.mapWater"],
    safetyYellow: ext["color.prop.safetyYellow"],
    tollGreen: ext["color.prop.tollGreen"],
    forceLoad: ext["color.prop.forceLoad"],
    forcePassive: ext["color.prop.forcePassive"],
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
