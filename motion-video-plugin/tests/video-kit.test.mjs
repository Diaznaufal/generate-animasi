import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { addSounds, checkProject, kitDir, LOCKED, newProject, setupProject, soundNames, updateProject } from "../scripts/video-kit.mjs";

/**
 * A temp folder with a store and a fake install that counts its runs. `kit` is the real one, so only tests that
 * change the kit pay for a copy: they ask for `{ editKit: true }`.
 */
function setup(t, { editKit = false } = {}) {
  const root = mkdtempSync(path.join(os.tmpdir(), "video-kit-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const kit = editKit ? path.join(root, "kit") : kitDir;
  if (editKit) for (const part of [...LOCKED, "runtime", "fonts", "sfx"]) cpSync(path.join(kitDir, part), path.join(kit, part), { recursive: true });
  const store = path.join(root, "store");
  let installs = 0;
  const install = (dir) => {
    installs += 1;
    mkdirSync(path.join(dir, "node_modules/remotion"), { recursive: true });
    mkdirSync(path.join(dir, "node_modules/.remotion"));
    writeFileSync(path.join(dir, "node_modules/remotion/package.json"), "{}");
    writeFileSync(path.join(dir, "node_modules/remotion/keep.txt"), "keep");
  };
  const video = (name) => path.join(root, "output", name);
  return { root, kit, store, install, video, installs: () => installs };
}
const read = (...parts) => readFileSync(path.join(...parts), "utf8");

test("a new video passes the check and holds every locked file", (t) => {
  const { kit, store, install, video } = setup(t);
  const project = video("a");
  newProject({ project, kit, sounds: ["pop"] });
  setupProject({ project, store, install });
  assert.deepEqual(checkProject({ project, store }), { errors: [], warnings: [] });
  for (const file of LOCKED) assert.ok(existsSync(path.join(project, "src/kit", file)), file);
  assert.ok(existsSync(path.join(project, "public/sfx/pop.mp3")));
  assert.ok(existsSync(path.join(project, "src/kit/runtime/lock.json")), "the server drops package-lock.json");
  assert.equal(JSON.parse(read(project, "package.json")).dependencies, undefined);
});

test("new refuses a folder with code and changes nothing", (t) => {
  const { kit, video } = setup(t);
  const project = video("old");
  mkdirSync(path.join(project, "src"), { recursive: true });
  writeFileSync(path.join(project, "package.json"), "{}");
  assert.throws(() => newProject({ project, kit }), /already has src, package\.json/);
  assert.deepEqual(readdirSync(project).sort(), ["package.json", "src"]);
});

test("new accepts a folder that only has the approved plan", (t) => {
  const { kit, video } = setup(t);
  const project = video("planned");
  mkdirSync(path.join(project, ".motion"), { recursive: true });
  newProject({ project, kit });
  assert.ok(existsSync(path.join(project, "src/index.ts")));
});

test("an unknown sound stops new before it writes anything", (t) => {
  const { kit, video } = setup(t);
  assert.throws(() => newProject({ project: video("a"), kit, sounds: ["nope"] }), /not in the kit: sfx\/files\/nope\.mp3/);
  assert.equal(existsSync(video("a")), false);
});

test("check finds edited, missing and added kit files", (t) => {
  const { kit, store, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  writeFileSync(path.join(project, "src/kit/Camera.tsx"), "// mine");
  rmSync(path.join(project, "src/kit/View.tsx"));
  writeFileSync(path.join(project, "src/kit/Extra.tsx"), "");
  assert.deepEqual(checkProject({ project, store }).errors, ["edited: src/kit/Camera.tsx", "missing: src/kit/View.tsx", "not a kit file: src/kit/Extra.tsx"]);
});

test("a CRLF checkout passes the check and uses the same install", (t) => {
  const { kit, store, install, video, installs } = setup(t);
  const [lf, crlf] = [video("lf"), video("crlf")];
  newProject({ project: lf, kit });
  newProject({ project: crlf, kit });
  for (const file of ["Camera.tsx", "runtime/package.json", "runtime/lock.json"]) {
    const full = path.join(crlf, "src/kit", file);
    writeFileSync(full, readFileSync(full, "utf8").replaceAll("\n", "\r\n"));
  }
  assert.deepEqual(checkProject({ project: crlf, store }).errors, []);
  setupProject({ project: lf, store, install });
  setupProject({ project: crlf, store, install });
  assert.equal(installs(), 1);
});

test("a kit change reaches a video only through update", (t) => {
  const { kit, store, video } = setup(t, { editKit: true });
  const project = video("a");
  newProject({ project, kit });
  const before = read(project, "src/kit/Plane.tsx");
  writeFileSync(path.join(kit, "Plane.tsx"), `${before}// fixed\n`);
  assert.equal(read(project, "src/kit/Plane.tsx"), before);
  assert.deepEqual(checkProject({ project, store }).errors, []);
  assert.deepEqual(updateProject({ project, kit, store }).changed, ["src/kit/Plane.tsx"]);
  assert.match(read(project, "src/kit/Plane.tsx"), /\/\/ fixed/);
  newProject({ project: video("b"), kit });
  assert.match(read(video("b"), "src/kit/Plane.tsx"), /\/\/ fixed/);
});

test("update refuses while a locked file is edited, so the edit is not lost", (t) => {
  const { kit, store, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  writeFileSync(path.join(project, "src/kit/Camera.tsx"), "// mine");
  assert.throws(() => updateProject({ project, kit, store }), /edited: src\/kit\/Camera\.tsx/);
  assert.equal(read(project, "src/kit/Camera.tsx"), "// mine");
});

test("a new package lock makes a second install and leaves the first video on its own", (t) => {
  const { kit, store, install, video, installs } = setup(t, { editKit: true });
  newProject({ project: video("old"), kit });
  const first = setupProject({ project: video("old"), store, install });
  writeFileSync(path.join(kit, "runtime/package-lock.json"), `${read(kit, "runtime/package-lock.json")}\n`);
  newProject({ project: video("new"), kit });
  const second = setupProject({ project: video("new"), store, install });
  assert.notEqual(first.dir, second.dir);
  assert.equal(installs(), 2);
  assert.deepEqual(checkProject({ project: video("old"), store }).warnings, []);
});

test("an install that stops halfway is never used", (t) => {
  const { kit, store, install, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  const broken = (dir) => {
    mkdirSync(path.join(dir, "node_modules"));
    throw new Error("network");
  };
  assert.throws(() => setupProject({ project, store, install: broken }), /network/);
  assert.deepEqual(readdirSync(store), []);
  assert.equal(setupProject({ project, store, install }).installed, true);
});

test("setup replaces a video's own node_modules and keeps the shared install", (t) => {
  const { kit, store, install, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  const { dir } = setupProject({ project, store, install });
  rmSync(path.join(project, "node_modules"), { recursive: true, force: true });
  assert.ok(existsSync(path.join(dir, "node_modules/remotion/keep.txt")), "deleting the link keeps the target");
  mkdirSync(path.join(project, "node_modules/own"), { recursive: true });
  assert.match(checkProject({ project, store }).warnings[0], /own folder/);
  assert.equal(setupProject({ project, store, install }).installed, false);
  assert.ok(lstatSync(path.join(project, "node_modules")).isSymbolicLink());
  assert.equal(realpathSync(path.join(project, "node_modules")), realpathSync(path.join(dir, "node_modules")));
});

test("setup removes a lock, because npm ci would empty the shared install through the link", (t) => {
  const { kit, store, install, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  setupProject({ project, store, install });
  writeFileSync(path.join(project, "package-lock.json"), "{}");
  assert.match(checkProject({ project, store }).warnings[0], /npm ci/);
  setupProject({ project, store, install });
  assert.equal(existsSync(path.join(project, "package-lock.json")), false);
  assert.deepEqual(checkProject({ project, store }).warnings, []);
});

test("setup installs again when the shared install was emptied", (t) => {
  const { kit, store, install, video, installs } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  const { dir } = setupProject({ project, store, install });
  for (const damage of ["node_modules/remotion", "node_modules/.remotion", "node_modules"]) {
    rmSync(path.join(dir, damage), { recursive: true });
    assert.match(checkProject({ project, store }).warnings[0], /damaged/);
    assert.equal(setupProject({ project, store, install }).installed, true, damage);
    assert.deepEqual(checkProject({ project, store }).warnings, []);
  }
  assert.equal(installs(), 4);
  assert.deepEqual(readdirSync(store), [path.basename(dir)]);
});

test("two videos that install at the same time share one install", (t) => {
  const { kit, store, install, video, installs } = setup(t);
  for (const name of ["a", "b"]) newProject({ project: video(name), kit });
  const meanwhile = (dir) => {
    setupProject({ project: video("b"), store, install });
    install(dir);
  };
  setupProject({ project: video("a"), store, install: meanwhile });
  assert.equal(installs(), 2);
  assert.equal(readdirSync(store).length, 1);
  for (const name of ["a", "b"]) assert.deepEqual(checkProject({ project: video(name), store }), { errors: [], warnings: [] });
});

test("update finishes an update that was interrupted", (t) => {
  const { kit, store, video } = setup(t);
  const project = video("a");
  newProject({ project, kit, sounds: ["pop"] });
  const manifest = path.join(project, "video-kit.json");
  writeFileSync(manifest, JSON.stringify({ ...JSON.parse(readFileSync(manifest, "utf8")), pending: true }));
  rmSync(path.join(project, "src/kit"), { recursive: true });
  assert.deepEqual(checkProject({ project, store }).errors, ["an update was interrupted. Run update."]);
  assert.throws(() => setupProject({ project, store }), /interrupted/);
  updateProject({ project, kit, store });
  assert.deepEqual(checkProject({ project, store }).errors, []);
  assert.ok(existsSync(path.join(project, "public/sfx/pop.mp3")));
});

test("new and update never overwrite the video's own files", (t) => {
  const { kit, store, video } = setup(t);
  for (const file of ["remotion.config.ts", "public/sfx/pop.mp3"]) {
    const project = video(path.basename(file));
    mkdirSync(path.dirname(path.join(project, file)), { recursive: true });
    writeFileSync(path.join(project, file), "own");
    assert.throws(() => newProject({ project, kit, sounds: ["pop"] }), /already has/);
    assert.equal(read(project, file), "own");
    assert.equal(existsSync(path.join(project, "src")), false);
  }
  const project = video("a");
  newProject({ project, kit });
  const manifest = path.join(project, "video-kit.json");
  const font = "public/fonts/inter-latin-wght-normal.woff2";
  const data = JSON.parse(read(manifest));
  delete data.files[font];
  writeFileSync(manifest, JSON.stringify(data));
  writeFileSync(path.join(project, font), "own");
  assert.throws(() => updateProject({ project, kit, store }), /its own public\/fonts\/inter/);
  assert.equal(read(project, font), "own");
});

test("a .DS_Store is neither copied nor an error", (t) => {
  const { kit, store, video } = setup(t, { editKit: true });
  const project = video("a");
  writeFileSync(path.join(kit, "fonts/files/.DS_Store"), "");
  newProject({ project, kit });
  writeFileSync(path.join(project, "src/kit/.DS_Store"), "");
  assert.equal(existsSync(path.join(project, "public/fonts/.DS_Store")), false);
  assert.deepEqual(checkProject({ project, store }).errors, []);
});

test("setup never touches a video that was not made with new", (t) => {
  const { store, install, video } = setup(t);
  mkdirSync(path.join(video("old"), "node_modules/own"), { recursive: true });
  assert.throws(() => setupProject({ project: video("old"), store, install }), /not made with/);
  assert.ok(existsSync(path.join(video("old"), "node_modules/own")));
});

test("sounds adds shared sounds and never overwrites the video's own", (t) => {
  const { kit, store, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  addSounds({ project, kit, names: ["ding", "pop"] });
  assert.deepEqual(checkProject({ project, store }).errors, []);
  writeFileSync(path.join(project, "public/sfx/tap.mp3"), "own");
  assert.throws(() => addSounds({ project, kit, names: ["tap"] }), /own sound/);
  assert.throws(() => addSounds({ project, kit, names: ["nope"] }), /not in the kit: nope/);
});

test("locked files import only each other and packages in the runtime list", () => {
  const list = JSON.parse(read(kitDir, "runtime/package.json"));
  const lock = JSON.parse(read(kitDir, "runtime/package-lock.json"));
  for (const file of LOCKED.filter((name) => /\.(tsx?|mjs)$/.test(name))) {
    for (const [, from] of read(kitDir, file).matchAll(/^(?:import|export)[^;]*? from "([^"]+)";/gm)) {
      if (from.startsWith("node:")) continue;
      if (!from.startsWith(".")) {
        const name = from.split("/").slice(0, from.startsWith("@") ? 2 : 1).join("/");
        assert.ok(list.dependencies[name], `${file} needs ${name} in runtime/package.json`);
        continue;
      }
      const target = path.posix.join(path.posix.dirname(file), from);
      assert.ok(["", ".ts", ".tsx"].some((end) => LOCKED.includes(target + end)), `${file} imports ${from}, which is not locked`);
    }
  }
  assert.deepEqual(lock.packages[""].dependencies, list.dependencies, "run npm install --package-lock-only in runtime/");
  assert.deepEqual(lock.packages[""].devDependencies, list.devDependencies);
});

test("every sound recipe has its file", () => {
  const recipes = read(kitDir, "sfx/sfxlib.py").match(/SOUNDS = \{fn\.__name__: fn for fn in \[([^\]]+)\]/)[1];
  assert.deepEqual(soundNames(), recipes.split(",").map((name) => name.trim()).filter(Boolean).sort());
});

test("the command line reports PASS, FAIL and a missing folder with the right exit code", (t) => {
  const { kit, video } = setup(t);
  const project = video("a");
  newProject({ project, kit });
  const script = fileURLToPath(new URL("../scripts/sync-motion-kit.mjs", import.meta.url));
  const cli = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
  const pass = cli("check", project);
  assert.equal(pass.status, 0);
  assert.match(pass.stdout, /KIT CHECK: PASS/);
  writeFileSync(path.join(project, "src/kit/Camera.tsx"), "");
  const fail = cli("check", project);
  assert.equal(fail.status, 1);
  assert.match(fail.stderr, /KIT CHECK: FAIL/);
  assert.equal(cli("check").status, 2);
  assert.match(cli("new", project).stderr, /already has/);
});
