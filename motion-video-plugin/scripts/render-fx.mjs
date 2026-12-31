#!/usr/bin/env node
// Render effects per channel: a switch and a strength for each effect of a 3D staging.
// The effect list is style-library/render-fx.json. A channel's switches are channel-defaults.json, block renderFx.
//
//   node motion-video-plugin/scripts/render-fx.mjs <channel> <staging>                      show the effects
//   node motion-video-plugin/scripts/render-fx.mjs <channel> <staging> <effect> on|off      switch one effect
//   node motion-video-plugin/scripts/render-fx.mjs <channel> <staging> <effect> <number>    set its strength
//   node motion-video-plugin/scripts/render-fx.mjs <channel> <staging> <effect> <param>=<number>
//   node motion-video-plugin/scripts/render-fx.mjs <channel> <staging> --write <project>    write <project>/.motion/render-fx.json
//   node motion-video-plugin/scripts/render-fx.mjs --check <project>                        fail if that file is older than the channel's settings
//
// A video reads .motion/render-fx.json (`strengths` and `params`). It is a generated copy: change the channel, then
// write it again. An effect that a channel does not list keeps today's look (`today` in the catalogue).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const CATALOG_FILE = new URL("../style-library/render-fx.json", import.meta.url);
const DEFAULTS_FILE = new URL("../style-library/channel-defaults.json", import.meta.url);
const BLOCK_KEYS = ["rule", "catalog"];

const isNumber = (value) => typeof value === "number" && Number.isFinite(value);
function inRange(value, { min, max }, name) {
  if (!isNumber(value)) throw new Error(`${name} must be a number, got ${JSON.stringify(value)}`);
  if (value < min || value > max) throw new Error(`${name} must be between ${min} and ${max}, got ${value}`);
  return value;
}

/** The stagings a channel offers at Gate 1: allowed, offered with a warning, or only on request. */
export const offeredStagings = (channel) => [...(channel?.staging?.allowed ?? []), ...(channel?.staging?.withWarning ?? []), ...(channel?.staging?.onRequest ?? [])];

/**
 * The effects of one channel and staging. Pure: `catalog` is render-fx.json, `channel` one entry of channel-defaults.json.
 * Returns { staging, effects: { id: { on, strength, ...params } }, strengths: { id: number }, params: { id: {...} } }.
 * strengths[id] is 0 when the effect is off, so a video multiplies by it and needs no other rule.
 */
export function resolveRenderFx(catalog, channel, staging, slug = "channel") {
  if (!catalog.stagings.includes(staging)) throw new Error(`Unknown staging "${staging}". Render effects exist for: ${catalog.stagings.join(", ")}`);
  const offered = offeredStagings(channel);
  if (!offered.includes(staging)) throw new Error(`${slug} does not use staging "${staging}" (staging allowed, withWarning and onRequest: ${offered.join(", ") || "none"})`);
  const block = channel.renderFx ?? {};
  for (const key of Object.keys(block)) {
    if (!BLOCK_KEYS.includes(key) && !catalog.stagings.includes(key)) throw new Error(`${slug}.renderFx: unknown key "${key}". Use: ${[...BLOCK_KEYS, ...catalog.stagings].join(", ")}`);
  }
  const own = block[staging] ?? {};
  for (const id of Object.keys(own)) {
    if (!Object.hasOwn(catalog.effects, id)) throw new Error(`${slug}.renderFx.${staging}: unknown effect "${id}". Use: ${Object.keys(catalog.effects).join(", ")}`);
  }
  const effects = {}, strengths = {}, params = {};
  for (const [id, def] of Object.entries(catalog.effects)) {
    const where = `${slug}.renderFx.${staging}.${id}`, set = own[id] ?? {}, known = ["on", "strength", ...Object.keys(def.params ?? {})];
    for (const key of Object.keys(set)) if (!known.includes(key)) throw new Error(`${where}: unknown key "${key}". Use: ${known.join(", ")}`);
    if ("on" in set && typeof set.on !== "boolean") throw new Error(`${where}.on must be true or false, got ${JSON.stringify(set.on)}`);
    const on = set.on ?? def.today[staging] === true;
    const strength = "strength" in set ? inRange(set.strength, { min: catalog.strength.min, max: def.max?.[staging] ?? catalog.strength.max }, `${where}.strength`) : 1;
    const own2 = {};
    for (const [name, p] of Object.entries(def.params ?? {})) own2[name] = name in set ? inRange(set[name], p, `${where}.${name}`) : p.default;
    effects[id] = { on, strength, ...own2 };
    strengths[id] = on ? strength : 0;
    if (def.params) params[id] = own2;
  }
  return { staging, effects, strengths, params };
}

