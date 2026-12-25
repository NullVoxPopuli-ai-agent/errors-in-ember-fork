---
title: "`tests/index.html` has no container for the tests"
stage: test
messages:
  - text: "Cannot read properties of null (reading 'classList')"
    package: ember-source
    versions: "<4.5.0"
    note: 'Seen with ember-source 3.28.12. Every test that starts the app fails with it, as in `Promise rejected before "it renders"`.'
  - text: "Could not find rootElement (#ember-testing)"
    package: ember-source
    versions: ">=4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it. Seen with ember-source 5.4.1 and 6.4.0."
fixes:
  - kind: change-config
    steps: |
      Add the container to `tests/index.html`, after `{{content-for "test-body"}}`:

      ```html
      <div id="qunit"></div>
      <div id="qunit-fixture">
        <div id="ember-testing-container">
          <div id="ember-testing"></div>
        </div>
      </div>
      ```
affects:
  - packages:
      "ember-qunit": "<6.0.0"
reproductions:
  - title: "ember-source 3.28"
    packages:
      ember-source: "3.28.12"
      ember-qunit: "5.1.5"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-source@3.28.12 ember-qunit@5.1.5
    files:
      tests/index.html: |
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>MyApp Tests</title>

            {{content-for "head"}}
            {{content-for "test-head"}}

            <link rel="stylesheet" href="{{rootURL}}assets/vendor.css">
            <link rel="stylesheet" href="{{rootURL}}assets/my-app.css">
            <link rel="stylesheet" href="{{rootURL}}assets/test-support.css">

            {{content-for "head-footer"}}
            {{content-for "test-head-footer"}}
          </head>
          <body>
            {{content-for "body"}}
            {{content-for "test-body"}}

            <script src="/testem.js" integrity=""></script>
            <script src="{{rootURL}}assets/vendor.js"></script>
            <script src="{{rootURL}}assets/test-support.js"></script>
            <script src="{{rootURL}}assets/my-app.js"></script>
            <script src="{{rootURL}}assets/tests.js"></script>

            {{content-for "body-footer"}}
            {{content-for "test-body-footer"}}
          </body>
        </html>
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
  - title: "ember-source 6.4"
    packages:
      ember-source: "6.4.0"
      ember-qunit: "9.3.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-source@6.4.0 ember-qunit@9.3.0
    files:
      tests/index.html: |
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>MyApp Tests</title>

            {{content-for "head"}}
            {{content-for "test-head"}}

            <link rel="stylesheet" href="{{rootURL}}assets/vendor.css">
            <link rel="stylesheet" href="{{rootURL}}assets/my-app.css">
            <link rel="stylesheet" href="{{rootURL}}assets/test-support.css">

            {{content-for "head-footer"}}
            {{content-for "test-head-footer"}}
          </head>
          <body>
            {{content-for "body"}}
            {{content-for "test-body"}}

            <script src="/testem.js" integrity=""></script>
            <script src="{{rootURL}}assets/vendor.js"></script>
            <script src="{{rootURL}}assets/test-support.js"></script>
            <script src="{{rootURL}}assets/my-app.js"></script>
            <script src="{{rootURL}}assets/tests.js"></script>

            {{content-for "body-footer"}}
            {{content-for "test-body-footer"}}
          </body>
        </html>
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
  - application-root-element
  - assert-dom-is-not-a-function
  - tests-file-not-loaded
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
---

Tests render the app into `#ember-testing`. Up to version 4, ember-qunit added that element to the page. Since version 5, it has to be in the `tests/index.html` of the app. Apps made before ember-cli 3.24 don't have it.
