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
    freeze: ext["color.prop.tendonCyan"],
    // Modern project engineer & pikulan demonstrator (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.safetyYellow"],
    kamuCollar: ext["color.prop.uniformNavy"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothBlue"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.uniformNavy"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.tendonCyan"],
    // Longspan LRT Kuningan material & atmosphere tokens
    concreteLight: ext["color.prop.concreteLight"],
    concreteMid: ext["color.prop.concreteMid"],
    concreteDark: ext["color.prop.concreteDark"],
    concreteInner: ext["color.prop.concreteInner"],
    formTraveler: ext["color.prop.formTraveler"],
    lrtBody: ext["color.prop.lrtBody"],
    lrtRed: ext["color.prop.lrtRed"],
    lrtDark: ext["color.prop.lrtDark"],
    railSteel: ext["color.prop.railSteel"],
    asphalt: ext["color.prop.asphalt"],
    asphaltDark: ext["color.prop.asphaltDark"],
    laneWhite: ext["color.prop.laneWhite"],
    carRed: ext["color.prop.carRed"],
    carBlue: ext["color.prop.carBlue"],
    carSilver: ext["color.prop.carSilver"],
    carYellow: ext["color.prop.carYellow"],
    towerFar: ext["color.prop.towerFar"],
    towerMid: ext["color.prop.towerMid"],
    towerGlass: ext["color.prop.towerGlass"],
    towerGold: ext["color.prop.towerGold"],
    tendonGold: ext["color.prop.tendonGold"],
    tendonCyan: ext["color.prop.tendonCyan"],
    torsionRed: ext["color.prop.torsionRed"],
    balanceGreen: ext["color.prop.balanceGreen"],
    bambooPole: ext["color.prop.bambooPole"],
    bucketBlue: ext["color.prop.bucketBlue"],
    bucketWater: ext["color.prop.bucketWater"],
    muriGold: ext["color.prop.muriGold"],
    officeWall: ext["color.prop.officeWall"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothBlue: ext["color.prop.clothBlue"],
    mapPaper: ext["color.prop.mapPaper"],
    mapRoad: ext["color.prop.mapRoad"],
    mapRoute: ext["color.prop.mapRoute"],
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
