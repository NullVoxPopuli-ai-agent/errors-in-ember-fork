import intersects from "semver/ranges/intersects";
import subset from "semver/ranges/subset";
import validRange from "semver/ranges/valid";

import type {
  Affected,
  Blueprint,
  Blueprints,
  Conflict,
  ErrorSummary,
  Message,
} from "#app/types.ts";

/** The dependencies of an app, to tell which errors it can have. */
export interface Project {
  name: string;
  /** Ranges of each package that is known to be there. `undefined` is a version that can't be read. */
  packages: Map<string, (string | undefined)[]>;
  /** The versions as the package.json has them. */
  listed?: Record<string, string>;
  /** Packages that can be there although the project does not list them. */
  possible: Set<string>;
  /** Packages that this project would list, or that no blueprint brings along. */
  known: Set<string>;
}

/**
 * What every project uses, listed or not. The package.json of an addon in a monorepo
 * has no ember-source, because the app that tests the addon has it.
 */
const always = ["ember-source", "node", "npm", "pnpm", "yarn"];

/** These only run in a build of ember-cli, also when an addon brings them along. */
const needEmberCli = new Set([
  "babel-plugin-debug-macros",
  "babel-plugin-ember-modules-api-polyfill",
  "babel-plugin-htmlbars-inline-precompile",
  "broccoli",
  "broccoli-plugin",
  "ember-auto-import",
  "ember-cli-babel",
  "ember-cli-htmlbars",
  "ember-cli-preprocess-registry",
  "ember-cli-typescript",
  "ember-cli-version-checker",
  "testem",
  "watch-detector",
  "webpack",
]);

function rangeOf(version: string): string | undefined {
  // `workspace:^1.0.0`, `npm:other-name@^1.0.0`
  const range = version.replace(/^workspace:/, "").replace(/^npm:.+@/, "");

  return validRange(range) ?? undefined;
}

function direct(dependencies: Record<string, string>): Project["packages"] {
  return new Map(Object.entries(dependencies).map(([name, version]) => [name, [rangeOf(version)]]));
}

export function projectFromBlueprint(blueprint: Blueprint, { lookedUp }: Blueprints): Project {
  const packages = direct(blueprint.direct);

  // A new install gets newer versions than the ones that were found once, within the same major.
  for (const [name, versions] of Object.entries(blueprint.indirect)) {
    packages.set(
      name,
      versions.map((version) => `${version.split(".")[0]}.x`),
    );
  }

  return {
    name: `${blueprint.blueprint} ${blueprint.version}`,
    packages,
    possible: new Set(always),
    known: new Set([...lookedUp, ...packages.keys()]),
  };
}

function isDependencies(value: unknown): value is Record<string, string> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((version) => typeof version === "string")
  );
}

/** Reads the text of a package.json. Throws an error with a message for the reader. */
export function projectFromPackageJson(
  text: string,
  { blueprints, lookedUp }: Blueprints,
): Project {
  let data: unknown;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("This file is not valid JSON. Choose the package.json of your app.");
  }

  const fields = (typeof data === "object" && data !== null ? data : {}) as Record<string, unknown>;
  const lists = [fields["peerDependencies"], fields["devDependencies"], fields["dependencies"]];
  const listed = Object.assign({}, ...lists.filter(isDependencies)) as Record<string, string>;
  const packages = direct(listed);

  if (packages.size === 0) {
    throw new Error("This file lists no dependencies. Choose the package.json of your app.");
  }

  return {
    name: typeof fields["name"] === "string" ? fields["name"] : "package.json",
    packages,
    listed,
    // A package.json does not show what its dependencies depend on.
    possible: new Set([
      ...always,
      ...blueprints
        .flatMap((blueprint) => Object.keys(blueprint.indirect))
        .filter((name) => packages.has("ember-cli") || !needEmberCli.has(name)),
    ]),
    known: new Set([
      ...lookedUp,
      ...blueprints.flatMap((blueprint) => Object.keys(blueprint.direct)),
    ]),
  };
}

/** Whether a project can print a message. When there is no way to tell, it can. */
export function canPrint(project: Project, message: Pick<Message, "package" | "versions">) {
  const ranges = project.packages.get(message.package);

  if (!ranges) return project.possible.has(message.package) || !project.known.has(message.package);

  const { versions } = message;

  if (!versions) return true;

  return ranges.some(
    (range) => range === undefined || intersects(range, versions, { includePrerelease: true }),
  );
}

function hasAffected(project: Project, { packages, without }: Affected) {
  if (without.some((name) => project.packages.has(name))) return false;

  return Object.entries(packages).every(([name, versions]) => {
    // A package.json shows everything that an app installed by itself. A blueprint is only the start of an app.
    if (project.listed && !project.packages.has(name)) return project.possible.has(name);

    return canPrint(project, { package: name, versions });
  });
}

/** Whether a project can have an error, apart from its messages. When there is no way to tell, it can. */
export function canHave(project: Project, { affects }: Pick<ErrorSummary, "affects">) {
  return affects.length === 0 || affects.some((item) => hasAffected(project, item));
}

export interface FoundConflict {
  error: ErrorSummary;
  conflict: Conflict;
  /** Whether every version that the project allows has the conflict, and not only some. */
  certain: boolean;
  /** The packages of the conflict, with the versions that the project lists. */
  versions: { name: string; version: string }[];
}

function findConflict(
  project: Project,
  conflict: Conflict,
): Omit<FoundConflict, "error"> | undefined {
  if (conflict.without.some((name) => project.packages.has(name))) return;

  const versions: FoundConflict["versions"] = [];
  let certain = true;

  for (const [name, bad] of Object.entries(conflict.packages)) {
    const [range] = project.packages.get(name) ?? [];

    if (!range || !intersects(range, bad, { includePrerelease: true })) return;
    if (!subset(range, bad, { includePrerelease: true })) certain = false;

    versions.push({ name, version: project.listed?.[name] ?? range });
  }

  return { conflict, certain, versions };
}

/** The errors that the versions of a project cause together. Certain ones come first. */
export function findConflicts(project: Project, errors: ErrorSummary[]): FoundConflict[] {
  return errors
    .flatMap((error) =>
      error.conflicts.flatMap((conflict) => {
        const found = findConflict(project, conflict);

        return found ? [{ error, ...found }] : [];
      }),
    )
    .sort((a, b) => Number(b.certain) - Number(a.certain));
}
