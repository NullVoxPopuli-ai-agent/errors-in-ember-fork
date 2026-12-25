---
title: "Old build tools still use the global `Ember`, which Ember 4 removed"
stage: runtime
messages:
  - text: "Ember is not defined"
    package: ember-source
    versions: ">=4.0.0"
    note: "A `ReferenceError` from the browser."
  - text: "Usage of the Ember Global is deprecated. You should import the Ember module or the specific API instead."
    package: ember-source
    versions: ">=3.27.0"
    note: "A warning in the build output. It lists every old copy of `ember-cli-babel`, and which addon uses it."
fixes:
  - kind: realign-dependencies
    when: Your app has the old packages
    packages:
      "ember-cli-babel": "^7.26.11 || ^8.2.0"
      "ember-cli-htmlbars": "^6.3.0"
  - kind: pin-dependency
    when: An addon has the old `ember-cli-babel`
    package: ember-cli-babel
    version: "^7.26.11"
    steps: |
      Upgrade the addon if it has a newer version. If not, this override gives it a newer compiler. It fixed `ember-truth-helpers` 2.0.0 in an Ember 4.12 app.
  - kind: change-code
    when: "The code itself says `Ember.`"
    steps: |
      The build tools can't fix this. Import what you need, such as `import Component from "@ember/component"`.
conflicts:
  - packages:
      ember-source: ">=4.0.0"
      ember-cli-babel: "<7.25.0"
  - packages:
      ember-source: ">=4.0.0"
      ember-cli-htmlbars: "<5.7.0"
reproductions:
  - title: An addon with an old `ember-cli-babel`
    packages:
      ember-truth-helpers: "2.0.0"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-truth-helpers@2.0.0
    files:
      tests/integration/index-test.js: |
        import { module, test } from 'qunit';
        import { render, waitFor } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'my-app/tests/helpers';

        module('Integration | index', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`{{#if (eq 1 1)}}<b>same</b>{{/if}}`);
            await waitFor('b');
            assert.dom('b').hasText('same');
          });
        });
    run: npx ember test
  - title: Old `ember-cli-htmlbars` in the app
    packages:
      ember-cli-htmlbars: "5.6.0"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-cli-htmlbars@5.6.0
    files:
      tests/acceptance/index-test.js: |
        import { module, test } from 'qunit';
        import { visit } from '@ember/test-helpers';
        import { setupApplicationTest } from 'my-app/tests/helpers';

        module('Acceptance | index', function (hooks) {
          setupApplicationTest(hooks);

          test('it renders', async function (assert) {
            await visit('/');
            assert.ok(true);
          });
        });
    run: npx ember test
  - title: The warning, in Ember 3.28
    packages:
      ember-cli-babel: "7.25.0"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-cli-babel@7.25.0 ember-source@3.28.12
    run: npx ember build
related:
  - modules-api-polyfill-reference-paths
  - name-is-not-defined
---

Older build tools rewrite `import Component from "@ember/component"` to `Ember.Component`. Ember 4 has no global `Ember`, so the rewritten code fails in the browser, although your source has only imports.

- `ember-cli-babel` stopped doing this for Ember 3.27 and newer in 7.25.0. The warning asks for 7.26.6 or newer.
- `ember-cli-htmlbars` stopped in 5.7.0. Older versions compile each template to `Ember.HTMLBars.template(…)`.
