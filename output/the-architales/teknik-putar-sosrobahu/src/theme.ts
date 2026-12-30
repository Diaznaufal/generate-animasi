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
const gold = getTheme("gold");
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
    floodlightBeam: ext["color.prop.floodlightBeam"],
    shadeCool: night.horizon,
    lampWarm: warm.accent,
    groundShadow: night.panel,
    freeze: ext["color.prop.forcePressure"],
    // Modern road technician (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.safetyYellow"],
    kamuCollar: ext["color.prop.asphaltDark"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forcePressure"],
    // Sosrobahu highway, pier head, LPBH disc, hydraulic oil & traffic tokens
    asphaltDark: ext["color.prop.asphaltDark"],
    asphaltMid: ext["color.prop.asphaltMid"],
    roadLine: ext["color.prop.roadLine"],
    curbYellow: ext["color.prop.curbYellow"],
    concreteLight: ext["color.prop.concreteLight"],
    concreteMid: ext["color.prop.concreteMid"],
    concreteDark: ext["color.prop.concreteDark"],
    rebarSteel: ext["color.prop.rebarSteel"],
    ironDiscLight: ext["color.prop.ironDiscLight"],
    ironDiscMid: ext["color.prop.ironDiscMid"],
    ironDiscDark: ext["color.prop.ironDiscDark"],
    rubberSeal: ext["color.prop.rubberSeal"],
    hydraulicOil: ext["color.prop.hydraulicOil"],
    oilGlow: ext["color.prop.oilGlow"],
    gaugeFace: ext["color.prop.gaugeFace"],
    gaugeNeedle: ext["color.prop.gaugeNeedle"],
    scaffoldSteel: ext["color.prop.scaffoldSteel"],
    barrierRed: ext["color.prop.barrierRed"],
    barrierWhite: ext["color.prop.barrierWhite"],
    carRed: ext["color.prop.carRed"],
    carBlue: ext["color.prop.carBlue"],
    carCream: ext["color.prop.carCream"],
    truckGreen: ext["color.prop.truckGreen"],
    truckCab: ext["color.prop.truckCab"],
    headlightGlow: ext["color.prop.headlightGlow"],
    taillightRed: ext["color.prop.taillightRed"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothAccent: ext["color.prop.clothAccent"],
    mapPaper: ext["color.prop.mapPaper"],
    mapWater: ext["color.prop.mapWater"],
    plateCeramic: ext["color.prop.plateCeramic"],
    plateShadow: ext["color.prop.plateShadow"],
    medianGrass: ext["color.prop.medianGrass"],
    medianGrassDark: ext["color.prop.medianGrassDark"],
    safetyYellow: ext["color.prop.safetyYellow"],
    tollGreen: ext["color.prop.tollGreen"],
    forcePressure: ext["color.prop.forcePressure"],
    forceRotation: ext["color.prop.forceRotation"],
    accent: warm.accent,
    accentSecondary: warm.accent2,
    panel: warm.panel,
    panelNight: night.panel,
    panelGold: gold.panel,
    text: warm.text,
    textSecondary: warm.textSoft,
    nightSkyTop: night.sky,
    nightSkyLow: night.horizon,
    goldSkyTop: gold.sky,
    goldSkyLow: gold.horizon,
  } as Record<string, string>,
};
