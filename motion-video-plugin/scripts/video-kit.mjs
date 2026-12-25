// Locked copies of the motion kit and one shared install for new videos.
// Commands: see sync-motion-kit.mjs and motion-kit/README.md.
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const kitDir = fileURLToPath(new URL("../motion-kit/", import.meta.url));
const MANIFEST = "video-kit.json";
const KIT = "src/kit";

/**
 * Kit files every new video gets, at the same path under src/kit/. Only files that import nothing from the video
 * belong here. art/, pov/, cast/, amal/ and series/ still read the video's own theme or spec, so they stay hand copies.
 */
export const LOCKED = [
  "Camera.tsx", "keyCurve.ts", "Plane.tsx", "View.tsx",
  "cinema/keyCurve.ts", "cinema/Cinema.tsx", "cinema/DepthStage.tsx", "cinema/Texture.tsx",
  "transitions/Transitions.tsx", "transitions/ShotCuts.tsx",
  "MotionKit.tsx", "CoverBadge.tsx", "SeriesBadge.tsx", "NameTag.tsx",
  "captions.ts", "NarrationCaptions.tsx",
  "fonts/Fonts.ts", "fonts/fonts.json",
  "theme.ts", "timing.ts", "words.mjs", "words.d.mts", "spec-kit.mjs", "sfx/sfxlib.py",
  "runtime/package.json",
];
// The server leaves package-lock.json out of every draft, so the lock is stored under another name.
const RENAMED = [["runtime/package-lock.json", `${KIT}/runtime/lock.json`]];

const posix = (file) => file.split(path.sep).join("/");
const TEXT = /\.(tsx?|mts|mjs|json|py|txt)$/;
/** Text is hashed and written with LF, so a Windows checkout with CRLF gives the same hash. */
const content = (file) => (TEXT.test(file) ? Buffer.from(readFileSync(file, "utf8").replaceAll("\r\n", "\n")) : readFileSync(file));
const sha = (data) => createHash("sha256").update(data).digest("hex");
const isLink = (file) => lstatSync(file, { throwIfNoEntry: false })?.isSymbolicLink() ?? false;

function filesIn(dir, base = dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith(".") || entry.name === "Thumbs.db") return []; // .DS_Store and the like
    if (entry.isDirectory()) return entry.name === "__pycache__" ? [] : filesIn(full, base);
    return [posix(path.relative(base, full))];
  });
}

/** [file in the kit, file in the project] for everything a video carries. */
function fileList(kit, sounds) {
  return [
    ...LOCKED.map((file) => [file, `${KIT}/${file}`]),
    ...RENAMED,
    ...filesIn(path.join(kit, "fonts/files")).map((file) => [`fonts/files/${file}`, `public/fonts/${file}`]),
    ...filesIn(path.join(kit, "fonts/licenses")).map((file) => [`fonts/licenses/${file}`, `public/fonts/licenses/${file}`]),
    ...sounds.map((name) => [`sfx/files/${name}.mp3`, `public/sfx/${name}.mp3`]),
  ];
}

function readManifest(project) {
  const file = path.join(project, MANIFEST);
  if (!existsSync(file) && existsSync(project) && readdirSync(project).join() === "node_modules" && isLink(path.join(project, "node_modules"))) {
    throw new Error(`${project} only holds the link to the shared install, left over from a removed worktree. The folder can be deleted.`);
  }
  if (!existsSync(file)) throw new Error(`${file} not found: this video was not made with the "new" command`);
  return JSON.parse(readFileSync(file, "utf8"));
}

const writeManifest = (project, manifest) => writeFileSync(path.join(project, MANIFEST), `${JSON.stringify(manifest, null, 2)}\n`);

const versions = new Map();

