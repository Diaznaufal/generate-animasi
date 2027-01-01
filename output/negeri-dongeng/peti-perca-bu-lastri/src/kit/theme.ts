type Tokens = Record<string, string | number>;

/** The parts of .motion/style-tokens.json this file reads. */
export interface StyleTokens {
  tokens: Tokens;
  lightStates?: Record<string, Tokens>;
  projectExtensions?: Tokens;
}

/** `color.prop.shirtA` in projectExtensions becomes `t.shirtA`. */
type PropColors<S extends StyleTokens> = {
  [K in keyof S["projectExtensions"] as K extends `color.prop.${infer Name}` ? Name : never]: string;
};
type LightOf<S extends StyleTokens> = Extract<keyof S["lightStates"], string>;

export interface LightStep<Light extends string> {
  light: Light;
  /** Absolute frame where this light starts to come in. The first step has no start. */
  from?: number;
  /** Frames the change takes. */
  blend?: number;
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const HEX = /^#[0-9a-f]{6}$/i;

/** Mixes two #rrggbb colours. Any other value can't be mixed: it switches when the change is complete. */
export const mixHex = (a: string, b: string, t: number) => {
  if (t <= 0) return a;
  if (t >= 1) return b;
  if (!HEX.test(a) || !HEX.test(b)) return a;
  const to = channels(b);
  return `#${channels(a).map((c, i) => Math.round(c + (to[i] - c) * t).toString(16).padStart(2, "0")).join("")}`;
};

/** Reads one video's style tokens. Used in src/theme.ts. */
export const createTheme = <const S extends StyleTokens>(styleTokens: S) => {
  const { tokens, lightStates = {}, projectExtensions = {} } = styleTokens as StyleTokens;

  /** The theme in one light. `toward` and `mix` blend a second light in, for a gradual change. */
  const getTheme = (light: LightOf<S>, toward?: LightOf<S>, mix = 0) => {
    const raw = (state: string, key: string) => {
      const value = lightStates[state]?.[key] ?? tokens[key];
      if (value === undefined) throw new Error(`style-tokens.json has no "${key}"`);
      return value;
    };
    const color = (key: string) => (toward ? mixHex(String(raw(light, key)), String(raw(toward, key)), mix) : String(raw(light, key)));
    const text = (key: string) => String(raw(light, key));
    const size = (key: string) => Number(raw(light, key));
    const props = Object.fromEntries(
      Object.entries(projectExtensions).filter(([key]) => key.startsWith("color.prop.")).map(([key, value]) => [key.slice("color.prop.".length), String(value)])
    ) as PropColors<S>;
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
      series1: color("color.data.series.1"),
      series2: color("color.data.series.2"),
      series3: color("color.data.series.3"),
      danger: color("color.status.danger"),
      strokeCharacter: size("stroke.width.character"),
      strokeEnvironment: size("stroke.width.environment"),
      strokePanel: size("stroke.width.panel"),
      fontDisplay: text("type.family.display"),
      fontBody: text("type.family.body"),
      /** Falls back to the body font in a video without Arabic text. */
      fontArabic: String(projectExtensions["type.family.arabic"] ?? tokens["type.family.arabic"] ?? text("type.family.body")),
      sizeCaption: size("type.size.caption"),
      sizeBody: size("type.size.body"),
      sizeTitle: size("type.size.title"),
      sizeHero: size("type.size.hero"),
      panelPadding: size("space.panel.padding"),
      panelRadius: size("space.panel.radius"),
      safeTop: size("space.safe.top"),
      safeSide: size("space.safe.side"),
      ...props,
    };
  };

  /**
   * Light from the absolute frame, so a scene cut never jumps colour:
   * `themeTimeline([{ light: "warm" }, { light: "night", from: 900 }])`.
   */
  const themeTimeline = (steps: LightStep<LightOf<S>>[]) => {
    steps.slice(1).forEach((step, i) => {
      const previous = steps[i];
      const free = (previous.from ?? -Infinity) + (i === 0 ? 0 : previous.blend ?? 30);
      if (step.from === undefined || step.from < free) throw new Error(`light "${step.light}" must start after "${previous.light}" is complete`);
    });
    return (frame: number) => {
      let i = steps.length - 1;
      while (i > 0 && frame < (steps[i].from as number)) i -= 1;
      const { light, from = 0, blend = 30 } = steps[i];
      if (i === 0 || frame >= from + blend) return getTheme(light);
      return getTheme(steps[i - 1].light, light, (frame - from) / blend);
    };
  };

  return { getTheme, themeTimeline };
};
