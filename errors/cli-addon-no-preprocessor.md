---
title: "An addon has files that nothing can compile"
stage: build
messages:
  - text: "An `addon/templates` tree was detected, but there are no template compilers registered for `${name}`. Please make sure your template precompiler (commonly `ember-cli-htmlbars`) is listed in `dependencies` (NOT `devDependencies`) in `${name}`'s `package.json`."
    package: "ember-cli"
    versions: ">=0.2.0 <0.2.7"
  - text: "Addon templates were detected, but there are no template compilers registered for `${name}`. Please make sure your template precompiler (commonly `ember-cli-htmlbars`) is listed in `dependencies` (NOT `devDependencies`) in `${name}`'s `package.json`."
    package: "ember-cli"
    versions: ">=0.2.7"
  - text: "Addon test-support files were detected in `${support}`, but no JavaScript preprocessor was found for `${name}`. Please make sure to add a preprocessor (most likely `ember-cli-babel`) to `dependencies` (NOT `devDependencies`) in `${name}`'s `package.json`."
    package: "ember-cli"
    versions: ">=5.0.0"
  - text: "Addon files were detected in `${addon}`, but no JavaScript preprocessor was found for `${name}`. Please make sure to add a preprocessor (most likely `ember-cli-babel`) to `dependencies` (NOT `devDependencies`) in `${name}`'s `package.json`."
    package: "ember-cli"
    versions: ">=5.0.0"
fixes:
  - kind: change-config
    steps: |
      In the addon, move `ember-cli-babel` and `ember-cli-htmlbars` from `devDependencies` to `dependencies`.

      ```json
      {
        "dependencies": {
          "ember-cli-babel": "^8.2.0",
          "ember-cli-htmlbars": "^7.0.1"
        }
      }
      ```
  - kind: change-config
    when: "The addon is from npm"
    steps: |
      If the newest version has the same mistake, look for an addon that is still maintained.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    files:
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "version": "1.0.0",
          "keywords": [
            "ember-addon"
          ]
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {
          name: 'my-addon',
        };
      lib/my-addon/addon/index.js: |
        export default 1;
    run: |
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      npx ember build --environment=development
---

A v1 addon ships its source, and the app compiles it with the addon's own `dependencies`.
