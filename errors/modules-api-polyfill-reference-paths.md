---
title: "`ember-cli-babel` is too old for `ember-cli-htmlbars` 6"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'referencePaths')"
    package: ember-cli-babel
    versions: "<7.25.0"
    note: "The stack trace has `babel-plugin-ember-modules-api-polyfill/src/index.js`. Reproduced with ember-cli-babel 7.17.2, 7.23.1 and 7.24.0."
fixes:
  - kind: upgrade-addon
    when: Your app has the old version
    package: ember-cli-babel
    version: "^7.26.11 || ^8.2.0"
    steps: |
      Version 8 also needs ember-auto-import 2.
  - kind: pin-dependency
    when: The build error names an addon
    package: ember-cli-babel
    version: "^7.26.11"
conflicts:
  - packages:
      ember-cli-babel: "<7.25.0"
      ember-cli-htmlbars: ">=6.0.0"
reproductions:
  - packages:
      ember-cli-babel: "7.24.0"
      ember-cli-htmlbars: "6.3.0"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-cli-babel@7.24.0 ember-cli-htmlbars@6.3.0
    files:
      app/components/my-button.hbs: |
        <button type="button">{{@label}}</button>
    run: npx ember build
related:
  - ember-is-not-defined
  - auto-import-too-old-for-ember-cli-babel-8
---

`ember-cli-htmlbars` 6 adds imports from Ember to each component while Babel runs. Before 7.25.0, `ember-cli-babel` rewrote every Ember import to the global `Ember` in the same run, and it can't handle an import that was added late.

This happens with Ember 3.28 too, not only with Ember 4.
