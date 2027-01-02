import styleTokens from "../.motion/style-tokens.json";
import renderFxFile from "../.motion/render-fx.json";
import { createTheme, mixHex } from "./kit/theme";

export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;
export { mixHex };

export const RENDER_FX = renderFxFile;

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
    shadeCool: night.horizon,
    lampWarm: warm.accent,
    groundShadow: night.panel,
    freeze: ext["color.prop.coatingCyan"],
    // Modern rider & toll gate officer (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.riderJacket"],
    kamuCollar: ext["color.prop.helmetCoral"],
    wifeShirt: ext["color.prop.safetyYellow"],
    wifeHijab: ext["color.prop.uniformNavy"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.uniformNavy"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.coatingCyan"],
    // Jalan Tol Bali Mandara material & coastal atmosphere tokens
    seaDeep: ext["color.prop.seaDeep"],
    seaMid: ext["color.prop.seaMid"],
    seaLight: ext["color.prop.seaLight"],
    seaFoam: ext["color.prop.seaFoam"],
    seaBed: ext["color.prop.seaBed"],
    concreteLight: ext["color.prop.concreteLight"],
    concreteMid: ext["color.prop.concreteMid"],
    concreteDark: ext["color.prop.concreteDark"],
    coatingCyan: ext["color.prop.coatingCyan"],
    coatingShield: ext["color.prop.coatingShield"],
    corrosionRust: ext["color.prop.corrosionRust"],
    asphalt: ext["color.prop.asphalt"],
    asphaltDark: ext["color.prop.asphaltDark"],
    laneWhite: ext["color.prop.laneWhite"],
    motoRed: ext["color.prop.motoRed"],
    motoTeal: ext["color.prop.motoTeal"],
    riderJacket: ext["color.prop.riderJacket"],
    helmetWhite: ext["color.prop.helmetWhite"],
    helmetCoral: ext["color.prop.helmetCoral"],
    carSilver: ext["color.prop.carSilver"],
    carBlue: ext["color.prop.carBlue"],
    carGold: ext["color.prop.carGold"],
    anemometerMetal: ext["color.prop.anemometerMetal"],
    anemometerCup: ext["color.prop.anemometerCup"],
    barrierRed: ext["color.prop.barrierRed"],
    barrierWhite: ext["color.prop.barrierWhite"],
    warnAmber: ext["color.prop.warnAmber"],
    stopRed: ext["color.prop.stopRed"],
    windStreak: ext["color.prop.windStreak"],
    stiltWood: ext["color.prop.stiltWood"],
    stiltRoof: ext["color.prop.stiltRoof"],
    officeWall: ext["color.prop.officeWall"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothBlue: ext["color.prop.clothBlue"],
    mapPaper: ext["color.prop.mapPaper"],
    mapSea: ext["color.prop.mapSea"],
    mapLand: ext["color.prop.mapLand"],
    mapRoute: ext["color.prop.mapRoute"],
    coastFar: ext["color.prop.coastFar"],
    mangroveFar: ext["color.prop.mangroveFar"],
    grassLight: ext["color.prop.grassLight"],
    grassDark: ext["color.prop.grassDark"],
    safetyYellow: ext["color.prop.safetyYellow"],
    uniformNavy: ext["color.prop.uniformNavy"],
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
