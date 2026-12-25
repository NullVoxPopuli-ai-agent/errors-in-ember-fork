---
title: "`@ember/error` was removed in ember-source 5"
stage: boot
messages:
  - text: "The @ember/error package merely re-exported the native Error and is deprecated. Please use a native Error directly instead."
    package: "ember-source"
    versions: ">=4.10.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-ember-error`."
  - text: "Could not find module `@ember/error` imported from `${module}`"
    package: "loader.js"
fixes:
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      Use the native `Error` and delete the import.

      ```diff
      -import EmberError from "@ember/error";
      -throw new EmberError("Nope");
      +throw new Error("Nope");
      ```
  - kind: change-code
    when: "The import is in an addon"
    steps: |
      Upgrade the addon. ember-data 3 and other addons from the Ember 3 era import this module, and later releases do not.
reproductions:
  - packages:
      ember-source: "4.12.4"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import EmberError from '@ember/error';

        export function initialize() {
          return new EmberError('Not found');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-ember-error
---

`@ember/error` only re-exported the native `Error`. ember-source 4.10 deprecated the module, and 5.0 removed it.