/** For people only: which kit commit the files came from. The hashes decide everything else. Asked once per run. */
function kitVersion(kit) {
  if (versions.has(kit)) return versions.get(kit);
  const git = (...args) => execFileSync("git", args, { cwd: kit, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  let version = "unknown";
  try {
    const commit = git("log", "-1", "--format=%h %cs", "--", ".");
    version = git("status", "--porcelain", "--", ".") ? `${commit} + local changes` : commit || "unknown";
  } catch {
    // Not a git checkout.
  }
  versions.set(kit, version);
  return version;
}

function writeKit({ project, kit, sounds, before = {} }) {
  const list = fileList(kit, sounds);
  const missing = list.filter(([from]) => !existsSync(path.join(kit, from))).map(([from]) => from);
  if (missing.length > 0) throw new Error(`not in the kit: ${missing.join(", ")}`);
  const own = list.filter(([from, to]) => {
    const full = path.join(project, to);
    return !before[to] && existsSync(full) && sha(content(full)) !== sha(content(path.join(kit, from)));
  });
  if (own.length > 0) throw new Error(`the video already has its own ${own.map(([, to]) => to).join(", ")}. Rename or move it first.`);
  mkdirSync(project, { recursive: true });
  // If this stops halfway, the mark stays and `update` may finish the job although files are missing.
  writeManifest(project, { note: "An update was interrupted. Run the update command.", pending: true, kit: "", sounds, files: before });
  rmSync(path.join(project, KIT), { recursive: true, force: true });
  const files = {};
  for (const [from, to] of list) {
    const data = content(path.join(kit, from));
    mkdirSync(path.dirname(path.join(project, to)), { recursive: true });
    writeFileSync(path.join(project, to), data);
    files[to] = sha(data);
  }
  writeManifest(project, { note: "Written by sync-motion-kit.mjs. Do not edit the files listed here.", kit: kitVersion(kit), sounds, files });
}

const toName = (project) => path.basename(path.resolve(project)).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");

const starters = (project) => ({
  "package.json": `${JSON.stringify({
    name: toName(project), version: "1.0.0", private: true, license: "UNLICENSED",
    description: "Packages come from src/kit/runtime. Run the setup command instead of npm install.",
    scripts: { dev: "remotion studio", typecheck: "tsc --noEmit" },
  }, null, 2)}\n`,
  "tsconfig.json": `${JSON.stringify({
    compilerOptions: {
      target: "ES2018", module: "Preserve", moduleResolution: "Bundler", jsx: "react-jsx", strict: true, noEmit: true,
      lib: ["es2022", "dom", "dom.iterable"], esModuleInterop: true, skipLibCheck: true, forceConsistentCasingInFileNames: true,
      noUnusedLocals: true, resolveJsonModule: true,
    },
    include: ["src/**/*.ts", "src/**/*.tsx"],
  }, null, 2)}\n`,
  // No bundler cache: about 229 MB per video, and it would be shared between videos that render at the same time.
  "remotion.config.ts": `import { Config } from "@remotion/cli/config";\n\nConfig.setVideoImageFormat("jpeg");\nConfig.setOverwriteOutput(true);\nConfig.setCachingEnabled(false);\n`,
  "src/index.ts": `import { registerRoot } from "remotion";\nimport { Root } from "./Root";\n\nregisterRoot(Root);\n`,
  "src/timing.ts": `import spec from "../.motion/production-spec.json";\nimport words from "../public/audio/narration-words.json";\nimport { createTiming } from "./kit/timing";\n\nexport const { at, sceneClock, sceneKeys, pop, ramp, stride } = createTiming(spec, words);\n`,
  "src/theme.ts": `import styleTokens from "../.motion/style-tokens.json";\nimport { createTheme } from "./kit/theme";\n\nexport const { getTheme, themeTimeline } = createTheme(styleTokens);\nexport type Theme = ReturnType<typeof getTheme>;\n`,
});

/** Starts a video. Refuses a folder that already has code, so an existing video is never touched. */
export function newProject({ project, kit = kitDir, sounds = [] }) {
  const files = starters(project);
  const taken = [MANIFEST, "src", ...Object.keys(files).filter((file) => !file.startsWith("src/"))].filter((name) => existsSync(path.join(project, name)));
  if (taken.length > 0) throw new Error(`${project} already has ${taken.join(", ")}. "new" only starts a new video.`);
  writeKit({ project, kit, sounds: [...new Set(sounds)].sort() });
  for (const [file, text] of Object.entries(files)) writeFileSync(path.join(project, file), text);
}

export function checkProject({ project, store = defaultStore() }) {
  const { files, pending } = readManifest(project);
  if (pending) return { errors: ["an update was interrupted. Run update."], warnings: [] };
  const errors = [];
  for (const [file, hash] of Object.entries(files)) {
    const full = path.join(project, file);
    if (!existsSync(full)) errors.push(`missing: ${file}`);
    else if (sha(content(full)) !== hash) errors.push(`edited: ${file}`);
  }
  for (const file of filesIn(path.join(project, KIT))) {
    if (!files[`${KIT}/${file}`]) errors.push(`not a kit file: ${KIT}/${file}`);
  }
  const warnings = [];
  if (errors.length === 0) {
    const modules = path.join(project, "node_modules");
    const dir = runtimeDir(project, store);
    if (!isLink(modules)) warnings.push(existsSync(modules) ? "node_modules is this video's own folder, not the shared install. Run setup." : "node_modules is not linked. Run setup.");
    else if (!isReady(dir)) warnings.push("the shared install is missing or damaged. Run setup.");
    else if (!linksTo(modules, dir)) warnings.push("node_modules links to another install. Run setup.");
    if (existsSync(path.join(project, LOCK))) warnings.push(`${LOCK} must not be here: with it, "npm ci" deletes the shared install through the link. Run setup.`);
  }
  return { errors, warnings };
}

const LOCK = "package-lock.json";
const linksTo = (modules, dir) => isLink(modules) && existsSync(modules) && realpathSync(modules) === realpathSync(path.join(dir, "node_modules"));
/** The packages and the browser are there. A folder that only exists is not enough: something may have emptied it. */
const isReady = (dir) => ["remotion/package.json", ".remotion"].every((file) => existsSync(path.join(dir, "node_modules", file)));

function requireUnedited(project, store) {
  const { errors } = checkProject({ project, store });
  if (errors.length > 0) throw new Error(`locked files were changed, nothing was written:\n  ${errors.join("\n  ")}\nMove the change to the kit or to the video's own files, then restore them with git.`);
}

/** Moves an unfinished video to today's kit. Never called by another command. */
export function updateProject({ project, kit = kitDir, store = defaultStore() }) {
  const before = readManifest(project);
  if (!before.pending) requireUnedited(project, store);
  writeKit({ project, kit, sounds: before.sounds, before: before.files });
  const after = readManifest(project);
  const names = new Set([...Object.keys(before.files), ...Object.keys(after.files)]);
  return { changed: [...names].filter((file) => before.files[file] !== after.files[file]).sort() };
}

/** Adds shared sounds. Kit code in the video stays at its own version. */
export function addSounds({ project, names, kit = kitDir }) {
  const manifest = readManifest(project);
  const unknown = names.filter((name) => !existsSync(path.join(kit, `sfx/files/${name}.mp3`)));
  if (unknown.length > 0) throw new Error(`not in the kit: ${unknown.join(", ")} (known: ${soundNames(kit).join(", ")})`);
  for (const name of names.filter((item) => !manifest.sounds.includes(item))) {
    const to = `public/sfx/${name}.mp3`;
    if (existsSync(path.join(project, to))) throw new Error(`${to} is already the video's own sound`);
    mkdirSync(path.join(project, "public/sfx"), { recursive: true });
    const data = readFileSync(path.join(kit, `sfx/files/${name}.mp3`));
    writeFileSync(path.join(project, to), data);
    manifest.files[to] = sha(data);
    manifest.sounds.push(name);
  }
  manifest.sounds.sort();
  writeManifest(project, manifest);
}

export const soundNames = (kit = kitDir) => filesIn(path.join(kit, "sfx/files")).map((file) => file.replace(/\.mp3$/, "")).sort();

export const defaultStore = () => process.env.VIDEO_KIT_STORE || path.join(os.homedir(), ".cache", "animation-video", "runtime");

const runtimeFiles = (project) => ["package.json", "lock.json"].map((name) => path.join(project, KIT, "runtime", name));

/** One folder per package list and lock, so a finished video keeps its Remotion version. */
export function runtimeDir(project, store = defaultStore()) {
  return path.join(store, sha(Buffer.concat(runtimeFiles(project).map(content))).slice(0, 16));
}

function run(command, args, cwd) {
  // npm is a .cmd file on Windows, which only starts through a shell. The arguments are fixed, never user input.
  const result = spawnSync(command, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed in ${cwd}`);
}

function npmInstall(dir) {
  run("npm", ["ci", "--no-audit", "--no-fund"], dir);
  // Must run here: on Windows, Remotion can't create its browser folder through the link in a project.
  run("npx", ["--no-install", "remotion", "browser", "ensure"], dir);
}

const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** Windows refuses to rename a folder while a virus scanner still reads it, so try for a while. */
function moveInPlace(from, to) {
  for (let attempt = 1; ; attempt++) {
    try {
      renameSync(from, to);
      return;
    } catch (error) {
      if (isReady(to)) return; // Another setup finished first. Its install is the same.
      if (attempt === 30) throw error;
      sleep(1000);
    }
  }
}

/** Installs once per lock and links the video to it. Returns { dir, installed }. */
export function setupProject({ project, store = defaultStore(), install = npmInstall }) {
  readManifest(project);
  requireUnedited(project, store);
  const dir = runtimeDir(project, store);
  const installed = !isReady(dir);
  if (installed) {
    mkdirSync(store, { recursive: true });
    // Built under another name and moved when complete, so a stopped install is never used.
    const tmp = mkdtempSync(path.join(store, "tmp-"));
    try {
      const [list, lock] = runtimeFiles(project);
      cpSync(list, path.join(tmp, "package.json"));
      cpSync(lock, path.join(tmp, "package-lock.json"));
      install(tmp);
      if (!isReady(tmp)) throw new Error(`the install in ${tmp} has no Remotion or no browser`);
      if (existsSync(dir) && !isReady(dir)) rmSync(dir, { recursive: true, force: true }); // damaged: replace it
      moveInPlace(tmp, dir);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  }
  // A lock appears after "npm install" in the video. With it, "npm ci" would empty the shared install through the link.
  rmSync(path.join(project, LOCK), { force: true });
  linkModules(path.join(project, "node_modules"), dir);
  return { dir, installed };
}

function linkModules(modules, dir) {
  if (linksTo(modules, dir)) return; // Leave it alone: a render may be using it.
  if (isLink(modules)) unlinkSync(modules);
  else rmSync(modules, { recursive: true, force: true });
  try {
    symlinkSync(path.resolve(dir, "node_modules"), modules, process.platform === "win32" ? "junction" : "dir");
  } catch (error) {
    if (!linksTo(modules, dir)) throw error; // Otherwise another setup of this video made the same link first.
  }
}

/** Every folder in the store with its size in MB. Old ones and tmp- leftovers can be deleted by hand. */
export function storeSizes(store = defaultStore()) {
  const size = (dir) => readdirSync(dir, { withFileTypes: true }).reduce((sum, entry) => {
    const full = path.join(dir, entry.name);
    return sum + (entry.isDirectory() ? size(full) : lstatSync(full).size);
  }, 0);
  return readdirSync(store).map((name) => ({ name, mb: Math.round(size(path.join(store, name)) / 1e6) }));
}
