---
title: "A v2 addon needs `ember-auto-import` 2 in the app"
stage: build
messages:
  - text: "${parentName} needs to depend on ember-auto-import in order to use ${name}"
    package: "@embroider/addon-shim"
    versions: ">=0.40.0"
  - text: "${parentName} has ember-auto-import ${autoImportVersion} which is not new enough to use ${name}. It needs to upgrade to >=2.0"
    package: "@embroider/addon-shim"
    versions: ">=0.40.0"
  - text: "To use these addons, your app needs ember-auto-import >= 2: ${map}"
    package: "ember-auto-import"
    versions: ">=2.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "ember-auto-import": "^2.13.2"
      "webpack": "^5.0.0"
    steps: |
      Add both to `devDependencies` of the app.

      ```sh
      pnpm add --save-dev ember-auto-import@^2.13.2 webpack@^5
      ```

      If the message names an addon instead of your app, that addon needs `ember-auto-import` in its `dependencies`. Upgrade it.
  - kind: change-config
    when: "You can move to Vite"
    steps: |
      Vite loads v2 addons by itself, without `ember-auto-import`.
---

A v2 addon is a normal npm package. A classic `ember-cli` build can only load one through `ember-auto-import`.
