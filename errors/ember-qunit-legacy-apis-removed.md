---
title: "`moduleFor`, `moduleForComponent` and `module` were removed from `ember-qunit`"
stage: test
messages:
  - text: "(0 , _emberQunit.moduleForComponent) is not a function"
    package: ember-qunit
    versions: ">=5.0.0"
    note: "The same happens with `moduleFor` and `moduleForModel`. The test is named `TestLoader Failures: ${module}: could not be loaded`."
  - text: "(0 , _emberQunit.module) is not a function"
    package: ember-qunit
    versions: ">=5.0.0"
    note: "The same happens with `test`, `only`, `skip` and `todo`."
  - text: 'The usage "moduleForComponent" is deprecated. Please migrate the "${name}" module to use "setupRenderingTest".'
    package: ember-qunit
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-qunit.deprecate-legacy-apis`."
  - text: 'The usage "moduleForModel" is deprecated. Please migrate the "${name}" module to the new test APIs.'
    package: ember-qunit
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-qunit.deprecate-legacy-apis`."
  - text: 'The usage "moduleFor" is deprecated. Please migrate the "${name}" module to use "module"'
    package: ember-qunit
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-qunit.deprecate-legacy-apis`."
fixes:
  - kind: change-code
    steps: |
      Import `module` and `test` from `qunit`, and the setup functions from `ember-qunit`:

      ```diff
      -import { moduleForComponent, test } from "ember-qunit";
      +import { module, test } from "qunit";
      +import { setupRenderingTest } from "ember-qunit";
      +import { render } from "@ember/test-helpers";

      -moduleForComponent("my-button", "Integration | my-button", { integration: true });
      +module("Integration | my-button", function (hooks) {
      +  setupRenderingTest(hooks);

      -test("it renders", function (assert) {
      -  this.render(hbs`{{my-button}}`);
      -});
      +  test("it renders", async function (assert) {
      +    await render(hbs`<MyButton />`);
      +  });
      +});
      ```

      Use `setupTest` in place of `moduleFor` and `moduleForModel`, and `this.owner.lookup("service:session")` in place of `this.subject()`. The codemod `ember-qunit-codemod` does most of this.
  - kind: realign-dependencies
    when: You have too many old tests to change at once
    packages:
      "ember-qunit": "^4.6.0"
    steps: |
      ember-qunit 4.6 still runs them, on ember-source 3.28 too. It has both ways to write tests, so you can change one file at a time.
reproductions:
  - title: "moduleForComponent"
    packages:
      ember-source: "3.28.12"
      ember-qunit: "5.1.5"
      "@ember/test-helpers": "2.9.6"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-source@3.28.12 ember-qunit@5.1.5 @ember/test-helpers@2.9.6
    files:
      tests/integration/example-test.js: |
        import { moduleForComponent, test } from 'ember-qunit';
        import { hbs } from 'ember-cli-htmlbars';

        moduleForComponent('my-button', 'Integration | my-button', { integration: true });

        test('it renders', function (assert) {
          this.render(hbs`{{my-button}}`);
          assert.ok(true);
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
  - title: "module"
    packages:
      ember-qunit: "5.1.5"
      "@ember/test-helpers": "2.9.6"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-qunit@5.1.5 @ember/test-helpers@2.9.6
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'ember-qunit';

        module('Unit | example', function () {
          test('it works', function (assert) {
            assert.ok(true);
          });
        });
    run: "npx ember test"
    result: "The command does not exit after the tests. Stop it with Ctrl+C."
related:
  - ember-test-helpers-module-removed
  - ember-data-old-test-setup
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
  - title: ember-qunit-codemod
    url: https://github.com/ember-codemods/ember-qunit-codemod
---

These functions are the way to write tests from before Ember 3.0. ember-qunit 5 removed them, and it no longer passes on the functions of `qunit`.

On ember-source 3.28 with ember-qunit 5.1.5, the tests in the other files still run, but `ember test` may not exit after it.
