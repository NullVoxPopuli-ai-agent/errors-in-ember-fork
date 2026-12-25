---
title: "A package says that it is a v2 addon but has no valid metadata"
stage: build
messages:
  - text: "did not find valid v2 addon metadata in ${pkgJSONName}"
    package: "@embroider/addon-shim"
    versions: ">=0.40.0"
  - text: 'addon ${addonName} declares app-js in its package.json with the illegal name "${inEngineName}". It must start with "./" to make it clear that it''s relative to the app'
    package: "@embroider/core"
    versions: ">=3.0.0"
  - text: 'addon ${addonName} declares app-js in its package.json with the illegal name "${inAddonName}". It must start with "./" to make it clear that it''s relative to the addon'
    package: "@embroider/core"
    versions: ">=3.0.0"
  - text: 'addon ${addonName} declares fastboot-js in its package.json with the illegal name "${inEngineName}". It must start with "./" to make it clear that it''s relative to the app'
    package: "@embroider/core"
    versions: ">=3.0.0"
  - text: 'addon ${addonName} declares fastboot-js in its package.json with the illegal name "${inAddonName}". It must start with "./" to make it clear that it''s relative to the addon'
    package: "@embroider/core"
    versions: ">=3.0.0"
  - text: "${fromPackageName} declared ${inEngineSpecifier} in packageJSON.ember-addon.app-js, but that module does not exist"
    package: "@embroider/core"
    versions: ">=3.0.0"
  - text: "${addonName}'s package.json app-js refers to ${inAddonName}, but that module is not accessible from outside the package"
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "${addonName}'s package.json fastboot-js refers to ${inAddonName}, but that module is not accessible from outside the package"
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "${depName} declared implicit-module ${localPath} but that is not accessible outside the package"
    package: "ember-auto-import"
    versions: ">=2.12.0"
fixes:
  - kind: change-config
    when: "It is your addon"
    steps: |
      Build it before the app does, and check `package.json`:

      ```json
      {
        "keywords": ["ember-addon"],
        "ember-addon": {
          "version": 2,
          "type": "addon",
          "main": "addon-main.cjs",
          "app-js": { "./components/card.js": "./dist/_app_/components/card.js" }
        },
        "exports": {
          ".": "./dist/index.js",
          "./*": "./dist/*.js",
          "./addon-main.js": "./addon-main.cjs"
        }
      }
      ```

      Every path in `app-js` starts with `./`, exists in `dist`, and is reachable through `exports`.
  - kind: change-config
    when: "It is from npm"
    steps: |
      The published package is broken. Try the newest version, or the one before it.
reproductions:
  - packages:
      ember-source: "5.12.0"
      "@embroider/addon-shim": "1.11.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
    files:
      lib/v2/package.json: |
        {
          "name": "v2",
          "version": "1.0.0",
          "main": "addon-main.js",
          "keywords": [
            "ember-addon"
          ],
          "dependencies": {
            "@embroider/addon-shim": "1.10.0"
          }
        }
      lib/v2/addon-main.js: |
        'use strict';

        const { addonV1Shim } = require('@embroider/addon-shim');

        module.exports = addonV1Shim(__dirname);
    run: |
      npm install --legacy-peer-deps ./lib/v2
      npx ember build --environment=development
---

Ember reads these fields to find the files that an addon adds to the app.
