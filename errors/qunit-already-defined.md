---
title: "The tests load QUnit twice"
stage: test
messages:
  - text: "QUnit has already been defined."
    package: qunit
fixes:
  - kind: realign-dependencies
    when: You have ember-qunit 4
    packages:
      "ember-qunit": "^5.1.5"
      "@ember/test-helpers": "^2.6.0"
      "qunit": "^2.17.2"
    steps: |
      ember-qunit 4 brings its own QUnit. The app should list `qunit` only from ember-qunit 5 on. Upgrade all three together, or remove `qunit` from the app until you do.
  - kind: change-config
    when: You have a newer ember-qunit
    steps: |
      Look for another copy: a `<script>` for QUnit in `tests/index.html`, an `app.import` in `ember-cli-build.js`, or a second version in the output of `npm ls qunit`.
reproductions:
  - packages:
      ember-qunit: "4.6.0"
      qunit: "2.26.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm uninstall @ember/test-helpers
      npm install --save-dev ember-qunit@4.6.0 qunit@2.26.0
    files:
      tests/test-helper.js: |
        import Application from 'my-app/app';
        import config from 'my-app/config/environment';
        import { setApplication } from '@ember/test-helpers';
        import { start } from 'ember-qunit';

        setApplication(Application.create(config.APP));

        start();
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
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';

        module('Unit | example', function () {
          test('it works', function (assert) {
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - tests-file-not-loaded
  - ember-qunit-test-container-missing
---

QUnit puts itself on `window`, and refuses to load when there already is one.
