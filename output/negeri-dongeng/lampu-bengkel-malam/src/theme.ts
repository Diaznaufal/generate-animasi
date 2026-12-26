import styleTokens from "../.motion/style-tokens.json";
import { createTheme, mixHex } from "./kit/theme";

export { mixHex };

export const { getTheme, themeTimeline } = createTheme(styleTokens);
export type Theme = ReturnType<typeof getTheme>;

export const mergedStyleTokens: Record<string, unknown> = {
  ...styleTokens.tokens,
  ...styleTokens.projectExtensions,
};

const warm = getTheme("warm");
const night = getTheme("night");
const gold = getTheme("gold");

/** Global theme for 3D POV engine + art/Kit.tsx Person rig, sourced exclusively from semantic tokens. */
export const T = {
  outline: warm.outline,
  skin: warm.skin,
  stroke: warm.strokeCharacter,
  strokeEnv: Number(styleTokens.tokens["stroke.width.environment"]),
  panel: warm.panel,
  text: warm.text,
  font: warm.fontDisplay,
  c: {
    skyTop: warm.sky,
    skyDeep: night.sky,
    skyLow: warm.horizon,
    sunLight: gold.accent,
    shadeCool: night.ground,
    lampWarm: String(styleTokens.projectExtensions["color.prop.bulbGlow"]),
    bulbGlow: String(styleTokens.projectExtensions["color.prop.bulbGlow"]),
    bulbCore: String(styleTokens.projectExtensions["color.prop.bulbCore"]),
    panel: warm.panel,
    groundShadow: night.panel,
    freeze: String(styleTokens.tokens["color.data.series.1"]),
    // World & prop semantic palette
    asphaltWet: String(styleTokens.projectExtensions["color.prop.asphaltWet"]),
    asphaltDry: String(styleTokens.projectExtensions["color.prop.asphaltDry"]),
    zincRoof: String(styleTokens.projectExtensions["color.prop.zincRoof"]),
    waterTub: String(styleTokens.projectExtensions["color.prop.waterTub"]),
    waterSurface: String(styleTokens.projectExtensions["color.prop.waterSurface"]),
    woodBench: String(styleTokens.projectExtensions["color.prop.woodBench"]),
    woodDoor: String(styleTokens.projectExtensions["color.prop.woodDoor"]),
    billPaper: String(styleTokens.projectExtensions["color.prop.billPaper"]),
    thermosWarm: String(styleTokens.projectExtensions["color.prop.thermosWarm"]),
    envelopeCream: String(styleTokens.projectExtensions["color.prop.envelopeCream"]),
    rainStreak: String(styleTokens.projectExtensions["color.prop.rainStreak"]),
    roadFoliage: String(styleTokens.projectExtensions["color.prop.roadFoliage"]),
    wallLight: warm.wall,
    wallNight: night.structure,
    wallWarm: warm.structure,
    floorCement: warm.ground,
    floorInterior: warm.floor,
    // Person rig palette derived from tokens
    kamuJacket: mixHex(warm.structure, warm.ground, 0.35), // Pak Wawan work shirt
    kamuCollar: warm.horizon,
    wifeShirt: mixHex(warm.sky, warm.text, 0.55), // Perawat light uniform
    wifeHijab: mixHex(night.sky, warm.sky, 0.35),
    doctorCoat: warm.text,
    monitor: warm.sky,
    crowdA: night.structure, // Factory worker jacket
    crowdB: mixHex(warm.accent2, warm.structure, 0.4), // Opposite owner / neighbor
    crowdC: mixHex(warm.sky, night.structure, 0.4), // Neighbor
    trousers: night.panel,
    skirt: night.ground,
    shoe: warm.outline,
  } as Record<string, string>,
};
