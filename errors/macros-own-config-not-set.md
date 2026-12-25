---
title: An addon reads its `@embroider/macros` config, but nobody set it
stage: build
messages:
  - text: "${file}: Cannot read properties of undefined (reading '${configName}')"
    package: "@embroider/macros"
    note: "The code at that place has `getOwnConfig()` or `getConfig()` inside `macroCondition`. Seen with 1.19.4 and 1.21.4."
fixes:
  - kind: change-config
    when: You own the app
    steps: |
      Set the config that the addon documents, in `ember-cli-build.js`.

      ```js
      const app = new EmberApp(defaults, {
        "@embroider/macros": {
          setConfig: {
            "name-of-the-addon": { rounded: true },
          },
        },
      });
      ```
  - kind: change-code
    when: You own the addon
    steps: |
      Give the config a default, so that apps work without it.

      ```diff
      -macroCondition(getOwnConfig().rounded)
      +macroCondition(getOwnConfig()?.rounded ?? false)
      ```
reproductions:
  - packages:
      ember-source: "6.4.0"
      ember-auto-import: "2.13.2"
      "@embroider/macros": "1.19.4"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg set devDependencies.ember-auto-import=2.13.2 devDependencies.ember-source=6.4.0
      npm install --legacy-peer-deps
    files:
      lib/v2/package.json: |
        {
          "name": "v2",
          "version": "1.0.0",
          "keywords": ["ember-addon"],
          "exports": { "./*": "./dist/*.js", "./addon-main.js": "./addon-main.cjs" },
          "dependencies": {
            "@embroider/addon-shim": "1.10.2",
            "@embroider/macros": "1.19.4"
          },
          "ember-addon": {
            "version": 2,
            "type": "addon",
            "main": "addon-main.cjs",
            "app-js": { "./components/card.js": "./dist/_app_/components/card.js" }
          }
        }
      lib/v2/addon-main.cjs: |
        const { addonV1Shim } = require("@embroider/addon-shim");

        module.exports = addonV1Shim(__dirname);
      lib/v2/dist/_app_/components/card.js: |
        export { default } from "v2/components/card";
      lib/v2/dist/components/card.js: |
        import { getOwnConfig, macroCondition } from "@embroider/macros";

        export default macroCondition(getOwnConfig().rounded) ? "rounded" : "square";
      app/templates/application.hbs: |
        <Card />
    run: |
      npm install --legacy-peer-deps ./lib/v2
      npx ember build --environment=development
related:
  - macros-in-v2-addon-templates
  - macros-config-finalized
---

A v1 addon can set its own config in `index.js`, with `setOwnConfig`. A v2 addon has no code that runs during the build of the app, so only the app can set the config. After an addon moves from v1 to v2, `getOwnConfig()` is `undefined` until the app sets it.

In a template there is no error. `macroGetOwnConfig` gives `undefined` there, and `macroCondition` takes the `else` branch. Read options so that `undefined` means the default.
