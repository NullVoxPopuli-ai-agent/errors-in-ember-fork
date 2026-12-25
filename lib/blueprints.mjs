// Records which dependency versions each Ember blueprint gives a new app.
//
//   node blueprints.mjs <folder with the entries> <output.json> [work folder]
//
// It generates an app or addon with default options for the newest stable patch of each minor, and lets pnpm
// resolve a lockfile, so `indirect` has the versions that a new install gets today.
// Needs pnpm and network access. ember-cli 3 runs on Node.js 16, through `npx node@16`.
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";

const [entries, output, workArg] = process.argv.slice(2);
if (!entries || !output)
  throw new Error("Usage: node blueprints.mjs <entries> <output.json> [work folder]");

const work = workArg ? resolve(workArg) : await mkdtemp(join(tmpdir(), "blueprints-"));
const generators = ["7.5.0", "5.12.0", "4.4.1"];
// Without these layers, ember.nvp makes an app that has no tests and no linter.
const nvpLayers = ["typescript", "qunit", "prettier", "eslint-bundled"];
const env = { ...process.env, CI: "1", NO_COLOR: "1" };
const exec = promisify(execFile);
const run = (command, args, cwd) =>
  exec(command, args, { cwd, env, maxBuffer: 1e8, timeout: 280_000 });

const parse = (version) => version.split(".").map(Number);
const compare = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

async function newestOfEachMinor(name, from, before = "9999.0.0", extra = {}) {
  const { stdout } = await run("npm", ["view", name, "versions", "--json"]);
  const minors = new Map();
  const stable = JSON.parse(stdout).filter((version) => /^\d+\.\d+\.\d+$/.test(version));
  for (const version of stable.sort(compare)) {
    if (compare(version, from) < 0 || compare(version, before) >= 0) continue;
    minors.set(parse(version).slice(0, 2).join("."), version);
  }
  return [...minors.values()].map((version) => ({ blueprint: name, name, version, ...extra }));
}

