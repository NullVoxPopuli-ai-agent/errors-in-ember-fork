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
      Add `babel.config.js`:

      ```js
      const { buildEmberPlugins } = require("ember-cli-babel");

      module.exports = function (api) {
        api.cache(true);
        return {
          presets: [["@babel/preset-env", { targets: require("./config/targets") }]],
          plugins: [...buildEmberPlugins(__dirname)],
        };
      };
      ```

      Or remove `useBabelConfig: true` from `ember-cli-build.js`.
---

With this option, `ember-cli-babel` uses your config instead of its own.
