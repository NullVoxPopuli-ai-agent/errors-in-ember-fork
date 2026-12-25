---
title: An old `ember-cli-htmlbars` can't find the template compiler of ember-source 7
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'templateCompiler')"
    package: ember-cli-htmlbars
    versions: "<7.0.0"
    note: "With ember-source 7.0.0 or newer. The stack trace has `templateCompilerPath` in `ember-cli-htmlbars/lib/ember-addon-main.js`."
fixes:
  - kind: realign-dependencies
    when: "The old copy comes from `@ember/test-helpers`, `@ember/test-waiters` or `ember-qunit`"
    packages:
      "@ember/test-helpers": "^5.8.1"
      "@ember/test-waiters": "^4.1.2"
      "ember-qunit": "^9.2.1"
  - kind: upgrade-addon
    when: "The old copy comes from `ember-power-select`"
    package: ember-power-select
    version: "^9.0.7"
    steps: |
      Upgrade `ember-basic-dropdown` and `ember-concurrency` with it.
  - kind: upgrade-addon
    when: "The old copy comes from `ember-concurrency`"
    package: ember-concurrency
    version: "^5.3.1"
  - kind: upgrade-addon
    when: "The old copy comes from `ember-cli-flash`"
    package: ember-cli-flash
    version: "^7.0.0"
  - kind: upgrade-addon
    when: "The old copy comes from `ember-svg-jar`"
    package: ember-svg-jar
    version: "^3.0.0"
  - kind: upgrade-addon
    when: "The old copy comes from `liquid-fire`"
    package: liquid-fire
    version: "^0.37.1"
  - kind: migrate-off-addon
    when: "The old copy comes from `ember-in-element-polyfill`"
    package: ember-in-element-polyfill
    steps: |
      Remove it, and use `{{#in-element}}` from Ember, which has it since 3.20.
  - kind: pin-dependency
    when: The addon has no release that works
    package: ember-cli-htmlbars
    version: "^7.0.1"
    steps: |
      A build passed with this pin for `ember-modal-dialog` 4 and 5, `ember-tooltips` 3 and 4, `ember-wormhole` 0.6, `@ember/legacy-built-in-components` 0.5, `ember-svg-jar` 2 and `ember-scoped-css-compat` 10.

      With `ember-concurrency` 2 and 3 the build passes too, but the app then fails because they import `ember`, which ember-source 7 does not have. Upgrade it instead.

      The pin is not enough for `ember-power-select` 6, `ember-css-modules`, `ember-paper`, `liquid-fire` 0.34 and `@ember/test-helpers` 2 and 3. They then fail with another error.
conflicts:
  - packages:
      ember-concurrency: ">=2.0.0 <4.0.0"
      ember-source: ">=7.0.0"
  - packages:
      ember-scoped-css-compat: "*"
      ember-source: ">=7.0.0"
  - packages:
      ember-cli-htmlbars: "<7.0.0"
      ember-source: ">=7.0.0"
reproductions:
  - packages:
      ember-svg-jar: "2.7.1"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-svg-jar@2.7.1
    run: pnpm vite build
related:
  - embroider-vite-prebuild-failed
  - ember-cli-cleanup-error
---

ember-cli-htmlbars 6 and older ask the `ember-source` addon for `absolutePaths.templateCompiler`. ember-source 7.0.0 no longer has `absolutePaths`, or the `ember-template-compiler.js` file that it pointed at. ember-cli-htmlbars 7 finds the compiler another way.

One old v1 addon anywhere in the tree is enough, even when the app itself uses ember-cli-htmlbars 7.
