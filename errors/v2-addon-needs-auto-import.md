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
  - text: "To use these addons, your app needs ember-auto-import >= 2: ember-qunit"
    package: "ember-auto-import"
    versions: ">=2.0.0"
    note: "Comes from the upgrade to ember-qunit 6 or 7 in an app that has ember-auto-import 1. ember-cli 3.28 apps start with 1.12."
  - text: "${parentName} has ember-auto-import ${autoImportVersion} which is not new enough to use ember-qunit. It needs to upgrade to >=2.0"
    package: "@embroider/addon-shim"
    versions: ">=0.40.0"
    note: "The same problem with ember-qunit 8 or newer."
  - text: "To use these addons, your app needs ember-auto-import >= 2: ember-source"
    package: "ember-auto-import"
    versions: ">=2.0.0"
    note: "Comes from ember-scoped-css 0.22 or older in an app with ember-source 3.28. ember-scoped-css depends on its own copy of ember-source 4 or 5."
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
conflicts:
  - packages:
      ember-qunit: ">=6.0.0"
      ember-auto-import: "<2.0.0"
    without: ["@embroider/vite"]
  - packages:
      ember-source: ">=4.0.0 <6.4.0"
      ember-auto-import: "<2.0.0"
    without: ["@embroider/vite"]
  - packages:
      "@ember/test-waiters": ">=4.0.0"
      ember-auto-import: "<2.0.0"
    without: ["@embroider/vite"]
  - packages:
      ember-concurrency: ">=4.0.0"
      ember-auto-import: "<2.0.0"
    without: ["@embroider/vite"]
  - packages:
      ember-scoped-css: ">=0.10.0 <1.0.0"
      ember-auto-import: "<2.0.0"
    without: ["@embroider/vite"]
reproductions:
  - title: "ember-scoped-css"
    packages:
      ember-source: "3.28.12"
      ember-auto-import: "1.12.2"
      ember-scoped-css: "0.22.0"
      ember-scoped-css-compat: "10.1.0"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-scoped-css@0.22.0 ember-scoped-css-compat@10.1.0
    run: npx ember build
  - title: "ember-qunit 6"
    packages:
      ember-qunit: "6.0.0"
      ember-auto-import: "1.12.2"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev ember-qunit@6.0.0 ember-auto-import@1.12.2
    run: "npx ember build --environment=test"
  - title: "A v2 addon"
    packages:
      "@ember/test-waiters": "4.1.2"
      ember-auto-import: "1.12.2"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-waiters@4.1.2 ember-auto-import@1.12.2
    run: "npx ember build"
  - title: "An addon without ember-auto-import"
    packages:
      "@ember/test-waiters": "4.1.2"
      "@ember/test-helpers": "2.9.6"
      ember-auto-import: "2.13.2"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm pkg set 'overrides[@ember/test-waiters]=4.1.2'
      npm install --save-dev @ember/test-waiters@4.1.2 @ember/test-helpers@2.9.6 ember-auto-import@2.13.2 webpack@5.114.3
    run: "npx ember build --environment=test"
---

A v2 addon is a normal npm package, and ember-qunit is one since version 8. ember-qunit 6 and 7 are not, but they use `ember-auto-import` 2 themselves, which has the same rule. A classic `ember-cli` build can only load one through `ember-auto-import`.
