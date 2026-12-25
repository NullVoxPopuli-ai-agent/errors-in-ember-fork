---
title: "ember-qunit 8 or newer with an ember-cli that is too old for it"
stage: test
messages:
  - text: "Testem was unable to detect a test framework, please load it before invoking Testem.hookIntoTestFramework"
    package: testem
    note: "Comes from `ember test`, as a global error in the first test. Fewer tests than usual run after it, so check the total."
    source: https://github.com/ember-cli/ember-cli/pull/10300
fixes:
  - kind: realign-dependencies
    when: You want to stay on ember-cli 4
    packages:
      "ember-cli": "~4.12.2"
    steps: |
      4.8.1 has the fix too, but 4.9, 4.10 and 4.11 do not.

      `ember-cli` and `ember-source` don't have to be the same version. An app on ember-source 3.28 passes its tests with ember-cli 4.12.3, ember-qunit 9.3.0 and `@ember/test-helpers` 5.8.1.
  - kind: realign-dependencies
    when: You are on ember-cli 5.0
    packages:
      "ember-cli": "^5.1.0"
  - kind: realign-dependencies
    when: You can't upgrade ember-cli yet
    packages:
      "ember-qunit": "^7.0.0"
      "@ember/test-helpers": "^3.0.3"
    steps: |
      ember-qunit 7 needs ember-source 4. On ember-source 3.28, use `ember-qunit` 6.2 with `@ember/test-helpers` 2.9.
affects:
  - packages:
      "ember-cli": "<5.1.0"
conflicts:
  - packages:
      ember-qunit: ">=8.0.0"
      ember-cli: "<4.8.1 || >=4.9.0 <4.12.2 || >=5.0.0 <5.1.0"
    note: "`ember test` fails. The app itself works."
reproductions:
  - packages:
      ember-cli: "5.0.0"
      ember-qunit: "8.0.1"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@5.0.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-qunit@8.0.1
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';

        module('Unit | example', function () {
          test('it works', function (assert) {
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - ember-qunit-no-tests-were-run
  - ember-qunit-unmet-peer-dependencies
links:
  - title: ember-qunit 8.0.0 changelog
    url: https://github.com/emberjs/ember-qunit/blob/main/addon/CHANGELOG.md
---

Old versions of ember-cli connect Testem to QUnit as soon as `test-support.js` loads. Up to version 7, ember-qunit replaced that code. ember-qunit 8 is a v2 addon and can't, and it loads QUnit later, so Testem finds nothing. Newer versions of ember-cli first check that QUnit is there.

The install gives no warning, because ember-qunit doesn't list `ember-cli` as a peer dependency.
