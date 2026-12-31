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
    freeze: ext["color.prop.riverHighlight"],
    // Modern visitor (Kit.tsx Person rig — warm terracotta jacket, dark trousers)
    kamuJacket: ext["color.prop.clothAccent"],
    kamuCollar: warm.panel,
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothAccent"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.hillMid"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.healthyGreen"],
    // Sistem Irigasi Dujiangyan Sichuan valley, Min River, Yuzui, Feishayan, Baopingkou, and study lab tokens
    riverClearDeep: ext["color.prop.riverClearDeep"],
    riverClearMid: ext["color.prop.riverClearMid"],
    riverHighlight: ext["color.prop.riverHighlight"],
    riverFoam: ext["color.prop.riverFoam"],
    riverFloodBrown: ext["color.prop.riverFloodBrown"],
    riverFloodFoam: ext["color.prop.riverFloodFoam"],
    hillFar: ext["color.prop.hillFar"],
    hillMid: ext["color.prop.hillMid"],
    cliffRockLight: ext["color.prop.cliffRockLight"],
    cliffRockMid: ext["color.prop.cliffRockMid"],
    cliffRockDark: ext["color.prop.cliffRockDark"],
    bankGrass: ext["color.prop.bankGrass"],
    bankGrassDark: ext["color.prop.bankGrassDark"],
    bankSoil: ext["color.prop.bankSoil"],
    dryEarthLight: ext["color.prop.dryEarthLight"],
    dryEarthCrack: ext["color.prop.dryEarthCrack"],
    paddyGreenLight: ext["color.prop.paddyGreenLight"],
    paddyGreenDark: ext["color.prop.paddyGreenDark"],
    stoneLeveeLight: ext["color.prop.stoneLeveeLight"],
    stoneLeveeDark: ext["color.prop.stoneLeveeDark"],
    weirCrest: ext["color.prop.weirCrest"],
    bambooLight: ext["color.prop.bambooLight"],
    bambooDark: ext["color.prop.bambooDark"],
    gravelLight: ext["color.prop.gravelLight"],
    gravelDark: ext["color.prop.gravelDark"],
    siltBrown: ext["color.prop.siltBrown"],
    damWallGrey: ext["color.prop.damWallGrey"],
    damWallDark: ext["color.prop.damWallDark"],
    bridgeTimberLight: ext["color.prop.bridgeTimberLight"],
    bridgeTimberDark: ext["color.prop.bridgeTimberDark"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothAccent: ext["color.prop.clothAccent"],
    mapPaper: ext["color.prop.mapPaper"],
    mapLand: ext["color.prop.mapLand"],
    mapSea: ext["color.prop.mapSea"],
    mapRiver: ext["color.prop.mapRiver"],
    mapPinRed: ext["color.prop.mapPinRed"],
    flowBlue: ext["color.prop.flowBlue"],
    flowAmber: ext["color.prop.flowAmber"],
    warningRed: ext["color.prop.warningRed"],
    healthyGreen: ext["color.prop.healthyGreen"],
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
