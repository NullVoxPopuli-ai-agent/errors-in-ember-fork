---
title: "`deprecate` was called without `for`, `since` or `until`"
stage: runtime
messages:
  - text: "When calling `Ember.deprecate` you must provide an `options` hash as the third parameter.  `options` should include `id` and `until` properties."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-debug.deprecate-options-missing`."
  - text: "When calling `Ember.deprecate` you must provide `id` in options."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-debug.deprecate-id-missing`."
  - text: "When calling `Ember.deprecate` you must provide `until` in options."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-debug.deprecate-until-missing`."
  - text: "When calling `deprecate`, you must provide a description as the first argument."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide a condition as the second argument."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide an options object as the third argument. The options object must include the `for`, `id`, `since` and `until` options (`url` is optional)."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide the `for` option."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide the `id` option."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide the `since` option. `since` must include the `available` and/or the `enabled` option."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide the `since.available` and/or the `since.enabled` option."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate`, you must provide a valid SemVer version for the `until` option."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`since.available` must be a valid SemVer version."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`since.enabled` must be a valid SemVer version."
    package: "ember-cli"
    versions: ">=4.2.0 <7.1.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When calling `deprecate` you must provide an `options` hash as the third parameter.  `options` should include `id` and `until` properties."
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'When calling `deprecate` you must provide `${option}` in options. Missing options.${option} in "${id}" deprecation'
    package: "ember-source"
    versions: ">=3.24.0"
fixes:
  - kind: change-code
    when: "The call is in your own code"
    steps: |
      ```js
      deprecate("Use `newThing` instead.", false, {
        id: "my-app.old-thing",
        for: "my-app",
        since: { available: "2.0.0", enabled: "2.0.0" },
        until: "3.0.0",
      });
      ```
  - kind: change-code
    when: "The call is in an addon"
    steps: |
      Upgrade the addon. An addon from before Ember 3.24 does not pass `for` and `since`, and ember-source 4 throws on that.
reproductions:
  - title: "When calling `deprecate` you must provide an `options` hash as the third parameter.…"
    packages:
      ember-source: "4.12.4"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { deprecate } from '@ember/debug';

        export function initialize() {
          deprecate('Use the new cart', false);
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "When calling `Ember.deprecate` you must provide an `options` hash as the third parameter.…"
    packages:
      ember-source: "2.18.2"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    files:
      app/initializers/run.js: |
        import { deprecate } from '@ember/application/deprecations';

        export default {
          name: 'run',

          initialize() {
            deprecate('Use the new cart', false);
          },
        };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

Ember uses these fields to sort and hide deprecations. ember-source 4.0 made them required.
