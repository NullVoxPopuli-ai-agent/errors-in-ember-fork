---
title: "Import from a file inside `@ember/test-helpers`"
stage: build
messages:
  - text: "Module not found: Error: Package path ./dom/click is exported from package ${path}/@ember/test-helpers, but no valid target file was found (see exports field in ${path}/@ember/test-helpers/package.json)"
    package: webpack
    note: "With `@ember/test-helpers` 5.6.0 or newer. The same happens with the other files in `dom/`. After it, the build says `webpack returned errors to ember-auto-import`."
fixes:
  - kind: change-code
    steps: |
      Import the helper from the package itself:

      ```diff
      -import click from "@ember/test-helpers/dom/click";
      +import { click } from "@ember/test-helpers";
      ```
  - kind: realign-dependencies
    when: The import is in an addon that you can't upgrade
    packages:
      "@ember/test-helpers": "~5.5.2"
affects:
  - packages:
      "@ember/test-helpers": "*"
    without: ["@embroider/vite"]
reproductions:
  - packages:
      "@ember/test-helpers": "5.8.1"
      ember-auto-import: "2.13.2"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@5.8.1 ember-auto-import@2.13.2
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';
        import click from '@ember/test-helpers/dom/click';

        module('Unit | example', function () {
          test('it works', function (assert) {
            assert.ok(click);
          });
        });
    run: "npx ember build --environment=test"
related:
  - auto-import-webpack-errors
---

The package never promised that its inner files stay. Up to 5.5, there was one file for each helper, so the import happened to work. Version 5.6 puts all helpers in one file.
