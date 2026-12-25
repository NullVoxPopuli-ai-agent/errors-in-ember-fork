---
title: "`@ember/string` is no longer part of ember-source"
stage: boot
messages:
  - text: "Importing from `@ember/string` without having the `@ember/string` package in your project is deprecated. Please add `@ember/string` to your `package.json"
    package: "ember-source"
    versions: ">=4.10.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-string.add-package`."
  - text: "Using `Ember.String` is deprecated. Please import methods directly from `@ember/string`."
    package: "ember-source"
    versions: ">=4.10.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-string.from-ember-module`."
  - text: "Ember.STRINGS is deprecated. It is no longer used by Ember."
    package: "ember-source"
    versions: ">=4.10.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-strings`."
  - text: "Could not find module `@ember/string` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-source 5 or newer."
fixes:
  - kind: change-config
    when: "Anything in your project uses it"
    steps: |
      Install the package. Addons import it too, so an app often needs it even when its own code does not.

      ```bash
      pnpm add -D @ember/string
      ```
  - kind: change-code
    when: "You only use one or two helpers"
    steps: |
      Replace `camelize`, `dasherize` and the others with a small function of your own.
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
        import Ember from 'ember';

        export function initialize() {
          return Ember.String.camelize('first-name');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - htmlsafe-not-in-ember-string
links:
  - title: "Deprecation guide: ember-string-add-package"
    url: https://deprecations.emberjs.com/id/ember-string-add-package
  - title: "Deprecation guide: ember-string-from-ember-module"
    url: https://deprecations.emberjs.com/id/ember-string-from-ember-module
---

ember-source 4 shipped `@ember/string`. ember-source 5 removed it, and the code now lives in its own npm package with the same name.
