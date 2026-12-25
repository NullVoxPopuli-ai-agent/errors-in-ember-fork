---
title: "The `ember-test-helpers` module was removed"
stage: test
messages:
  - text: "Could not find module `ember-test-helpers/wait` imported from `${origin}`"
    package: loader.js
    note: "With `@ember/test-helpers` 2.0.0 or newer. The test is named `TestLoader Failures: ${module}: could not be loaded`."
fixes:
  - kind: change-code
    steps: |
      Use `settled` from `@ember/test-helpers`:

      ```diff
      -import wait from "ember-test-helpers/wait";
      +import { settled } from "@ember/test-helpers";

      -await wait();
      +await settled();
      ```

      For other imports from `ember-test-helpers`, change the name of the package to `@ember/test-helpers`.
related:
  - ember-qunit-legacy-apis-removed
  - could-not-find-module
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
---

`ember-test-helpers` is the old name of `@ember/test-helpers`. Version 1 had its modules under both names. Version 2 dropped the old name for all of them except `has-ember-version`, and ember-qunit 5 needs version 2.
