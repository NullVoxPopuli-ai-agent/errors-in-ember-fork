import { module, test } from "qunit";

import {
  canHave,
  canPrint,
  findConflicts,
  projectFromBlueprint,
  projectFromPackageJson,
} from "#utils/project.ts";

import type { Affected, Blueprint, Blueprints, Conflict, ErrorSummary } from "#app/types.ts";

const classic: Blueprint = {
  blueprint: "ember-cli",
  version: "3.28.6",
  direct: { "ember-source": "~3.28.8", "ember-data": "~3.28.6" },
  indirect: { "@embroider/macros": ["0.47.2", "1.16.9"] },
};

const vite: Blueprint = {
  blueprint: "@ember/app-blueprint",
  version: "7.5.1",
  direct: { "ember-source": "~7.5.0", "@embroider/macros": "^1.21.0" },
  indirect: {},
};

const blueprints: Blueprints = {
  lookedUp: ["ember-source", "ember-data", "@embroider/macros", "ember-concurrency"],
  blueprints: [classic, vite],
};

function upload(dependencies: Record<string, string>) {
  return projectFromPackageJson(JSON.stringify({ name: "my-app", devDependencies: dependencies }));
}

function error(slug: string, ...conflicts: Partial<Conflict>[]): ErrorSummary {
  return {
    slug,
    title: slug,
    stage: "build",
    messages: [],
    fixes: [],
    affects: [],
    conflicts: conflicts.map((conflict) => ({ packages: {}, without: [], ...conflict })),
  };
}

