---
title: "`@ember/owner` does not exist in ember-source older than 4.10"
stage: boot
messages:
  - text: "Could not find module `@ember/owner` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli. The app stops at boot."
  - text: "webpack returned errors to ember-auto-import"
    package: "ember-auto-import"
    versions: ">=2.0.0"
    note: "The webpack output above this line names `@ember/owner`."
fixes:
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "babel-plugin-ember-polyfill-get-and-set-owner-from-ember-owner"
    url: "https://github.com/NullVoxPopuli/ember-polyfill-get-and-set-owner-from-ember-owner"
    steps: |
      This Babel plugin rewrites `getOwner` and `setOwner` imports from `@ember/owner` to `@ember/application`. The import is usually in a v2 addon, so add the plugin in both places: the app's `babel.plugins`, and a `babel-loader` rule in `autoImport.webpack` that compiles the addon. The README has the full `ember-cli-build.js`.

      Remove the plugin once you are on ember-source 4.12 or newer.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=4.12.0"
    steps: |
      `@ember/owner` is part of ember-source from 4.10 on. Go to 4.12, which is the LTS release.
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      Import from the module that every version has.

      ```diff
      -import { getOwner } from "@ember/owner";
      +import { getOwner } from "@ember/application";
      ```
reproductions:
  - packages:
      ember-source: "3.28.12"
      loader.js: "4.7.0"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12 devDependencies.loader.js=4.7.0
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { getOwner } from '@ember/owner';

        export function initialize() {
          return getOwner({});
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

`getOwner` and `setOwner` used to be exported only from `@ember/application`. ember-source 4.10 added `@ember/owner`, and newer releases of addons import from there. An older ember-source has no module with that name.
