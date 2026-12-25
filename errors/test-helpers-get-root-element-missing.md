---
title: "`@ember/test-helpers/dom/get-root-element` no longer exists"
stage: test
messages:
  - text: '[vite]: Rolldown failed to resolve import "@ember/test-helpers/dom/get-root-element" from "${file}".'
    package: vite
    versions: ">=8.0.0"
  - text: '[vite]: Rollup failed to resolve import "@ember/test-helpers/dom/get-root-element" from "${file}".'
    package: vite
    versions: "<8.0.0"
  - text: 'Could not resolve "@ember/test-helpers/dom/get-root-element" imported by "${addonName}".'
    package: vite
    versions: ">=8.0.0"
    note: "In the browser, before any test runs. The addon has `@ember/test-helpers` as an optional peer dependency."
fixes:
  - kind: change-code
    when: The import is in your own code
    steps: |
      ```diff
      -import getRootElement from "@ember/test-helpers/dom/get-root-element";
      +import { getRootElement } from "@ember/test-helpers";
      ```

      `@ember/test-helpers` 4 has this export too.
  - kind: realign-dependencies
    when: The import is in an addon that has no fix yet
    packages:
      "@ember/test-helpers": "~5.5.0"
affects:
  - packages:
      "@ember/test-helpers": ">=5.6.0"
reproductions:
  - packages:
      "@ember/test-helpers": "5.8.1"
      ember-source: "7.5.0"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev @ember/test-helpers@5.8.1 ember-source@7.5.0 vite@8.4.6
    files:
      tests/unit/root-test.js: |
        import getRootElement from "@ember/test-helpers/dom/get-root-element";
        import { module, test } from "qunit";

        module("Unit | root", function () {
          test("it has a root element", function (assert) {
            assert.ok(getRootElement);
          });
        });
    run: pnpm vite build --mode development
related:
  - glimmer-tracking-peer-dependency
---

`@ember/test-helpers` 5.6.0 puts all of its code in one file. Its `package.json` still allows `@ember/test-helpers/dom/…`, but the files are gone.

Addons with modals use this function to find the element that tests render into. Some of them put the import in `importSync` with a `try` around it. That catches the error on a classic build. Vite turns `importSync` into a normal import, so there the whole addon fails to load.
