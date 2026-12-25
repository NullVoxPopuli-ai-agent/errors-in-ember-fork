---
title: "An addon uses a very old `ember-cli-babel`"
stage: build
messages:
  - text: "ember-cli-babel 5.x has been deprecated. Please upgrade to at least ember-cli-babel 6.6. Version ${version} located: ${root}"
    package: "ember-cli"
    versions: ">=3.2.0 <5.0.0"
    note: "A deprecation warning."
  - text: "ember-cli-babel 5.x has been deprecated. Please upgrade to at least ember-cli-babel 6.6. Version ${version} located: ${addonChainString}"
    package: "ember-cli-babel"
    versions: ">=5.2.8 <6.0.0"
    note: "A deprecation warning."
  - text: "DEPRECATION: ember-cli-babel 5.x has been deprecated. Please upgrade to at least ember-cli-babel 6.6. Version ${version} located: ${addonChainString}"
    package: "ember-cli-babel"
    versions: ">=5.2.8 <6.0.0"
    note: "A warning."
  - text: "Please run: ember install ember-cli-import-polyfill"
    package: "ember-cli-babel"
    versions: ">=5.1.10 <8.0.0"
    note: "A warning."
  - text: 'Putting the "includePolyfill" option in "babel" is deprecated, please put it in "ember-cli-babel" instead.'
    package: "ember-cli-babel"
    versions: ">=5.2.0 <7.0.0"
    note: "A deprecation warning."
  - text: 'Putting the "compileModules" option in "babel" is deprecated, please put it in "ember-cli-babel" instead.'
    package: "ember-cli-babel"
    versions: ">=5.2.0 <7.0.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    when: "The message names an addon"
    steps: |
      The line "located:" shows the path to the addon. Upgrade it.
  - kind: pin-dependency
    when: "The addon has no newer version"
    package: "ember-cli-babel"
    version: "^8.2.0"
    steps: |
      This can work for simple addons. Look for another addon in the long run.
  - kind: change-config
    when: "The option is in your app"
    steps: |
      ```diff
      -babel: { includePolyfill: true },
      +"ember-cli-babel": { includePolyfill: true },
      ```
reproductions:
  - packages:
      ember-source: "3.28.12"
      ember-cli: "3.28.6"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12 devDependencies.ember-cli=3.28.6
      npm install --legacy-peer-deps
    files:
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "version": "1.0.0",
          "keywords": [
            "ember-addon"
          ],
          "dependencies": {
            "ember-cli-babel": "^5.2.8"
          }
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {
          name: 'my-addon',
        };
    run: |
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      npm install --legacy-peer-deps --prefix lib/my-addon
      npx ember build --environment=development
---

`ember-cli-babel` 5 is from 2015. ember-cli 5 no longer has the code that worked around it.
