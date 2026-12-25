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
affects:
  - packages:
      "ember-qunit": "<6.0.0"
reproductions:
  - packages:
      ember-qunit: "5.1.5"
      qunit-dom: "1.6.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-qunit@5.1.5 qunit-dom@1.6.0
    files:
      tests/test-helper.js: |
        import Application from 'my-app/app';
        import config from 'my-app/config/environment';
        import { setApplication } from '@ember/test-helpers';
        import { start } from 'ember-qunit';

        setApplication(Application.create(config.APP));

        start();
      tests/integration/example-test.js: |
        import { module, test } from 'qunit';
        import { setupRenderingTest } from 'ember-qunit';
        import { render } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';

        module('Integration | example', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`<p>hi</p>`);
            assert.dom('p').exists();
          });
        });
    run: "npx ember test"
related:
  - ember-qunit-test-container-missing
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
---

With ember-qunit 4 and older, `qunit-dom` adds `assert.dom` to the global `QUnit` by itself. It checks the version of ember-qunit, and from version 5 on it leaves that step to the app.