async function packagesInEntries() {
  const names = new Set();
  for (const file of await readdir(entries)) {
    if (!file.endsWith(".md")) continue;
    const text = await readFile(join(entries, file), "utf8");
    const messages = text.match(/^messages:\n((?: .*\n|\n)*)/m)?.[1] ?? "";
    for (const [, name] of messages.matchAll(/^ {4}package: *["']?([^"'\s]+)/gm)) names.add(name);
  }
  return [...names].sort();
}

/** The resolved versions of each package in a pnpm lockfile. */
function lockedVersions(lockfile) {
  const versions = new Map();
  const packages = lockfile.split(/^packages:$/m)[1]?.split(/^snapshots:$/m)[0] ?? "";
  for (const [, name, version] of packages.matchAll(/^ {2}'?(@?[^@\s']+)@(\d[^:'(]*)'?:/gm)) {
    versions.set(name, [...(versions.get(name) ?? []), version].sort());
  }
  return versions;
}

const folderOf = ({ blueprint, version }) =>
  join(work, `${blueprint.replaceAll(/\W/g, "_")}-${version}`);

/** Runs `ember new` or `ember addon`, and returns the folder of the new project. */
async function generateWithEmberCli(item, parent) {
  const { name, version, command = "new" } = item;
  const project = command === "addon" ? "my-addon" : "my-app";
  const args = [command, project, "--skip-npm", "--skip-git"];
  const own = name === "ember-cli";
  if (!own) args.push("-b", `${name}@${version}`);
  // Old releases of a blueprint only work with an ember-cli of their time.
  const [major, minor] = parse(version);
  const sameAge = name.startsWith("@ember-tooling/") ? [`~${major}.${minor}.0`] : [];
  const attempts = own ? [version] : [...sameAge, ...generators];
  for (const [index, cli] of attempts.entries()) {
    await rm(parent, { recursive: true, force: true });
    await mkdir(parent, { recursive: true });
    const packages = ["-p", `ember-cli@${cli}`];
    if (cli.startsWith("3.")) packages.push("-p", "node@16");
    try {
      await run("npx", ["--yes", ...packages, "ember", ...args], parent);
      break;
    } catch (error) {
      if (index === attempts.length - 1) throw error;
    }
  }
}

/** ember.nvp has its own command line, and needs Node.js 24. */
let nvpQueue = Promise.resolve();

async function generateWithNvp({ version, type }, parent) {
  await rm(parent, { recursive: true, force: true });
  await mkdir(parent, { recursive: true });
  const options = ["--name", "my-app", "--path", "./my-app", "--type", type, "--confirm", "yes"];
  const layers = nvpLayers.flatMap((layer) => ["--layers", layer]);
  const packages = ["-p", `ember.nvp@${version}`, "-p", "node@24"];
  const generate = () =>
    run("npx", ["--yes", ...packages, "ember.nvp", ...options, ...layers], parent);
  // One at a time, because npx breaks when several processes install the same package at once.
  const turn = nvpQueue.then(generate);
  nvpQueue = turn.catch(() => {});
  await turn;
}

/** The folder with the package.json. Some addon blueprints make a monorepo, with the addon inside. */
function packageFolder(parent) {
  const folders = ["my-app", "my-addon/packages/my-addon", "my-addon/my-addon", "my-addon"];
  const found = folders.find((folder) => existsSync(join(parent, folder, "package.json")));
  return found && join(parent, found);
}

async function inspect(item, names) {
  const parent = folderOf(item);
  if (!existsSync(join(parent, "done"))) {
    await (item.name === "ember.nvp"
      ? generateWithNvp(item, parent)
      : generateWithEmberCli(item, parent));
    await writeFile(join(parent, "done"), "");
  }
  const app = packageFolder(parent);
  if (!existsSync(join(app, "pnpm-lock.yaml"))) {
    await run(
      "pnpm",
      ["install", "--lockfile-only", "--ignore-workspace", "--no-strict-peer-dependencies"],
      app,
    );
  }
  const { dependencies, devDependencies } = JSON.parse(
    await readFile(join(app, "package.json"), "utf8"),
  );
  const direct = { ...dependencies, ...devDependencies };
  const locked = lockedVersions(await readFile(join(app, "pnpm-lock.yaml"), "utf8"));
  const indirect = Object.fromEntries(
    names
      .filter((name) => locked.has(name) && !(name in direct))
      .map((name) => [name, locked.get(name)]),
  );
  return { blueprint: item.blueprint, version: item.version, direct, indirect };
}

const names = await packagesInEntries();
const addon = { command: "addon" };
const latest = "9999.0.0";
// ember.nvp looks up the newest versions when it runs, so only its newest release can be compared.
const nvp = (await newestOfEachMinor("ember.nvp", "3.0.0")).at(-1);
const nvpTypes = ["app", "library", "widget", "custom-element", "extension"];
// From ember-cli 6.8, `ember new` uses @ember/app-blueprint unless it is told otherwise.
const todo = [
  ...(await newestOfEachMinor("ember-cli", "3.4.0", "6.8.0")),
  ...(await newestOfEachMinor("@ember-tooling/classic-build-app-blueprint", "6.8.0")),
  ...(await newestOfEachMinor("@ember/app-blueprint", "6.6.0")),
  ...(await newestOfEachMinor("ember-cli", "3.4.0", "6.8.0", {
    ...addon,
    blueprint: "ember-cli (addon)",
  })),
  ...(await newestOfEachMinor(
    "@ember-tooling/classic-build-addon-blueprint",
    "6.8.0",
    latest,
    addon,
  )),
  ...(await newestOfEachMinor("@embroider/addon-blueprint", "1.0.0", latest, addon)),
  ...(await newestOfEachMinor("@ember/addon-blueprint", "0.1.0", latest, addon)),
  ...nvpTypes.map((type) => ({ ...nvp, type, blueprint: `ember.nvp (${type})` })),
];
const results = new Array(todo.length);
let next = 0;
let failed = false;
await Promise.all(
  [1, 2, 3].map(async () => {
    while (next < todo.length) {
      const index = next++;
      const item = todo[index];
      try {
        results[index] = await inspect(item, names);
        console.log(`${item.blueprint} ${item.version}`);
      } catch (error) {
        failed = true;
        console.error(`${item.blueprint} ${item.version} failed: ${error.stderr || error.message}`);
      }
    }
  }),
);
await writeFile(
  output,
  JSON.stringify({ lookedUp: names, blueprints: results.filter(Boolean) }, null, 2) + "\n",
);
if (failed) process.exitCode = 1;
