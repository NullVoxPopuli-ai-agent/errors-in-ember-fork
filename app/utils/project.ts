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
  /** Packages that a blueprint would list if it had them. An app that starts from it can add others. */
  known?: Set<string>;
}

/** Tools that a project uses without listing them. */
const tools = [
  "node",
  "npm",
  "pnpm",
  "yarn",
  "only-allow",
  "ember-vite-codemod",
  "@embroider/template-tag-codemod",
  "@svg-jar/codemod",
  "ember.nvp",
];

/**
 * Packages that do the work of another one, which always brings them along.
 * An app has their errors when it lists one of the packages on the right.
 */
const parts: Record<string, string[]> = {
  "@babel/helper-create-class-features-plugin": ["@babel/core", "ember-cli-babel"],
  "@babel/helpers": ["@babel/core", "ember-cli-babel"],
  "@babel/parser": ["@babel/core", "ember-cli-babel"],
  "@babel/preset-env": ["ember-cli-babel"],
  "@babel/template": ["@babel/core", "ember-cli-babel"],
  "@ember-data/request-utils": ["ember-data"],
  "@ember-data/store": ["ember-data"],
  "@embroider/core": ["@embroider/compat", "@embroider/vite", "@embroider/webpack"],
  "@embroider/shared-internals": ["@embroider/compat", "@embroider/core", "@embroider/vite"],
  "@glimmer/tracking": ["ember-source"],
  "babel-plugin-debug-macros": ["ember-cli-babel"],
  "babel-plugin-ember-modules-api-polyfill": ["ember-cli-babel"],
  "babel-plugin-htmlbars-inline-precompile": ["ember-cli-htmlbars"],
  broccoli: ["ember-cli"],
  "broccoli-bridge": ["ember-css-modules"],
  "broccoli-plugin": ["ember-cli"],
  "clean-css": ["ember-cli"],
  "content-tag": ["ember-template-imports", "@embroider/core", "@embroider/vite"],
  "ember-cli-preprocess-registry": ["ember-cli"],
  "ember-eslint-parser": ["eslint-plugin-ember"],
  fastboot: ["ember-cli-fastboot"],
  rolldown: ["vite"],
  rollup: ["vite"],
  testem: ["ember-cli"],
  "watch-detector": ["ember-cli"],
  webpack: ["ember-auto-import", "@embroider/webpack"],
};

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
    // The blueprint of an addon can leave ember-source to the app that tests it.
    possible: new Set([...tools, "ember-source"]),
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
export function projectFromPackageJson(text: string): Project {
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
    possible: new Set([
      ...tools,
      ...Object.keys(parts).filter((name) => parts[name]?.some((owner) => packages.has(owner))),
    ]),
  };
}

function rangesOf({ packages }: Project, name: string) {
  const ranges = packages.get(name);

  if (ranges) return ranges;

  // The packages of ember-data and WarpDrive have the same versions, and an app can list any of them.
  if (name === "ember-data" || name.startsWith("@ember-data/")) {
    const family = [...packages].filter(([other]) =>
      /^(ember-data$|@ember-data\/|@warp-drive\/)/.test(other),
    );

    if (family.length > 0) return family.flatMap(([, found]) => found);
  }

  return undefined;
}

/**
 * Whether a project can print a message. A package.json that does not list a package can't have
 * its errors. When there is no way to tell which version it has, it can.
 */
export function canPrint(project: Project, message: Pick<Message, "package" | "versions">) {
  const ranges = rangesOf(project, message.package);

  if (!ranges) {
    if (project.possible.has(message.package)) return true;

    return project.known !== undefined && !project.known.has(message.package);
  }

  const { versions } = message;

  if (!versions) return true;

  return ranges.some(
    (range) => range === undefined || intersects(range, versions, { includePrerelease: true }),
  );
}

function hasAffected(project: Project, { packages, without }: Affected) {
  if (without.some((name) => project.packages.has(name))) return false;

  return Object.entries(packages).every(([name, versions]) =>
    canPrint(project, { package: name, versions }),
  );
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
