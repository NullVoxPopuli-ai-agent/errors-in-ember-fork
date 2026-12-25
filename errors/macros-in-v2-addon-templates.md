---
title: "`macroCondition` in the template of a v2 addon does nothing on a classic build"
stage: runtime
messages:
  - text: "Attempted to resolve `macroCondition`, which was expected to be a helper, but nothing was found."
    package: ember-source
    versions: ">=3.25.0"
    note: "The render tree above it in the console names a component of the addon."
fixes:
  - kind: upgrade-addon
    when: You own the app
    package: ember-auto-import
    version: "^2.13.2"
  - kind: change-code
    when: You own the addon, and apps with an older ember-auto-import have to work
    steps: |
      Use the macro in JavaScript, and use the result in the template.

      ```gjs
      import { getOwnConfig, macroCondition } from "@embroider/macros";

      const cardClass = macroCondition(getOwnConfig()?.rounded) ? "rounded" : "square";

      <template><p class={{cardClass}}>Card</p></template>
      ```
affects:
  - packages:
      ember-auto-import: "<2.13.2"
reproductions:
  - packages:
      ember-source: "6.4.0"
      ember-auto-import: "2.13.1"
      "@embroider/macros": "1.19.4"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg set devDependencies.ember-auto-import=2.13.1 devDependencies.ember-source=6.4.0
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
        import templateOnly from "@ember/component/template-only";
        import { setComponentTemplate } from "@ember/component";
        import { precompileTemplate } from "@ember/template-compilation";

        export default setComponentTemplate(
          precompileTemplate(
            '<p class={{if (macroCondition (macroGetOwnConfig "rounded")) "rounded" "square"}}>Card</p>',
          ),
          templateOnly(),
        );
      app/templates/application.hbs: |
        <Card />
    run: |
      npm install --legacy-peer-deps ./lib/v2
      npx ember serve --environment=development
    result: Open the page, and look at the browser console.
related:
  - attempted-to-resolve-nothing-was-found
  - macros-own-config-not-set
links:
  - title: "ember-auto-import: Run @embroider/macros template transforms on v2 addons"
    url: https://github.com/embroider-build/ember-auto-import/pull/724
---

`macroCondition` and `macroGetOwnConfig` are not helpers. The build replaces them in templates. In a classic build, ember-auto-import builds the v2 addons, and before 2.13.2 it did that only for the JavaScript, not for the templates.

The error often shows up right after an addon moves from v1 to v2, because ember-cli-htmlbars did replace the macros in the templates of the v1 addon. Apps that build with Embroider do not have it.
