import { module, test } from "qunit";

import { commandsFor } from "#utils/commands.ts";

import type { Fix } from "#app/types.ts";

function codes(fix: Fix) {
  return commandsFor(fix).map((command) => command.code);
}

module("Unit | commandsFor", function () {
  test("migrate-off-addon", function (assert) {
    assert.deepEqual(codes({ kind: "migrate-off-addon", package: "ember-fetch" }), [
      "pnpm remove ember-fetch",
    ]);
    assert.deepEqual(codes({ kind: "migrate-off-addon", package: "old", replacement: "new" }), [
      "pnpm remove old\npnpm add new",
    ]);
  });

  test("upgrade-addon", function (assert) {
    assert.deepEqual(
      codes({ kind: "upgrade-addon", package: "ember-modifier", version: "^4.0.0" }),
      ['pnpm add "ember-modifier@^4.0.0"'],
    );
  });

  test("install-polyfill", function (assert) {
    assert.deepEqual(codes({ kind: "install-polyfill", package: "a-polyfill" }), [
      "pnpm add -D a-polyfill",
    ]);
  });

  test("realign-dependencies", function (assert) {
    assert.deepEqual(
      codes({
        kind: "realign-dependencies",
        packages: { "@ember/test-helpers": "^5.0.0", "@ember/test-waiters": "^4.0.0" },
      }),
      ['pnpm add "@ember/test-helpers@^5.0.0" "@ember/test-waiters@^4.0.0"'],
    );
  });

  test("pin-dependency", function (assert) {
    const [pnpm, npm, yarn] = codes({ kind: "pin-dependency", package: "dep", version: "1.2.3" });

    assert.strictEqual(pnpm, 'overrides:\n  "dep": "1.2.3"');
    assert.deepEqual(JSON.parse(npm ?? ""), { overrides: { dep: "1.2.3" } });
    assert.deepEqual(JSON.parse(yarn ?? ""), { resolutions: { dep: "1.2.3" } });
  });

  test("pin-dependency with a parent", function (assert) {
    const [pnpm, npm, yarn] = codes({
      kind: "pin-dependency",
      package: "dep",
      version: "1.2.3",
      parent: "@scope/addon",
    });

    assert.strictEqual(pnpm, 'overrides:\n  "@scope/addon>dep": "1.2.3"');
    assert.deepEqual(JSON.parse(npm ?? ""), { overrides: { "@scope/addon": { dep: "1.2.3" } } });
    assert.deepEqual(JSON.parse(yarn ?? ""), { resolutions: { "@scope/addon/dep": "1.2.3" } });
  });

  test("changes to code and config have no command", function (assert) {
    assert.deepEqual(codes({ kind: "change-code", steps: "" }), []);
    assert.deepEqual(codes({ kind: "change-config", steps: "" }), []);
  });
});
