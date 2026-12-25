---
title: "Two copies of `@glimmer/validator` are in the app"
stage: boot
messages:
  - text: "The `@glimmer/validator` library has been included twice in this application. It could be different versions of the package, or the same version included twice by mistake. `@glimmer/validator` depends on having a single copy of the package in use at any time in an application, even if they are the same version. You must dedupe your build to remove the duplicate packages in order to prevent this error."
    package: "ember-source"
    versions: ">=3.20.0 <5.6.0"
  - text: "(0 , _validator.runInTrackingTransaction) is not a function"
    package: "ember-source"
    versions: "4.12.4"
    note: "The text of the browser, in a classic build with `@glimmer/validator` 0.84.3. The second copy took the place of Ember's own."
fixes:
  - kind: change-config
    when: "You are on Vite"
    steps: |
      Find what brings its own copy with `pnpm why @glimmer/validator`. Remove `@glimmer/validator` from the dependencies of your app and of your own addons. ember-source has the only copy that can work.
  - kind: pin-dependency
    when: "An old `@glimmer/component` is installed next to a new one"
    package: "@glimmer/component"
    version: "^2.0.0"
    steps: |
      Version 1 depends on packages of its own. Version 2 takes them from ember-source.
  - kind: change-code
    when: "The import is in an addon"
    steps: |
      Upgrade the addon. In a v2 addon, list `ember-source` as a peer dependency, and do not list any `@glimmer/validator`, `@glimmer/runtime` or `@glimmer/reference`.
reproductions:
  - packages:
      ember-source: "4.12.4"
      "@glimmer/validator": "0.84.3"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.@glimmer/validator=0.84.3
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/cart.js: |
        import { createTag } from '@glimmer/validator';

        export function initialize() {
          createTag();
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

Tracking works because everything shares one record of what was read. With two copies, half of the app writes to a record that the other half never reads. Ember stops, because the page would not update.

From ember-source 5.6 on, each copy looks for its own private symbol, so this check no longer finds the other copy. Two copies then give no error, but the page may not update.
