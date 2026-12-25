---
title: "`tests/test-helper.js` doesn't call `setApplication`"
stage: test
messages:
  - text: "owner.visit is not a function"
    package: "@ember/test-helpers"
    versions: "<5.8.0"
    note: "With `setResolver` and no `setApplication`. Only tests that call `visit` fail."
  - text: "You must set up the ember-test-helpers environment with either `setResolver` or `setApplication` before running any tests."
    package: "@ember/test-helpers"
fixes:
  - kind: change-code
    steps: |
      Start the app in `tests/test-helper.js`, before `start()`:

      ```js
      import Application from "my-app/app";
      import config from "my-app/config/environment";
      import { setApplication } from "@ember/test-helpers";

      setApplication(Application.create(config.APP));
      ```

      `config/environment.js` has to set `APP.autoboot = false` for the test environment.
reproductions:
  - title: "setResolver"
    packages:
      "@ember/test-helpers": "3.3.1"
      ember-qunit: "8.1.1"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@5.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@3.3.1 ember-qunit@8.1.1
    files:
      tests/test-helper.js: |
        import Resolver from 'ember-resolver';
        import config from 'my-app/config/environment';
        import { setResolver } from '@ember/test-helpers';
        import { start } from 'ember-qunit';

        const resolver = Resolver.create();
        resolver.namespace = { modulePrefix: config.modulePrefix };
        setResolver(resolver);

        start();
      tests/acceptance/example-test.js: |
        import { module, test } from 'qunit';
        import { setupApplicationTest } from 'ember-qunit';
        import { visit } from '@ember/test-helpers';

        module('Acceptance | example', function (hooks) {
          setupApplicationTest(hooks);

          test('it visits', async function (assert) {
            await visit('/');
            assert.ok(true);
          });
        });
    run: "npx ember test"
  - title: "Neither"
    packages:
      "@ember/test-helpers": "5.8.1"
      ember-qunit: "9.3.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@5.8.1 ember-qunit@9.3.0
    files:
      tests/test-helper.js: |
        import { loadTests } from 'ember-qunit/test-loader';
        import { start } from 'ember-qunit';

        loadTests();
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
            assert.ok(this.element.querySelector('p'));
          });
        });
    run: "npx ember test"
related:
  - test-helper-without-setup
  - ember-data-old-test-setup
---

`setResolver` is how tests found the parts of the app before Ember 3. It gives unit tests what they need, but it doesn't start an app, so there is no router to visit a page with.
