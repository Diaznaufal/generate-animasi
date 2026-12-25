import styleTokens from "../.motion/style-tokens.json";

export type LightState = "warm" | "night" | "gold";

const tokens = styleTokens.tokens as Record<string, string | number>;
const lightStates = styleTokens.lightStates as Record<LightState, Record<string, string>>;
const ext = styleTokens.projectExtensions as Record<string, string>;

export const ALL_TOKENS: Record<string, string | number> = {
  ...tokens,
  ...ext,
};

const hex = (value: string) => {
  const v = value.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
};

export const mixHex = (a: string, b: string, t: number) => {
  if (!a.startsWith("#") || !b.startsWith("#") || t <= 0) return a;
  if (t >= 1) return b;
  const [ca, cb] = [hex(a), hex(b)];
  return `#${ca.map((c, i) => Math.round(c + (cb[i] - c) * t).toString(16).padStart(2, "0")).join("")}`;
};

export const getTheme = (light: LightState, toward?: LightState, mix = 0) => {
  const raw = (state: LightState, key: string) => lightStates[state][key] ?? tokens[key];
  const get = (key: string) => {
    const a = raw(light, key);
    return toward && typeof a === "string" ? mixHex(a, String(raw(toward, key)), mix) : a;
  };
  const color = (key: string) => String(get(key));
  const prop = (key: string) => String(ext[key]);

  return {
    sky: color("color.background.primary"),
    horizon: color("color.background.secondary"),
    ground: color("color.environment.ground"),
    structure: color("color.environment.structure"),
    accent: color("color.accent.primary"),
    accent2: color("color.accent.secondary"),
    panel: color("color.surface.panel"),
    text: color("color.text.primary"),
    textSoft: color("color.text.secondary"),
    outline: color("color.character.outline"),
    skin: color("color.character.skin"),
    wall: color("color.architecture.wall"),
    roof: color("color.architecture.roof"),
    floor: color("color.architecture.floor"),
    danger: color("color.status.danger"),
    success: color("color.status.success"),
    warning: color("color.status.warning"),
    // Project extensions from .motion/style-tokens.json
    timberDark: prop("color.prop.timberDark"),
    timberWarm: prop("color.prop.timberWarm"),
    thatchRoof: prop("color.prop.thatchRoof"),
    umpakStone: prop("color.prop.umpakStone"),
    concreteWall: prop("color.prop.concreteWall"),
    seismicWave: prop("color.prop.seismicWave"),
    foliageNias: prop("color.prop.foliageNias"),
    // FigureTheme compatibility for src/art/Kit.tsx
    masShirt: prop("color.prop.timberWarm"),
    masCollar: color("color.accent.primary"),
    wifeShirt: color("color.accent.secondary"),
    wifeHijab: color("color.text.primary"),
    trousers: color("color.surface.panel"),
    skirt: color("color.surface.panel"),
    shoe: color("color.character.outline"),
    bubble: color("color.text.primary"),
    bubbleText: color("color.surface.panel"),
    strokeCharacter: Number(get("stroke.width.character")),
    strokeEnvironment: Number(get("stroke.width.environment")),
    strokePanel: Number(get("stroke.width.panel")),
    fontDisplay: color("type.family.display"),
    fontBody: color("type.family.body"),
    sizeHero: Number(get("type.size.hero")),
    sizeTitle: Number(get("type.size.title")),
    sizeBody: Number(get("type.size.body")),
    sizeCaption: Number(get("type.size.caption")),
    safeTop: Number(get("space.safe.top")),
    safeBottom: Number(get("space.safe.bottom")),
    safeSide: Number(get("space.safe.side")),
  };
};

export type Theme = ReturnType<typeof getTheme>;

/** Light by absolute frame so colour transitions stay smooth across cuts. */
export const themeAt = (abs: number): Theme => {
  if (abs < 620) return getTheme("warm");
  if (abs < 660) return getTheme("warm", "night", (abs - 620) / 40);
  if (abs < 1444) return getTheme("night");
  if (abs < 1484) return getTheme("night", "gold", (abs - 1444) / 40);
  return getTheme("gold");
};
