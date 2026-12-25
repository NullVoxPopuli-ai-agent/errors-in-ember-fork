---
title: "`ember generate` crashes in a Vite app with an older ember-cli"
stage: build
messages:
  - text: "unknown file: bug in @embroider/macros. Running without packageRoot but don't have filename."
    package: "@embroider/macros"
    note: "Reproduced with ember-cli 4.12.3 and 5.12.0."
  - text: "unknown file: Cannot read properties of undefined (reading 'replace')"
    package: "@embroider/shared-internals"
    note: "The same crash, seen with ember-cli 4.12.3 and other versions of the Embroider packages."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": "^6.4.0"
    steps: |
      This also works with ember-source 4.12. Only ember-source 3.28 needs ember-cli 4.12 or older, and its generators don't have this problem.
affects:
  - packages:
      "ember-cli": "<6.4.0"
reproductions:
  - packages:
      ember-cli: "5.12.0"
      ember-source: "4.12.4"
      "@embroider/compat": "4.1.30"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=5.12.0 devDependencies.ember-source=4.12.4
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    run: npx ember generate component my-button
related:
  - cli-vite-unsupported-command
---

The generators of newer Ember versions are written in TypeScript, and ember-cli removes the types with Babel when the app uses JavaScript. Up to version 5, ember-cli also applied the Babel config of the app to that code. The config of a Vite app has the plugin of `@embroider/macros`, which needs a file name, and a generator has none.

The command may already have written some files before it stops.
