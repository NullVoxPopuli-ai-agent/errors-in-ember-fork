---
title: "No `ember-cli-build.js` found"
stage: build
messages:
  - text: "No ember-cli-build.js found. Please see the transition guide: https://github.com/ember-cli/ember-cli/blob/master/TRANSITION.md#user-content-brocfile-transition."
    package: "ember-cli"
    versions: ">=1.13.0 <2.13.0"
  - text: "No ember-cli-build.js found."
    package: "ember-cli"
    versions: ">=2.13.0"
  - text: "Brocfile.js has been deprecated in favor of ember-cli-build.js. Please see the transition guide: https://github.com/ember-cli/ember-cli/blob/master/TRANSITION.md#user-content-brocfile-transition."
    package: "ember-cli"
    versions: ">=1.13.0 <3.0.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    steps: |
      Add `ember-cli-build.js` next to `package.json`:

      ```js
      const EmberApp = require("ember-cli/lib/broccoli/ember-app");

      module.exports = function (defaults) {
        return new EmberApp(defaults, {}).toTree();
      };
      ```

      If `package.json` has `"type": "module"`, name the file `ember-cli-build.cjs`, a name that ember-cli knows since 4.9. An app without v1 addons on Vite does not need the file, or `ember build`.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: |
      rm -r ember-cli-build.js
      npx ember build --environment=development
---

`ember build` and `ember serve` run the function from this file.