/** Turns one command-line value into a change: "on", "off", a strength, or "<param>=<number>". */
export function parseChange(catalog, id, value) {
  const def = catalog.effects[id];
  if (!def) throw new Error(`Unknown effect "${id}". Use: ${Object.keys(catalog.effects).join(", ")}`);
  if (value === "on" || value === "off") return { on: value === "on" };
  const [name, raw] = value.includes("=") ? value.split("=") : ["strength", value];
  const number = Number(raw);
  if (raw === "" || !Number.isFinite(number)) throw new Error(`"${value}" is not on, off, a number or <param>=<number>`);
  if (name === "strength") return { strength: inRange(number, catalog.strength, "strength") };
  const p = def.params?.[name];
  if (!p) throw new Error(`Effect "${id}" has no setting "${name}". It has: ${Object.keys(def.params ?? {}).join(", ") || "none"}`);
  return { [name]: inRange(number, p, name) };
}

/**
 * The text of channel-defaults.json with one effect of one channel changed. Only the channel's renderFx block is
 * rewritten, so the hand-written layout of the rest of the file stays as it is.
 */
export function setRenderFx(text, catalog, slug, staging, id, change) {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const { channels } = JSON.parse(text), channel = channels[slug];
  if (!channel) throw new Error(`Unknown channel "${slug}". Channels: ${Object.keys(channels).join(", ")}`);
  if (!channel.renderFx) throw new Error(`${slug} has no renderFx block in channel-defaults.json. Add one first: { "rule": "...", "catalog": "..." }`);
  const next = { ...channel.renderFx, [staging]: { ...channel.renderFx[staging], [id]: { ...channel.renderFx[staging]?.[id], ...change } } };
  resolveRenderFx(catalog, { ...channel, renderFx: next }, staging, slug);
  // The file's indent is read from the text, so a file with another indent width keeps its layout.
  const head = new RegExp(`\\n([ \\t]+)"${slug}"\\s*:\\s*\\{`).exec(text);
  const blockAt = head ? new RegExp(`\\n(${head[1]}[ \\t]+)"renderFx": \\{`).exec(text.slice(head.index)) : null;
  if (!head || !blockAt) throw new Error(`Could not find ${slug}.renderFx in the file text`);
  const pad = blockAt[1], unit = pad.slice(head[1].length);
  const start = head.index + blockAt.index;
  const open = text.indexOf("{", start);
  let depth = 0, end = -1, inString = false;
  for (let i = open; i < text.length; i += 1) {
    const c = text[i];
    if (inString) { if (c === "\\") i += 1; else if (c === '"') inString = false; continue; }
    if (c === '"') inString = true;
    else if (c === "{") depth += 1;
    else if (c === "}" && (depth -= 1) === 0) { end = i + 1; break; }
  }
  if (end < 0) throw new Error(`${slug}.renderFx is not closed in the file text`);
  const body = JSON.stringify(next, null, unit).split("\n").map((line, i) => (i === 0 ? line : `${pad}${line}`)).join(eol);
  const out = text.slice(0, open) + body + text.slice(end);
  const after = JSON.parse(out).channels;
  if (JSON.stringify({ ...after, [slug]: { ...after[slug], renderFx: null } }) !== JSON.stringify({ ...channels, [slug]: { ...channel, renderFx: null } })) throw new Error("The change touched more than the renderFx block. Nothing was written.");
  return out;
}

