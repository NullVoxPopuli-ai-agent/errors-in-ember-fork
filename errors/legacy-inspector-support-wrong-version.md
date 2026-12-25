---
title: "The Ember Inspector import in `app/app.js` is for another ember-source"
stage: build
messages:
  - text: '[vite]: Rolldown failed to resolve import "@ember/-internals/runtime/lib/mixins/mutable_enumerable" from "${path}/node_modules/@embroider/legacy-inspector-support/src/modules-3-28.js".'
    package: vite
    versions: ">=8.0.0"
    note: "`app/app.js` imports `ember-source-3.28`, and the app has ember-source 4.8 or newer."
fixes:
  - kind: change-code
    steps: |
      Change the end of the import in `app/app.js`, so that it fits your version of ember-source.

      | ember-source  | Import                                                    |
      | ------------- | --------------------------------------------------------- |
      | 4.12 or newer | `@embroider/legacy-inspector-support/ember-source-4.12` |
      | 4.8 to 4.11   | `@embroider/legacy-inspector-support/ember-source-4.8`  |
      | 4.7 or older  | `@embroider/legacy-inspector-support/ember-source-3.28` |

      ```js
      import setupInspector from "@embroider/legacy-inspector-support/ember-source-4.12";
      ```
reproductions:
  - packages:
      ember-source: "4.12.4"
      "@embroider/legacy-inspector-support": "0.1.3"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    run: |
      npm install --legacy-peer-deps --save-dev ember-source@4.12.4
      npx vite build --mode development
related:
  - vite-migration-step-missing
links:
  - title: "README of @embroider/legacy-inspector-support"
    url: https://github.com/embroider-build/embroider/tree/main/packages/legacy-inspector-support
---

The Ember Inspector needs private modules of ember-source, and those moved in 4.8 and in 4.12. The codemod for Vite writes the import that fits the version you have on that day. Nothing changes it when you upgrade ember-source later.