module("Unit | project", function () {
  test("a blueprint can print what its versions print", function (assert) {
    const project = projectFromBlueprint(classic, blueprints);

    assert.true(canPrint(project, { package: "ember-source", versions: ">=3.16.0" }));
    assert.false(canPrint(project, { package: "ember-source", versions: ">=4.0.0" }));
    assert.true(canPrint(project, { package: "ember-source" }), "no known versions");
  });

  test("a dependency of a dependency counts for its whole major version", function (assert) {
    const project = projectFromBlueprint(classic, blueprints);

    assert.true(canPrint(project, { package: "@embroider/macros", versions: ">=1.18.0" }));
    assert.false(canPrint(project, { package: "@embroider/macros", versions: ">=2.0.0" }));
  });

  test("a blueprint can't print errors of a package that it does not have", function (assert) {
    const project = projectFromBlueprint(vite, blueprints);

    assert.false(canPrint(project, { package: "ember-data" }));
    assert.true(canPrint(project, { package: "pnpm" }), "a tool");
    assert.true(canPrint(project, { package: "never-looked-up" }), "unknown");
  });

  test("the blueprint of an addon without ember-source gets the errors of every version", function (assert) {
    const addon = { ...vite, direct: { "@embroider/addon-dev": "^8.0.0" } };

    assert.true(canPrint(projectFromBlueprint(addon, blueprints), { package: "ember-source" }));
  });

  test("a package.json can print what its versions print", function (assert) {
    const project = upload({ "ember-source": "~4.12.0", "ember-concurrency": "^4.0.0" });

    assert.strictEqual(project.name, "my-app");
    assert.true(canPrint(project, { package: "ember-source", versions: ">=4.0.0 <5.0.0" }));
    assert.false(canPrint(project, { package: "ember-source", versions: ">=5.0.0" }));
    assert.true(canPrint(project, { package: "ember-concurrency", versions: ">=4.0.0" }));
    assert.false(canPrint(project, { package: "ember-data" }), "not listed");
    assert.false(canPrint(project, { package: "@embroider/macros" }), "a dependency can bring it");
    assert.false(canPrint(project, { package: "never-looked-up" }), "unknown, and not listed");
    assert.true(canPrint(project, { package: "pnpm" }), "a tool");
  });

  test("versions that are not ranges", function (assert) {
    const project = upload({
      "ember-source": "npm:my-ember@^4.0.0",
      "ember-data": "workspace:^3.0.0",
      "ember-concurrency": "github:machty/ember-concurrency",
    });

    assert.false(canPrint(project, { package: "ember-source", versions: "<4.0.0" }));
    assert.false(canPrint(project, { package: "ember-data", versions: ">=4.0.0" }));
    assert.true(canPrint(project, { package: "ember-concurrency", versions: "<1.0.0" }));
  });

  test("files that are not the package.json of an app", function (assert) {
    assert.throws(() => projectFromPackageJson("{"), /not valid JSON/);
    assert.throws(() => projectFromPackageJson("null"), /lists no dependencies/);
    assert.throws(() => projectFromPackageJson('{"name":"x"}'), /lists no dependencies/);
  });

  test("an error that needs versions of other packages", function (assert) {
    const affects: Affected[] = [
      { packages: { "ember-source": "<4.0.0" }, without: [] },
      { packages: { "ember-cli": "*" }, without: ["vite"] },
    ];

    assert.true(canHave(upload({ "ember-source": "~7.5.0" }), { affects: [] }));
    assert.true(canHave(upload({ "ember-source": "~3.28.0" }), { affects }), "first item");
    assert.false(canHave(upload({ "ember-source": "~7.5.0" }), { affects }), "no item");
    assert.true(
      canHave(upload({ "ember-source": "~7.5.0", "ember-cli": "~7.5.0" }), { affects }),
      "second item",
    );
    assert.false(
      canHave(upload({ "ember-source": "~7.5.0", "ember-cli": "~7.5.0", vite: "^8.0.0" }), {
        affects,
      }),
      "has the package that should be missing",
    );
    assert.true(canHave(upload({ "ember-source": "workspace:*" }), { affects }), "any version");
    assert.true(canHave(projectFromBlueprint(classic, blueprints), { affects }));
  });

  test("an app has to list a package that nothing else brings along", function (assert) {
    const affects: Affected[] = [{ packages: { "ember-cli-mirage": "*" }, without: [] }];

    assert.false(canHave(upload({ "ember-source": "~7.5.0" }), { affects }));
    assert.true(canHave(upload({ "ember-cli-mirage": "github:some/fork" }), { affects }));
    assert.true(
      canHave(projectFromBlueprint(classic, blueprints), { affects }),
      "a new app can get it later",
    );
  });

  test("a package that always comes with another one", function (assert) {
    assert.false(canPrint(upload({ "ember-source": "~7.5.0" }), { package: "broccoli" }));
    assert.true(canPrint(upload({ "ember-cli": "~7.5.0" }), { package: "broccoli" }));
    assert.true(canPrint(upload({ "@babel/core": "^7.0.0" }), { package: "@babel/parser" }));
  });

  test("the packages of ember-data", function (assert) {
    const old = { package: "ember-data", versions: "<5.0.0" };

    assert.false(canPrint(upload({ "ember-source": "~4.12.0" }), old));
    assert.true(canPrint(upload({ "@ember-data/model": "~4.12.0" }), old));
    assert.false(canPrint(upload({ "@ember-data/model": "~5.3.0" }), old));
    assert.false(canPrint(upload({ "@warp-drive/core": "~5.8.0" }), old));
    assert.true(canPrint(upload({ "@warp-drive/core": "~5.8.0" }), { package: "ember-data" }));
    assert.true(canPrint(upload({ "ember-data": "~4.12.0" }), { package: "@ember-data/adapter" }));
    assert.false(canPrint(upload({ "ember-data": "~4.12.0" }), { package: "@warp-drive/ember" }));
  });

  test("conflicts, certain ones first", function (assert) {
    const found = findConflicts(upload({ "ember-source": "~3.28.0", "ember-cli": "^5.0.0" }), [
      error("other-versions", { packages: { "ember-source": ">=4.0.0", "ember-cli": ">=5.0.0" } }),
      error("not-installed", { packages: { "ember-source": "<4.0.0", "ember-data": "*" } }),
      error("possible", { packages: { "ember-source": "<4.0.0", "ember-cli": ">=5.4.0" } }),
      error("certain", { packages: { "ember-source": "<4.0.0", "ember-cli": ">=5.0.0" } }),
    ]);

    assert.deepEqual(
      found.map(({ error: { slug }, certain }) => [slug, certain]),
      [
        ["certain", true],
        ["possible", false],
      ],
    );
    assert.deepEqual(found[0]?.versions, [
      { name: "ember-source", version: "~3.28.0" },
      { name: "ember-cli", version: "^5.0.0" },
    ]);
  });

  test("conflicts with a missing package", function (assert) {
    const errors = [
      error("missing", { packages: { "ember-source": ">=5.0.0" }, without: ["@ember/string"] }),
    ];

    assert.strictEqual(findConflicts(upload({ "ember-source": "~5.4.0" }), errors).length, 1);
    assert.deepEqual(
      findConflicts(upload({ "ember-source": "~5.4.0", "@ember/string": "^3.0.0" }), errors),
      [],
    );
  });
});
