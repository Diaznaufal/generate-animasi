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
    shadeCool: night.horizon,
    lampWarm: warm.accent,
    groundShadow: night.panel,
    freeze: ext["color.prop.bosGlow"],
    // Modern port technician (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.safetyYellow"],
    kamuCollar: ext["color.prop.shipHull"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.clothAccent"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.bosGlow"],
    // Maeslantkering maritime, gate, ballast, ball joint & control-room tokens
    gateSteelLight: ext["color.prop.gateSteelLight"],
    gateSteelMid: ext["color.prop.gateSteelMid"],
    gateSteelShadow: ext["color.prop.gateSteelShadow"],
    trussSteel: ext["color.prop.trussSteel"],
    ballJointSteel: ext["color.prop.ballJointSteel"],
    ballJointHighlight: ext["color.prop.ballJointHighlight"],
    concreteLight: ext["color.prop.concreteLight"],
    concreteMid: ext["color.prop.concreteMid"],
    concreteDark: ext["color.prop.concreteDark"],
    seaSurface: ext["color.prop.seaSurface"],
    seaDeep: ext["color.prop.seaDeep"],
    seaStorm: ext["color.prop.seaStorm"],
    seaFoam: ext["color.prop.seaFoam"],
    ballastWater: ext["color.prop.ballastWater"],
    shipHull: ext["color.prop.shipHull"],
    shipDeck: ext["color.prop.shipDeck"],
    containerRed: ext["color.prop.containerRed"],
    containerBlue: ext["color.prop.containerBlue"],
    containerYellow: ext["color.prop.containerYellow"],
    dikeGrass: ext["color.prop.dikeGrass"],
    dikeGrassDark: ext["color.prop.dikeGrassDark"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothAccent: ext["color.prop.clothAccent"],
    mapPaper: ext["color.prop.mapPaper"],
    mapWater: ext["color.prop.mapWater"],
    bottleGlass: ext["color.prop.bottleGlass"],
    bosScreen: ext["color.prop.bosScreen"],
    bosGlow: ext["color.prop.bosGlow"],
    safetyYellow: ext["color.prop.safetyYellow"],
    forceWave: ext["color.prop.forceWave"],
    forceAnchor: ext["color.prop.forceAnchor"],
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
