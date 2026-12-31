import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, offeredStagings, parseChange, projectFile, staleReason, resolveRenderFx, setRenderFx } from "../scripts/render-fx.mjs";

const lib = (file) => new URL(`../style-library/${file}`, import.meta.url);
const catalog = JSON.parse(await readFile(lib("render-fx.json"), "utf8"));
const defaultsText = await readFile(lib("channel-defaults.json"), "utf8");
const { channels } = JSON.parse(defaultsText);

const channel = (renderFx, allowed = ["stage-2d", "pov-3d", "cel-3d"]) => ({ staging: { allowed }, ...(renderFx ? { renderFx } : {}) });

test("catalogue: every effect says what today's kit does in every staging", () => {
  assert.deepEqual(catalog.stagings, ["pov-3d", "cel-3d"]);
  assert.ok(catalog.strength.min === 0 && catalog.strength.max >= 1);
  for (const [id, def] of Object.entries(catalog.effects)) {
    assert.ok(def.name && def.does, `${id}: name and does`);
    assert.deepEqual(Object.keys(def.today).sort(), [...catalog.stagings].sort(), `${id}: today lists every staging`);
    for (const value of Object.values(def.today)) assert.equal(typeof value, "boolean", `${id}: today is true or false`);
    for (const [name, p] of Object.entries(def.params ?? {})) assert.ok(p.min <= p.default && p.default <= p.max && p.does, `${id}.${name}: default inside its range`);
  }
});

test("a channel that lists nothing gets today's look", () => {
  for (const staging of catalog.stagings) {
    const { strengths, effects } = resolveRenderFx(catalog, channel(null), staging);
    for (const [id, def] of Object.entries(catalog.effects)) {
      assert.equal(strengths[id], def.today[staging] ? 1 : 0, `${staging}.${id}`);
      assert.equal(effects[id].on, def.today[staging]);
    }
  }
});

test("off keeps the tuned strength, and gives 0 to the video", () => {
  const { effects, strengths, params } = resolveRenderFx(catalog, channel({ "pov-3d": { bloom: { on: false, strength: 0.4 }, tone: { on: true, strength: 0.5, exposure: 1.3 } } }), "pov-3d");
  assert.deepEqual(effects.bloom, { on: false, strength: 0.4 });
  assert.equal(strengths.bloom, 0);
  assert.equal(strengths.tone, 0.5);
  assert.deepEqual(params, { tone: { exposure: 1.3 } });
});

test("a strength without a switch keeps today's switch", () => {
  const { strengths } = resolveRenderFx(catalog, channel({ "pov-3d": { fog: { strength: 0.5 }, bump: { strength: 0.5 } } }), "pov-3d");
  assert.equal(strengths.fog, 0.5);
  assert.equal(strengths.bump, 0);
});

test("one staging's values do not reach the other", () => {
  const ch = channel({ "cel-3d": { bloom: { on: true, strength: 1.5 } } });
  assert.equal(resolveRenderFx(catalog, ch, "cel-3d").strengths.bloom, 1.5);
  assert.equal(resolveRenderFx(catalog, ch, "pov-3d").strengths.bloom, 0);
});

test("wrong config is refused, and the error names the key", () => {
  const bad = (renderFx, pattern, staging = "pov-3d", allowed) => assert.throws(() => resolveRenderFx(catalog, channel(renderFx, allowed), staging, "demo"), pattern);
  bad({ "pov-3d": { glow: { on: true } } }, /demo\.renderFx\.pov-3d: unknown effect "glow"/);
  bad({ "pov-3d": { bloom: { enabled: true } } }, /demo\.renderFx\.pov-3d\.bloom: unknown key "enabled"/);
  bad({ "pov-3d": { bloom: { on: "yes" } } }, /bloom\.on must be true or false/);
  bad({ "pov-3d": { fog: { strength: 3 } } }, /fog\.strength must be between 0 and 2, got 3/);
  bad({ "pov-3d": { bloom: { strength: "1" } } }, /bloom\.strength must be a number/);
  bad({ "pov-3d": { bloom: { exposure: 1 } } }, /bloom: unknown key "exposure"/);
  bad({ "pov-3d": { tone: { exposure: 9 } } }, /tone\.exposure must be between/);
  bad({ "stage-2d": {} }, /demo\.renderFx: unknown key "stage-2d"/);
  bad(null, /Unknown staging "stage-2d"/, "stage-2d");
  bad(null, /demo does not use staging "cel-3d"/, "cel-3d", ["stage-2d", "pov-3d"]);
});