export function describe(catalog, slug, resolved) {
  const rows = Object.entries(resolved.effects).map(([id, e]) => {
    const extra = Object.entries(resolved.params[id] ?? {}).map(([k, v]) => ` ${k}=${v}`).join("");
    return `  ${e.on ? "on " : "off"}  ${id.padEnd(7)} ${String(e.strength).padEnd(5)}${extra.padEnd(14)} ${catalog.effects[id].name}`;
  });
  return [`${slug} / ${resolved.staging}`, ...rows].join("\n");
}

/** The generated file a video reads. `source` says where to change the values. */
export const projectFile = (slug, resolved) => ({
  note: "Generated by motion-video-plugin/scripts/render-fx.mjs. Do not edit: change channel-defaults.json (renderFx), then write this file again.",
  source: `motion-video-plugin/style-library/channel-defaults.json#channels.${slug}.renderFx.${resolved.staging}`,
  channel: slug,
  ...resolved,
});

/**
 * Why a project's .motion/render-fx.json no longer matches the channel, or null when it does. Pure: `file` is the
 * parsed project file, `channels` the channels of channel-defaults.json.
 */
export function staleReason(file, catalog, channels) {
  const slug = file?.channel, staging = file?.staging;
  if (!slug || !staging) return "the file names no channel or staging";
  if (!channels[slug]) return `unknown channel "${slug}"`;
  const want = projectFile(slug, resolveRenderFx(catalog, channels[slug], staging, slug));
  for (const id of Object.keys(want.effects)) {
    if (JSON.stringify(file.effects?.[id]) !== JSON.stringify(want.effects[id])) return `effect "${id}" is ${JSON.stringify(file.effects?.[id] ?? null)} in the file and ${JSON.stringify(want.effects[id])} in the channel`;
  }
  const extra = Object.keys(file.effects ?? {}).find((id) => !(id in want.effects));
  return extra ? `the file has an effect "${extra}" that the catalogue does not have` : null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [slug, staging, ...rest] = process.argv.slice(2);
  try {
    if (!slug || !staging) throw new Error("usage: render-fx.mjs <channel> <staging> [<effect> on|off|<strength>|<param>=<number> | --write <project>]  or  render-fx.mjs --check <project>");
    const catalog = JSON.parse(await readFile(CATALOG_FILE, "utf8"));
    let text = await readFile(DEFAULTS_FILE, "utf8");
    if (slug === "--check") {
      const file = path.join(staging, ".motion", "render-fx.json");
      const parsed = JSON.parse(await readFile(file, "utf8").catch(() => { throw new Error(`${file} does not exist. Write it: render-fx.mjs <channel> <staging> --write ${staging}`); }));
      const reason = staleReason(parsed, catalog, JSON.parse(text).channels);
      if (reason) throw new Error(`RENDER FX CHECK: FAIL. ${file}: ${reason}. Write it again: node motion-video-plugin/scripts/render-fx.mjs ${parsed.channel ?? "<channel>"} ${parsed.staging ?? "<staging>"} --write ${staging}`);
      console.log(`RENDER FX CHECK: PASS (${parsed.channel} / ${parsed.staging})`);
      process.exit(0);
    }
    const channelOf = () => {
      const channel = JSON.parse(text).channels[slug];
      if (!channel) throw new Error(`Unknown channel "${slug}"`);
      return channel;
    };
    if (rest[0] === "--write") {
      if (!rest[1]) throw new Error("--write needs a project folder");
      const file = path.join(rest[1], ".motion", "render-fx.json");
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, `${JSON.stringify(projectFile(slug, resolveRenderFx(catalog, channelOf(), staging, slug)), null, 2)}\n`);
      console.log(`wrote ${file}`);
    } else if (rest.length > 0) {
      if (rest.length !== 2) throw new Error("to change an effect give: <effect> on|off|<strength>|<param>=<number>");
      text = setRenderFx(text, catalog, slug, staging, rest[0], parseChange(catalog, rest[0], rest[1]));
      await writeFile(DEFAULTS_FILE, text);
    }
    console.log(describe(catalog, slug, resolveRenderFx(catalog, channelOf(), staging, slug)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
