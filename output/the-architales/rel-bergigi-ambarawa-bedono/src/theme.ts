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
    freeze: ext["color.prop.forceClimb"],
    // Modern rail inspector & heritage tourist (Kit.tsx Person rig)
    kamuJacket: ext["color.prop.safetyYellow"],
    kamuCollar: ext["color.prop.uniformNavy"],
    wifeShirt: warm.accent2,
    wifeHijab: ext["color.prop.clothSignal"],
    doctorCoat: warm.text,
    crowdA: ext["color.prop.uniformNavy"],
    trousers: warm.panel,
    skirt: warm.panel,
    shoe: warm.outline,
    monitor: ext["color.prop.forceClimb"],
    // Rel Kereta Bergigi Ambarawa-Bedono material & atmosphere tokens
    locoBlack: ext["color.prop.locoBlack"],
    locoDarkSteel: ext["color.prop.locoDarkSteel"],
    locoBrass: ext["color.prop.locoBrass"],
    locoWheelRed: ext["color.prop.locoWheelRed"],
    locoSteam: ext["color.prop.locoSteam"],
    locoSteamWarm: ext["color.prop.locoSteamWarm"],
    railSteel: ext["color.prop.railSteel"],
    railTop: ext["color.prop.railTop"],
    rackTooth: ext["color.prop.rackTooth"],
    rackGlow: ext["color.prop.rackGlow"],
    pinionSteel: ext["color.prop.pinionSteel"],
    pinionHighlight: ext["color.prop.pinionHighlight"],
    sleeperWood: ext["color.prop.sleeperWood"],
    sleeperDark: ext["color.prop.sleeperDark"],
    ballastLight: ext["color.prop.ballastLight"],
    ballastDark: ext["color.prop.ballastDark"],
    coachWood: ext["color.prop.coachWood"],
    coachRoof: ext["color.prop.coachRoof"],
    stationWall: ext["color.prop.stationWall"],
    stationGreen: ext["color.prop.stationGreen"],
    hillFar: ext["color.prop.hillFar"],
    hillMid: ext["color.prop.hillMid"],
    hillNear: ext["color.prop.hillNear"],
    grassLight: ext["color.prop.grassLight"],
    grassDark: ext["color.prop.grassDark"],
    woodDesk: ext["color.prop.woodDesk"],
    woodDark: ext["color.prop.woodDark"],
    clothSignal: ext["color.prop.clothSignal"],
    mapPaper: ext["color.prop.mapPaper"],
    mapWater: ext["color.prop.mapWater"],
    mapRoute: ext["color.prop.mapRoute"],
    bikeGear: ext["color.prop.bikeGear"],
    bikeChain: ext["color.prop.bikeChain"],
    sparkYellow: ext["color.prop.sparkYellow"],
    slipDanger: ext["color.prop.slipDanger"],
    forceClimb: ext["color.prop.forceClimb"],
    forceBrake: ext["color.prop.forceBrake"],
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