test("channel-defaults: every channel has a valid block for each 3D staging it uses", () => {
  for (const [slug, ch] of Object.entries(channels)) {
    assert.ok(ch.renderFx?.rule, `${slug}: renderFx.rule`);
    assert.equal(ch.renderFx.catalog, "motion-video-plugin/style-library/render-fx.json", `${slug}: renderFx.catalog`);
    const used = catalog.stagings.filter((s) => offeredStagings(ch).includes(s));
    for (const staging of used) assert.doesNotThrow(() => resolveRenderFx(catalog, ch, staging, slug), `${slug} ${staging}`);
    for (const staging of catalog.stagings) if (ch.renderFx[staging]) assert.ok(used.includes(staging), `${slug}: renderFx.${staging} is set, but the channel does not use that staging`);
  }
});

test("parseChange reads on, off, a strength and a setting", () => {
  assert.deepEqual(parseChange(catalog, "bloom", "off"), { on: false });
  assert.deepEqual(parseChange(catalog, "bloom", "on"), { on: true });
  assert.deepEqual(parseChange(catalog, "bloom", "0.4"), { strength: 0.4 });
  assert.deepEqual(parseChange(catalog, "tone", "exposure=1.5"), { exposure: 1.5 });
  assert.throws(() => parseChange(catalog, "bloom", "exposure=1.5"), /has no setting "exposure"/);
  assert.throws(() => parseChange(catalog, "bloom", "loud"), /is not on, off, a number/);
  assert.throws(() => parseChange(catalog, "bloom", "5"), /between 0 and 2/);
  assert.throws(() => parseChange(catalog, "glow", "on"), /Unknown effect "glow"/);
});

test("a staging offered with a warning has render effects too", () => {
  const ch = { staging: { allowed: ["stage-2d"], withWarning: ["cel-3d"] } };
  assert.deepEqual(offeredStagings(ch), ["stage-2d", "cel-3d"]);
  assert.doesNotThrow(() => resolveRenderFx(catalog, ch, "cel-3d", "demo"));
  assert.throws(() => resolveRenderFx(catalog, ch, "pov-3d", "demo"), /demo does not use staging "pov-3d"/);
});

const SLUG = Object.keys(channels)[0];
const lines = (text) => text.split(/\r?\n/);

