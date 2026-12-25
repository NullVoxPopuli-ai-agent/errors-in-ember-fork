---
title: "`useBabelConfig` is on, but there is no Babel config"
stage: build
messages:
  - text: "Missing babel config file in the project root. Please double check if the babel config file exists or turn off the `useBabelConfig` option in your ember-cli-build.js file."
    package: "ember-cli-babel"
    versions: ">=7.24.0"
fixes:
  - kind: change-config
    steps: |
      Remove `useBabelConfig: true` from `ember-cli-build.js`, and list extra plugins there:

      ```js
      let app = new EmberApp(defaults, {
        babel: {
          plugins: [require.resolve("my-babel-plugin")],
        },
      });
      ```
  - kind: change-config
    when: You want your own Babel config
    steps: |
      Add `babel.config.js`. It replaces the whole config, so it also has to list the plugins that other addons add. This one worked with ember-cli-babel 8.3, ember-cli-htmlbars 6.3 and ember-auto-import 2.13:

      ```js
      const { buildEmberPlugins } = require("ember-cli-babel");

      module.exports = function (api) {
        api.cache(true);
        return {
          presets: [["@babel/preset-env", { targets: require("./config/targets") }]],
          plugins: [
            require.resolve("ember-auto-import/js/analyzer-plugin"),
            [
              require.resolve("babel-plugin-ember-template-compilation"),
              {
                compilerPath: "ember-source/dist/ember-template-compiler.js",
                enableLegacyModules: [
                  "ember-cli-htmlbars",
                  "ember-cli-htmlbars-inline-precompile",
                  "htmlbars-inline-precompile",
                ],
              },
            ],
            require.resolve("ember-cli-htmlbars/lib/colocated-babel-plugin"),
            ...buildEmberPlugins(__dirname),
          ],
        };
      };
      ```

      Without the first plugin, imports from npm packages fail in the browser, for example with "Could not find module `qunit`".
reproductions:
  - packages:
      ember-cli-babel: "8.3.2"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-cli-babel@8.3.2
    files:
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = function (defaults) {
          const app = new EmberApp(defaults, {
            'ember-cli-babel': { useBabelConfig: true },
          });

          return app.toTree();
        };
    run: npx ember build
    result: The output starts with a cleanup error. This error comes after it.
---

With this option, `ember-cli-babel` uses your config instead of its own.
