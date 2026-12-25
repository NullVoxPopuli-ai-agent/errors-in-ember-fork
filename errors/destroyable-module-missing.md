---
title: "`@ember/destroyable` does not exist in ember-source older than 3.22"
stage: boot
messages:
  - text: "Could not find module `@ember/destroyable` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
  - text: "Ember._isDestroying is not a function"
    package: "ember-source"
    versions: "<3.22.0"
    note: "The text of the browser. An addon that compiles its imports to the `Ember` global fails this way, and not with the module name."
fixes:
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "ember-destroyable-polyfill"
    version: "^2.0.3"
    url: "https://github.com/ember-polyfills/ember-destroyable-polyfill"
    steps: |
      Install it in the package that has the import. It rewrites `@ember/destroyable` in classic builds.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=3.28.0"
    steps: |
      The module is built in from 3.22 on.
affects:
  - packages:
      "ember-source": "<3.22.0"
reproductions:
  - packages:
      ember-source: "2.18.2"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    files:
      app/initializers/run.js: |
        import { isDestroying } from '@ember/destroyable';

        export default {
          name: 'run',

          initialize() {
            window.busy = isDestroying({});
          },
        };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

`registerDestructor`, `isDestroying` and the others came with ember-source 3.22.
