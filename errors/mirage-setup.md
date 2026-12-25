---
title: "Mirage is not set up"
stage: runtime
messages:
  - text: "You must pass `owner` to startMirage()"
    package: "ember-cli-mirage"
    versions: ">=0.4.15"
  - text: "You must call one of the ember-qunit setupTest(), setupRenderingTest() or setupApplicationTest() methods before calling setupMirage()"
    package: "ember-cli-mirage"
    versions: ">=0.4.15"
  - text: "There is no makeServer function passed or registered as mirage:make-server"
    package: "ember-cli-mirage"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Mirage config default exported function must at least one parameter"
    package: "ember-cli-mirage"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Mirage was explicitly enabled in production, but its files were excluded from the build. Please, use only ENV['ember-cli-mirage'].enabled in production environment."
    package: "ember-cli-mirage"
    versions: ">=0.2.0"
  - text: "Only scenario/default.js is supported at this time."
    package: "ember-cli-mirage"
    versions: ">=0.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Call `setupMirage` after Ember's own setup, and export a function that makes the server.

      ```js
      // tests
      setupApplicationTest(hooks);
      setupMirage(hooks);

      // mirage/config.js
      import { createServer } from "miragejs";
      export default function (config) {
        return createServer({ ...config, routes() {} });
      }
      ```
  - kind: migrate-off-addon
    when: "You are on Vite, or want fewer dependencies"
    package: "ember-cli-mirage"
    replacement: "ember-mirage"
    steps: |
      `ember-mirage` is a v2 addon that only connects `miragejs` to tests. You keep the server in your own file.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-mirage: "3.0.4"
      miragejs: "0.1.48"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli-mirage=3.0.4 devDependencies.miragejs=0.1.48
      npm install --legacy-peer-deps
    files:
      tests/unit/cart-test.js: |
        import { module, test } from 'qunit';
        import { setupTest } from 'ember-qunit';
        import { setupMirage } from 'ember-cli-mirage/test-support';

        module('Unit | cart', function (hooks) {
          setupMirage(hooks);

          test('loads', function (assert) {
            assert.ok(this.server);
          });
        });
      mirage/config.js: |
        import { createServer } from 'miragejs';

        export default function (config) {
          return createServer({ ...config, routes() {} });
        }
    run: npx ember serve
    result: Open `/tests`, and look at the failed test.
---

`ember-cli-mirage` 3 no longer builds the server for you.
