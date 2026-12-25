---
title: "`assert.dom` is missing after the upgrade to ember-qunit 5"
stage: test
messages:
  - text: "assert.dom is not a function"
    package: qunit-dom
    note: "With ember-qunit 5.0.0 or newer."
fixes:
  - kind: change-code
    steps: |
      Set up `qunit-dom` in `tests/test-helper.js`, before `start()`:

      ```js
      import * as QUnit from "qunit";
      import { setup } from "qunit-dom";

      setup(QUnit.assert);
      ```

      If `qunit-dom` is not in the `devDependencies` of the app, install it.
related:
  - ember-qunit-test-container-missing
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
---

With ember-qunit 4 and older, `qunit-dom` adds `assert.dom` to the global `QUnit` by itself. It checks the version of ember-qunit, and from version 5 on it leaves that step to the app.
