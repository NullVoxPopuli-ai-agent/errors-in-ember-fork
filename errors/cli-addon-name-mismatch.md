---
title: "An addon has two different names"
stage: build
messages:
  - text: "Your names in package.json and index.js should match. You currently have ${parsedName} in package.json and ${name} in index.js."
    package: "ember-cli"
    versions: ">=2.17.2 <3.4.1"
    note: "A warning."
  - text: "Your names in package.json and index.js should match. The addon in ${pathToDisplay} currently have '${parentName}' in package.json and '${name}' in index.js."
    package: "ember-cli"
    versions: ">=3.4.1 <3.6.0"
  - text: 'Your names in package.json and index.js should match. The addon in ${pathToDisplay} currently have ''${parentName}'' in package.json and ''${name}'' in index.js. Until ember-cli v3.9, this error can be disabled by setting env variable EMBER_CLI_IGNORE_ADDON_NAME_MISMATCH to "true". For more information about this workaround, see: https://github.com/ember-cli/ember-cli/pull/7950.'
    package: "ember-cli"
    versions: ">=3.6.0 <3.19.0"
  - text: 'ember-cli: Your names in package.json and index.js should match. The addon in ${pathToDisplay} currently have ''${parentName}'' in package.json and ''${name}'' in index.js. Until ember-cli v3.9, this error can be disabled by setting env variable EMBER_CLI_IGNORE_ADDON_NAME_MISMATCH to "true". For more information about this workaround, see: https://github.com/ember-cli/ember-cli/pull/7950.'
    package: "ember-cli"
    versions: ">=3.19.0 <5.0.0"
  - text: "ember-cli: Your names in package.json and index.js must match. The addon in ${pathToDisplay} currently has '${parentName}' in package.json and '${name}' in index.js."
    package: "ember-cli"
    versions: ">=5.0.0"
  - text: "The addon at `${root}` has different values in its addon index.js ('${exactMatchFromIndexName}') and its package.json ('${pkgpkgName}')."
    package: "ember-cli"
    versions: ">=3.4.1 <5.0.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Make `name` in `index.js` the same as `name` in `package.json`, with the scope.

      ```js
      module.exports = {
        name: require("./package").name,
      };
      ```
reproductions:
  - packages:
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 addon my-addon --skip-git --skip-npm
      cd my-addon
      npm install --legacy-peer-deps
    files:
      index.js: |
        'use strict';

        module.exports = {
          name: 'other-addon',
        };
    run: npx ember build --environment=development
---

Imports use the name from `package.json`. ember-cli used to take the other one, and since 3.4 it wants both to agree.
