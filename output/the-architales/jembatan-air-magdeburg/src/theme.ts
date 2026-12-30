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
    stormSkyTop: ext["color.prop.stormSkyTop"],
    stormSkyLow: ext["color.prop.stormSkyLow"],
    shadeCool: night.horizon,
    lampWarm: warm.accent,
    groundShadow: night.panel,
    freeze: ext["color.prop.forceBuoyancyCyan"],
    // Modern Magdeburg pedestrian (Kit.tsx Person rig — warm casual jacket, dark trousers)
    kamuJacket: ext["color.prop.cargoOrange"],
    kamuCollar: ext["color.prop.hullNavy"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forceBuoyancyCyan"],
    // Magdeburg Water Bridge waterway, steel trough, concrete piers, ships & Archimedes lab tokens
    waterElbeDeep: ext["color.prop.waterElbeDeep"],
    waterElbeMid: ext["color.prop.waterElbeMid"],
    waterElbeShallow: ext["color.prop.waterElbeShallow"],
    waterCanalDeep: ext["color.prop.waterCanalDeep"],
    waterCanalSurface: ext["color.prop.waterCanalSurface"],
    waterHighlight: ext["color.prop.waterHighlight"],
    waterDisplaced: ext["color.prop.waterDisplaced"],
    sandbarMud: ext["color.prop.sandbarMud"],
    steelTroughLight: ext["color.prop.steelTroughLight"],
    steelTroughMid: ext["color.prop.steelTroughMid"],
    steelTroughDark: ext["color.prop.steelTroughDark"],
    steelRailing: ext["color.prop.steelRailing"],
    concretePierLight: ext["color.prop.concretePierLight"],
    concretePierMid: ext["color.prop.concretePierMid"],
    concretePierDark: ext["color.prop.concretePierDark"],
    walkwayPaving: ext["color.prop.walkwayPaving"],
    hullRed: ext["color.prop.hullRed"],
    hullNavy: ext["color.prop.hullNavy"],
    deckCream: ext["color.prop.deckCream"],
    cabinWhite: ext["color.prop.cabinWhite"],
    cargoOrange: ext["color.prop.cargoOrange"],
    cargoBlue: ext["color.prop.cargoBlue"],
    cargoGreen: ext["color.prop.cargoGreen"],
    bankGrass: ext["color.prop.bankGrass"],
    bankGrassDark: ext["color.prop.bankGrassDark"],
    bankSoil: ext["color.prop.bankSoil"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothAccent: ext["color.prop.clothAccent"],
    mapPaper: ext["color.prop.mapPaper"],
    mapLand: ext["color.prop.mapLand"],
    mapRiver: ext["color.prop.mapRiver"],
    mapCanal: ext["color.prop.mapCanal"],
    mapDetourRed: ext["color.prop.mapDetourRed"],
    basinBlue: ext["color.prop.basinBlue"],
    basinRim: ext["color.prop.basinRim"],
    scaleBody: ext["color.prop.scaleBody"],
    scaleFace: ext["color.prop.scaleFace"],
    scaleNeedle: ext["color.prop.scaleNeedle"],
    toyBoatWood: ext["color.prop.toyBoatWood"],
    trayCatch: ext["color.prop.trayCatch"],
    forceDownRed: ext["color.prop.forceDownRed"],
    forceBuoyancyCyan: ext["color.prop.forceBuoyancyCyan"],
    meterGreen: ext["color.prop.meterGreen"],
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