test("setRenderFx writes a new effect into the block and keeps the file's indent", () => {
  const out = setRenderFx(defaultsText, catalog, SLUG, "pov-3d", "fog", { on: true, strength: 1 });
  const before = JSON.parse(defaultsText).channels, after = JSON.parse(out).channels;
  assert.deepEqual(after[SLUG].renderFx["pov-3d"], { ...before[SLUG].renderFx["pov-3d"], fog: { on: true, strength: 1 } }, "the other effects of the staging stay");
  assert.deepEqual({ ...after[SLUG], renderFx: null }, { ...before[SLUG], renderFx: null }, "the rest of the channel stays");
  const old = new Set(lines(defaultsText));
  const added = lines(out).filter((line) => !old.has(line));
  const pad = /\n([ \t]+)"renderFx": \{/.exec(defaultsText)[1];
  assert.ok(added.every((line) => line.startsWith(pad)), "new lines sit inside the block, at the file's indent");
  assert.equal(out.includes("\r\n"), defaultsText.includes("\r\n"), "line endings stay");
});

test("setRenderFx changes one effect and leaves the rest of the file as it is", () => {
  const base = setRenderFx(defaultsText, catalog, SLUG, "pov-3d", "fog", { on: true, strength: 0.5 });
  const out = setRenderFx(base, catalog, SLUG, "pov-3d", "fog", { on: false });
  const after = JSON.parse(out).channels;
  assert.equal(after[SLUG].renderFx["pov-3d"].fog.on, false);
  assert.equal(after[SLUG].renderFx["pov-3d"].fog.strength, 0.5, "the strength stays");
  const changed = lines(out).filter((line, i) => line !== lines(base)[i]);
  assert.equal(lines(out).length, lines(base).length, "no line added or removed");
  assert.equal(changed.length, 1, "one line changed");
  // running it twice gives the same text
  assert.equal(setRenderFx(out, catalog, SLUG, "pov-3d", "fog", { on: false }), out);
});

test("setRenderFx adds a staging block and refuses wrong targets", () => {
  const out = setRenderFx(defaultsText, catalog, SLUG, "cel-3d", "rim", { on: true });
  assert.equal(JSON.parse(out).channels[SLUG].renderFx["cel-3d"].rim.on, true);
  assert.throws(() => setRenderFx(defaultsText, catalog, SLUG, "stage-2d", "rim", { on: true }), /Unknown staging "stage-2d"/);
  assert.throws(() => setRenderFx(defaultsText, catalog, "tidak-ada", "pov-3d", "rim", { on: true }), /Unknown channel "tidak-ada"/);
});

test("the project file and the table carry the resolved values", () => {
  const resolved = resolveRenderFx(catalog, channels[SLUG], "pov-3d", SLUG);
  const file = projectFile(SLUG, resolved);
  assert.equal(file.source, `motion-video-plugin/style-library/channel-defaults.json#channels.${SLUG}.renderFx.pov-3d`);
  assert.deepEqual(Object.keys(file.strengths), Object.keys(catalog.effects));
  assert.match(describe(catalog, SLUG, resolved), /on {3}fog/);
});

test("an effect with its own maximum for a staging refuses a strength above it", () => {
  const withFx = (staging, id, strength) => ({ ...channels[SLUG], renderFx: { [staging]: { [id]: { on: true, strength } } } });
  assert.equal(catalog.effects.wet.max["cel-3d"], 1);
  assert.throws(() => resolveRenderFx(catalog, withFx("cel-3d", "wet", 1.5), "cel-3d", SLUG), /renderFx\.cel-3d\.wet\.strength must be between 0 and 1, got 1\.5/);
  assert.equal(catalog.effects.bump.max["cel-3d"], undefined);
  assert.throws(() => resolveRenderFx(catalog, withFx("pov-3d", "bump", 1.5), "pov-3d", SLUG), /renderFx\.pov-3d\.bump\.strength must be between 0 and 1, got 1\.5/);
  assert.equal(resolveRenderFx(catalog, withFx("cel-3d", "bump", 1.5), "cel-3d", SLUG).strengths.bump, 1.5, "a maximum of one staging does not reach the other");
  for (const [id, def] of Object.entries(catalog.effects)) for (const [staging, max] of Object.entries(def.max ?? {})) {
    assert.ok(catalog.stagings.includes(staging), `${id}.max names a staging of the catalogue`);
    assert.ok(max >= 1 && max <= catalog.strength.max, `${id}.max.${staging} is between 1 and the shared maximum`);
  }
});

test("staleReason finds a project file that is older than the channel", () => {
  const fresh = projectFile(SLUG, resolveRenderFx(catalog, channels[SLUG], "pov-3d", SLUG));
  assert.equal(staleReason(fresh, catalog, channels), null);
  const old = structuredClone(fresh); old.effects.bloom.strength = 0.9;
  assert.match(staleReason(old, catalog, channels), /effect "bloom" is .* in the file and .* in the channel/);
  const short = structuredClone(fresh); delete short.effects.tone;
  assert.match(staleReason(short, catalog, channels), /effect "tone" is null in the file/);
  assert.match(staleReason({ ...fresh, channel: "tidak-ada" }, catalog, channels), /unknown channel "tidak-ada"/);
  assert.match(staleReason({}, catalog, channels), /names no channel or staging/);
});

test("the kits know the same effects as the catalogue", async () => {
  const kit = (file) => readFile(new URL(`../motion-kit/${file}`, import.meta.url), "utf8");
  const literal = (text, name) => { const m = text.match(new RegExp(`export const ${name} = (\\{[^}]*\\}|\\[[^\\]]*\\])`)); assert.ok(m, `${name} is in the kit`); return new Function(`return ${m[1]}`)(); };
  const ids = Object.keys(catalog.effects), cel = await kit("cel/cel.js");
  assert.deepEqual(literal(cel, "FX_OFF"), Object.fromEntries(ids.map((id) => [id, catalog.effects[id].today["cel-3d"] ? 1 : 0])), "cel FX_OFF is `today` of cel-3d");
  assert.deepEqual(literal(cel, "FX_MAX"), Object.fromEntries(ids.map((id) => [id, catalog.effects[id].max?.["cel-3d"] ?? catalog.strength.max])), "cel FX_MAX is `max` of cel-3d");
  assert.deepEqual(literal(await kit("pov/fx.tsx"), "FX_KEYS"), ids, "pov FX_KEYS is the effect list, in order");
});
